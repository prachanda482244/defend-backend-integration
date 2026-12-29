// utils/wehoStreetList.js
/* ==================================================================== *
 *  WEST HOLLYWOOD STREET-LIST CHECK
 *
 *  The client rule: an address is in the West Hollywood program ONLY if it
 *  is on the city's street address list (config/wehoStreets.js), using that
 *  list's exact parameters — ranges, odd/even, "partially" (allowed),
 *  "in L.A." / NONE (refused). Census is NOT consulted for this decision.
 *
 *  Used by:
 *    - createOrder, Defent WEHO residents        (home address)
 *    - createOrder, Work-in-WeHo orders          (workplace address)
 *    - POST /order/validate-workplace            (WordPress step 1)
 *    - POST /order/validate-address, WEHO flag   (admin Address Check)
 *
 *  checkWehoStreetAddress("8300 Santa Monica Blvd, Suite 2")
 *    -> { ok: true, houseNumber: 8300, street: "Santa Monica Blvd",
 *         matchedAddress: "8300 Santa Monica Blvd", status: "in" }
 *    -> { ok: false, reason: "unparseable" | "street_not_listed"
 *                           | "number_out_of_range" | "excluded" }
 * ==================================================================== */
import { WEHO_STREETS } from "../config/wehoStreets.js";

const TYPE_ALIASES = {
  st: "st", street: "st", str: "st",
  ave: "ave", av: "ave", avenue: "ave", aven: "ave",
  blvd: "blvd", boulevard: "blvd", blv: "blvd", boul: "blvd",
  dr: "dr", drive: "dr", drv: "dr",
  rd: "rd", road: "rd",
  pl: "pl", place: "pl",
  way: "way", wy: "way",
  ln: "ln", lane: "ln",
  ter: "ter", terrace: "ter", terr: "ter",
};

const DIR_ALIASES = {
  n: "n", north: "n",
  s: "s", south: "s",
  e: "e", east: "e",
  w: "w", west: "w",
};

/* Everything from one of these tokens onward is a unit, not the street. */
const UNIT_MARKERS = new Set([
  "apt", "apartment", "unit", "suite", "ste", "fl", "floor", "rm", "room",
  "bldg", "building", "no", "spc", "space", "lot", "dept",
]);

const TYPE_LABEL = {
  st: "St", ave: "Ave", blvd: "Blvd", dr: "Dr", rd: "Rd",
  pl: "Pl", way: "Way", ln: "Ln", ter: "Ter",
};

/* ---- parse a range string from the data file ------------------------ */
function parseRange(raw) {
  const parts = String(raw).trim().toLowerCase().split(/\s+/);
  const [span, ...flags] = parts;
  const [a, b] = span.split("-").map((n) => parseInt(n, 10));
  if (!Number.isFinite(a)) throw new Error(`wehoStreets: bad range "${raw}"`);
  const to = Number.isFinite(b) ? b : a;

  let parity = null;
  let status = "in";
  for (const f of flags) {
    if (f === "odd" || f === "even") parity = f;
    else if (f === "partial") status = "partial";
    else if (f === "la" || f === "none") status = "excluded";
    else throw new Error(`wehoStreets: unknown flag "${f}" in "${raw}"`);
  }
  return { from: Math.min(a, to), to: Math.max(a, to), parity, status };
}

/* ---- build the lookup index once, at import ------------------------- */
const INDEX = new Map(); // name -> [{ dir, type, label, none, ranges }]

for (const [dirRaw, name, typeRaw, ranges] of WEHO_STREETS) {
  const key = name.toLowerCase();
  const dir = dirRaw ? dirRaw.toLowerCase() : "";
  const type = TYPE_ALIASES[typeRaw.toLowerCase()];
  if (!type) throw new Error(`wehoStreets: unknown street type "${typeRaw}"`);

  const entry = {
    dir,
    type,
    label: [dirRaw, name, TYPE_LABEL[type]].filter(Boolean).join(" "),
    none: ranges === "NONE",
    ranges: ranges === "NONE" ? [] : ranges.map(parseRange),
  };
  if (!INDEX.has(key)) INDEX.set(key, []);
  INDEX.get(key).push(entry);
}

/* ---- parse what the customer typed ---------------------------------- */
function parseLine1(input) {
  let s = String(input || "").toLowerCase();
  s = s.split(",")[0]; // drop ", West Hollywood, CA 90069" and similar
  s = s.replace(/#.*$/, " "); // "#200"
  s = s.replace(/[.'’]/g, "").replace(/[^a-z0-9\s-]/g, " ");
  const tokens = s.split(/\s+/).filter(Boolean);
  if (tokens.length < 2) return null;

  // House number: leading digits ("8300", "8300a", "8300-8302" -> 8300)
  const m = tokens[0].match(/^(\d+)/);
  if (!m) return null;
  const houseNumber = parseInt(m[1], 10);

  let rest = tokens.slice(1);
  // "1/2" fractions right after the number
  if (rest[0] && /^\d+\/\d+$/.test(rest[0])) rest = rest.slice(1);

  // Cut at a unit marker, a trailing ZIP/state, or "west hollywood"
  const cut = [];
  for (let i = 0; i < rest.length; i++) {
    const t = rest[i];
    if (UNIT_MARKERS.has(t)) break;
    if (/^\d{5}(-\d{4})?$/.test(t)) break;
    if (i > 0 && t === "west" && rest[i + 1] === "hollywood") break;
    if (t === "hollywood" || t === "ca" || t === "california") {
      if (i > 0) break;
    }
    cut.push(t);
  }
  if (!cut.length) return null;

  // Street type = first type token AFTER at least one name token
  let typeIdx = -1;
  for (let i = 1; i < cut.length; i++) {
    if (TYPE_ALIASES[cut[i]]) {
      typeIdx = i;
      break;
    }
  }
  const nameTokens = typeIdx === -1 ? cut : cut.slice(0, typeIdx);
  const type = typeIdx === -1 ? null : TYPE_ALIASES[cut[typeIdx]];

  /* Two readings when the first word is a direction: "W Sunset" (dir W,
     name Sunset) and "West Knoll" (no dir, name "West Knoll"). Try both. */
  const readings = [{ dir: null, name: nameTokens.join(" ") }];
  if (nameTokens.length > 1 && DIR_ALIASES[nameTokens[0]]) {
    readings.unshift({
      dir: DIR_ALIASES[nameTokens[0]],
      name: nameTokens.slice(1).join(" "),
    });
  }

  return { houseNumber, type, readings };
}

const parityOK = (n, parity) =>
  !parity || (parity === "odd" ? n % 2 === 1 : n % 2 === 0);

const inRange = (n, r) => n >= r.from && n <= r.to && parityOK(n, r.parity);

/* ==================================================================== */
export function checkWehoStreetAddress(line1) {
  const parsed = parseLine1(line1);
  if (!parsed) return { ok: false, reason: "unparseable" };

  const { houseNumber, type, readings } = parsed;

  // Candidate streets: same name, compatible type and direction.
  const candidates = [];
  for (const { dir, name } of readings) {
    for (const e of INDEX.get(name) || []) {
      if (type && e.type !== type) continue;
      // A typed direction must agree with a listed one ("S Robertson" != "N Robertson").
      if (dir && e.dir && e.dir !== dir) continue;
      if (!candidates.includes(e)) candidates.push(e);
    }
  }
  if (!candidates.length) {
    return { ok: false, reason: "street_not_listed", houseNumber };
  }

  // Exclusions win: "in L.A." / "NONE" block on any candidate.
  for (const e of candidates) {
    for (const r of e.ranges) {
      if (r.status === "excluded" && inRange(houseNumber, r)) {
        return { ok: false, reason: "excluded", houseNumber, street: e.label };
      }
    }
  }

  for (const e of candidates) {
    for (const r of e.ranges) {
      if (r.status !== "excluded" && inRange(houseNumber, r)) {
        return {
          ok: true,
          houseNumber,
          street: e.label,
          matchedAddress: `${houseNumber} ${e.label}`,
          status: r.status, // "in" | "partial"
        };
      }
    }
  }

  const allNone = candidates.every((e) => e.none);
  return {
    ok: false,
    reason: allNone ? "excluded" : "number_out_of_range",
    houseNumber,
    street: candidates[0].label,
  };
}

/* Customer-facing message for a failed check. */
export function wehoStreetMessage(result, { workplace = false } = {}) {
  if (result?.reason === "unparseable") {
    return "Please enter the full street address, starting with the building number (e.g. 8300 Santa Monica Blvd).";
  }
  return workplace
    ? "This workplace address isn’t within the City of West Hollywood. Please check the building number and street name."
    : "The address must be located within the City of West Hollywood, CA. Please check the building number and street name.";
}

/* ==================================================================== *
 *  CITY OF WEST HOLLYWOOD STREET ADDRESS LIST
 *  Source: "City of West Hollywood Street Address List", last updated
 *  10/29/14 (the PDF Mo supplied). Transcribed 1:1 — if the city issues a
 *  new list, edit THIS file only.
 *
 *  Each entry:  [direction, name, type, ranges]
 *    direction  "N" | "W" | ""          (as printed in the PDF)
 *    type       St | Ave | Blvd | Dr | Rd | Pl | Way | Ln | Ter
 *    ranges     array of range strings, or "NONE" (no WeHo addresses)
 *
 *  Range strings:
 *    "501-599"          every number from 501 to 599
 *    "501-599 odd"      odd numbers only   (PDF "(O)")
 *    "500-599 even"     even numbers only  (PDF "(E)")
 *    "8412"             that single number
 *    "8700 partial"     PDF "partially" — part WeHo, part a neighbouring
 *                       city. ALLOWED (client decision).
 *    "8224 la"          PDF "in L.A." — entirely City of LA. REFUSED.
 *    "1100-1199 none"   PDF "1100 block NONE". REFUSED.
 *    "8222"             PDF "in W.H." — allowed (same as a plain number)
 * ==================================================================== */

export const WEHO_STREETS = [
  // ---- column 1 ----
  ["N", "Alfred", "St", ["501-599 odd", "1011-1020"]],
  ["N", "Almont", "Dr", ["145-646"]],
  ["", "Alta Loma", "Rd", ["1100-1299"]],
  ["", "Ashcroft", "Ave", ["8700-9050"]],
  ["", "Betty", "Way", ["8800-8839"]],
  ["", "Beverly", "Blvd", ["8601-8699 odd", "8700 partial", "8701-8749 odd", "8750-9049"]],
  ["", "Beverly", "Pl", ["8511-8599 odd"]],
  ["", "Bonner", "Dr", ["8700-8799"]],
  ["", "Carol", "Dr", ["1000-1099"]],
  ["N", "Clark", "Dr", ["141-159"]],
  ["N", "Clark", "St", ["1100-1217"]],
  ["", "Clinton", "Ave", ["8300-8499"]],
  ["", "Cory", "Ave", ["1000-1099"]],
  ["N", "Crescent Heights", "Blvd", ["1005-1425"]],
  ["N", "Croft", "Ave", ["500-599 even", "600-650", "1031-1039"]],
  ["N", "Curson", "Ave", ["900-1299"]],
  ["", "Cynthia", "St", ["8800-9049"]],
  ["", "De Longpre", "Ave", ["8200-8499"]],
  ["N", "Detroit", "St", ["1100-1299"]],
  ["", "Dicks", "St", ["8928-9099"]],
  ["N", "Doheny", "Dr", ["144-940 even", "940-1111"]],
  ["", "Doheny", "Rd", ["9200-9300", "9301-9337 odd"]],
  ["", "Dorrington", "Ave", ["8700-9050"]],
  ["", "Edinburgh", "Ave", ["1006-1099"]],
  ["", "Elevado", "Ave", ["8995-9099"]],
  ["", "El Tovar", "Pl", ["8750-8799"]],
  ["N", "Fairfax", "Ave", ["900-1300", "1301-1449 odd"]],
  ["N", "Flores", "St", ["500-635", "636 partial", "637 partial", "1100-1399"]],
  ["N", "Formosa", "Ave", ["1000-1299"]],
  ["", "Fountain", "Ave", ["7070-7899 even", "7900-8499"]],
  ["N", "Fuller", "Ave", ["1000-1299"]],
  ["N", "Gardner", "St", ["900-1299"]],
  ["N", "Genesee", "Ave", ["900-1299"]],
  ["", "Greenacre", "Ave", ["1100-1237"]],
  ["", "Hacienda", "Pl", ["1100-1199"]],
  ["", "Hammond", "St", ["847-1099"]],
  ["", "Hampton", "Ave", ["7200-7749"]],
  ["", "Hancock", "Ave", ["900-1099"]],

  // ---- column 2 ----
  ["", "Harland", "Ave", ["9040-9099"]],
  ["N", "Harper", "Ave", ["900-1499"]],
  ["", "Harratt", "St", ["8800-9099"]],
  ["", "Havenhurst", "Dr", ["900-1435"]],
  ["N", "Hayworth", "Ave", ["900-999 even", "1000-1450"]],
  ["", "Hilldale", "Ave", ["800-1112"]],
  ["", "Holloway", "Dr", ["8450-8799"]],
  ["", "Holloway Plaza", "Dr", ["8589-8720"]],
  ["", "Horn", "Ave", ["1100-1230"]],
  ["", "Huntley", "Dr", ["300-899"]],
  ["", "Keith", "Ave", ["8921-9099"]],
  ["N", "Kings", "Rd", ["500-636", "800-1399"]],
  ["N", "La Brea", "Ave", ["1000-1299"]],
  ["N", "La Cienega", "Blvd", ["500-637", "980-1235"]],
  ["", "La Collina", "Dr", ["1107 partial", "1114 partial", "1111 la"]],
  ["N", "La Jolla", "Ave", ["900-1099"]],
  ["N", "La Peer", "Dr", ["142-159", "600-699"]],
  ["", "Larrabee", "St", ["800-1300"]],
  ["N", "Laurel", "Ave", ["1006-1430"]],
  ["", "Lexington", "Ave", ["7065-7749"]],
  ["", "Lloyd", "Pl", ["8950-9058"]],
  ["", "Londonderry", "Pl", "NONE"],
  ["N", "Martel", "Ave", ["1009-1099"]],
  ["", "Melrose", "Ave", ["8410 partial", "8412", "8414 la", "8435-9099"]],
  ["", "Miller", "Dr", ["1320 partial"]],
  ["", "Nellas", "St", "NONE"],
  ["", "Nemo", "St", ["9041-9099"]],
  ["", "Norma", "Pl", ["8950-9099"]],
  ["", "Norton", "Ave", ["7500-8299"]],
  ["", "Norwich", "Dr", ["400-599"]],
  ["N", "Ogden", "Dr", ["900-1299"]],
  ["", "Olive", "Dr", ["1100-1399"]],
  ["N", "Orange Grove", "Ave", ["900-1299"]],
  ["N", "Orlando", "Ave", ["500-638", "1051"]],
  ["", "Ozeta", "Ter", ["1248-1320 even"]],
  ["", "Palm", "Ave", ["800-1099"]],
  ["", "Phyllis", "Ave", ["9000-9099"]],
  ["", "Phyllis", "St", ["9101-9199 odd"]],
  ["N", "Poinsettia", "Pl", ["1000-1299"]],
  ["", "Poinsettia", "Dr", ["1100-1237"]],
  ["", "Queens", "Rd", "NONE"],

  // ---- column 3 ----
  ["", "Ramage", "St", ["700-799"]],
  ["", "Rangely", "St", "NONE"],
  ["", "Rangely", "Ave", ["8700-9050"]],
  ["N", "Robertson", "Blvd", ["142-850"]],
  ["", "Romaine", "St", ["7100-7349 odd", "7452-7949", "8116-8299"]],
  ["", "Rosewood", "Ave", ["8300-8419 odd", "8500-9099"]],
  ["", "Roxbury", "Rd", "NONE"],
  ["", "Rugby", "Dr", ["8550-8629"]],
  ["", "Santa Monica", "Blvd", ["7066-9099"]],
  ["N", "San Vicente", "Blvd", ["310-1023"]],
  ["N", "Sherbourne", "Dr", ["300-412", "1100-1124"]],
  ["", "Sherwood", "Dr", ["8514-8799"]],
  ["", "Shoreham", "Dr", ["8700-8788"]],
  ["", "Sierra Alta", "Way", ["1100-1111"]],
  ["N", "Sierra Bonita", "Ave", ["900-1099"]],
  ["N", "Spaulding", "Ave", ["900-1299"]],
  ["N", "Stanley", "Ave", ["901-1099"]],
  ["W", "Sunset", "Blvd", ["8222", "8224 la", "8225", "8226 partial", "8227-9255"]],
  ["", "Sunset Hills", "Ave", "NONE"],
  ["", "Sunset Plaza", "Dr", ["1219-1225"]],
  ["N", "Swall", "Dr", ["141-159"]],
  ["N", "Sweetzer", "Ave", ["500-635 odd", "637 partial", "807-899 odd", "900-1422"]],
  ["N", "Sycamore", "Ave", ["1011-1041 odd partial"]],
  ["N", "Vista", "St", ["1008 partial", "1009 partial", "1010-1299"]],
  ["", "Vista Grande", "St", ["8944-9049"]],
  ["", "Waring", "Ave", ["8319"]],
  ["", "Westbourne", "Dr", ["300-999"]],
  ["", "Westmount", "Dr", ["421-1099"]],
  ["N", "West Knoll", "Dr", ["500-999"]],
  ["W", "West Knoll", "Dr", ["8532-8749"]],
  ["N", "Wetherly", "Dr", ["144-159", "800-939", "1100-1199 none"]],
  ["", "Willey", "Ln", ["700-750"]],
  ["", "Willoughby", "Ave", ["7463-7949 odd", "8159-8299 odd", "8300-8328"]],
];

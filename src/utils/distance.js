// utils/distance.js
/* ==================================================================== *
 *  Straight-line distance for the Work-in-WeHo rule:
 *  a worker's HOME must be within WORKPLACE_MAX_MILES (default 30) of
 *  West Hollywood City Hall.
 *
 *  City Hall = 8300 Santa Monica Blvd, West Hollywood, CA 90069.
 *  Coordinates from the US Census geocoder (same source as every home
 *  address we measure), so both ends of the line come from one dataset.
 * ==================================================================== */

export const WEHO_CITY_HALL = { lat: 34.090567, lng: -118.372737 };

export const WORKPLACE_MAX_MILES = Number(
  process.env.WORKPLACE_MAX_MILES || 30,
);

const EARTH_RADIUS_MILES = 3958.8;
const toRad = (deg) => (deg * Math.PI) / 180;

/** Haversine distance in miles between two { lat, lng } points. */
export function milesBetween(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(h));
}

/** Miles from West Hollywood City Hall, rounded to 0.1. */
export function milesFromWehoCityHall(point) {
  return Math.round(milesBetween(WEHO_CITY_HALL, point) * 10) / 10;
}

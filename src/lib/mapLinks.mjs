// The "a different country connects" show on the home page map, kept apart from the component so the random part can be tested.
//
// DECORATIVE ONLY. Nothing here is a count, a visitor or a real conversation: these are made-up lights on a picture. They must never be read as,
// derived from, or mixed with the real "People reached" number (which comes only from the API, see countUp.mjs and widgetReach.js).

// Extra cities, in the 1360 x 450 coordinates of /images/world-connections.jpg, placed on the land of the picture. `hub` is the permanent city
// the line runs to (one of the six in GlobalConnections).
export const EXTRA_CITIES = [
  { id: "toronto", x: 372, y: 132, hub: "london" },
  { id: "mexicoCity", x: 278, y: 212, hub: "london" },
  { id: "saoPaulo", x: 445, y: 333, hub: "london" },
  { id: "paris", x: 654, y: 136, hub: "dhaka" },
  { id: "lagos", x: 668, y: 250, hub: "dubai" },
  { id: "nairobi", x: 780, y: 276, hub: "singapore" },
  { id: "johannesburg", x: 748, y: 346, hub: "dhaka" },
  { id: "istanbul", x: 753, y: 149, hub: "dhaka" },
  { id: "riyadh", x: 794, y: 214, hub: "singapore" },
  { id: "tokyo", x: 1145, y: 162, hub: "dhaka" },
  { id: "beijing", x: 1100, y: 132, hub: "dubai" }
];

/** How long one link lives from its first light to its last fade, in milliseconds. */
export const LINK_LIFE_MS = 5200;
/** At most this many extra links are on the map at once, so it stays calm. */
export const MAX_ACTIVE = 2;

/** Wait before the next extra city lights up: between 2.2 s and 4.4 s. `rng` returns a number in [0, 1). */
export const nextDelay = (rng = Math.random) => 2200 + Math.floor(rng() * 2200);

/**
 * The next city to light up, or null when none can. Never one that is on the map right now (`busy`), and, when there is a choice, never one
 * of the last few shown (`recent`), so the same country does not come back straight away.
 */
export const pickCity = (cities, busy = [], recent = [], rng = Math.random) => {
  const free = cities.filter((city) => !busy.includes(city.id));
  if (free.length === 0) return null;
  const fresh = free.filter((city) => !recent.includes(city.id));
  const pool = fresh.length > 0 ? fresh : free;
  return pool[Math.min(pool.length - 1, Math.floor(rng() * pool.length))];
};

/** The memory of recent cities after `id` was shown: newest last, at most `limit` long. */
export const remember = (recent, id, limit = 4) => [...recent.filter((item) => item !== id), id].slice(-limit);

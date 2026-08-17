// ─────────────────────────────────────────────────────────────────────────────
// images.js — the template's default NORTH-INDIAN wedding photos, COMMITTED into the
// repo (public/img). Every image was reviewed by eye to read as a genuinely North
// Indian wedding (red/pink lehenga + sherwani, marigold/genda phool décor, ornate
// mandap, Rajasthani palace/haveli, paranda-braided bride) AND premium. Crucially,
// NO client face is revealed — the set is silhouettes, back-of-bride, and décor
// shots only (risk-avoidance for a sample site). This is the NORTH variant of the
// photographer template (region: north/west/east); the South variant lives in
// photographer-template. Served from the site's own GitHub Pages CDN — no external
// hotlink. A client later swaps these for their own photos by replacing files in
// public/img.
// ─────────────────────────────────────────────────────────────────────────────

const img = (name) => `${import.meta.env.BASE_URL || './'}img/${name}`

export const HERO = img('hero.jpg')     // couple silhouette in palace arches — faces hidden
export const ABOUT = img('about.jpg')   // grand floral mandap with thrones (no people)

// "What We Shoot" story images — paired by index with siteData.services[]:
//   0 Candid Wedding  1 Wedding Films  2 Pre-Wedding  3 Maternity/Newborn  4 Events/Birthdays
export const SERVICE_IMGS = [
  img('svc-candid.jpg'),     // bride from behind — pink lehenga, paranda braid, no face
  img('svc-films.jpg'),      // Hawa Mahal, Jaipur (cinematic)
  img('svc-prewedding.jpg'), // couple silhouette by a window
  img('svc-maternity.jpg'),  // godh-bharai belly detail (no face)
  img('svc-events.jpg'),     // floating candles + rose petals
]

// Portfolio gallery
export const PROJECT_IMGS = [
  img('p1.jpg'),          // marigold (genda phool) entrance archway
  img('svc-candid.jpg'),  // bride from behind — pink lehenga
  img('p4.jpg'),          // pink rose flower-wall backdrop
  img('p2.jpg'),          // marigold + rose floral arrangement
  img('svc-events.jpg'),  // floating candles + petals
  img('p3.jpg'),          // bride from behind under grand arches — no face
  img('svc-films.jpg'),   // Hawa Mahal, Jaipur
  img('about.jpg'),       // grand floral mandap
]

// Films section stills (most cinematic of the set)
export const FILM_IMGS = [img('svc-prewedding.jpg'), img('svc-films.jpg'), img('svc-events.jpg')]

// Central asset registry — now wired to the real files in /public.
//   products    -> /public/images/product/*.jpeg
//   hero video  -> /public/videos/hero.mp4 (keyframe-dense re-encode for smooth scrubbing)
//   hero poster -> /public/videos/hero-poster.jpg (first frame of the video)
// craftMacro / specMacro reuse two of the product shots (only four photos were supplied).

export const assets = {
  // Hero (scroll-scrubbed video).
  heroVideo: "/videos/hero.mp4",
  heroPoster: "/videos/hero-poster.jpg",

  // Four product photos (order matches the `watches` array in products.ts).
  products: [
    "/images/product/nocturne.jpeg", // Nocturne 01
    "/images/product/meridien.jpeg", // Méridien GMT
    "/images/product/atlas.jpeg", // Atlas Chronograph
    "/images/product/solaire.jpeg", // Solaire Skeleton
  ],

  // Craftsmanship macro (warm rose-gold piece ties to the champagne accent).
  craftMacro: "/images/product/solaire.jpeg",

  // One spec tile carries a steel-case shot for visual variation.
  specMacro: "/images/product/atlas.jpeg",
} as const;

// True once a real local hero video is wired (it now is).
export const hasHeroVideo = !assets.heroVideo.startsWith("http");

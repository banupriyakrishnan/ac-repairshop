/**
 * Photos used in fixed places on the site.
 *
 * REAL photos from the client only (no stock photos presented as "our team").
 *
 * Hero photo — how to add it:
 *  1. Save a photo of your technician at work (or a finished job) as
 *     /public/images/hero/technician.webp, at least 1600 px wide, landscape (16:9 or 3:2).
 *  2. Set `src` below to "/images/hero/technician.webp" and fix width/height to the real pixels.
 *  3. Describe the photo in `alt` (who / what / where).
 * While `src` is null the live site shows nothing; `npm run dev` shows a dashed placeholder.
 */
export const heroPhoto: {
  src: string | null;
  alt: string;
  width: number;
  height: number;
} = {
  // TODO(client): stock photo (Pexels, José Andrés Pacheco Cortes) — swap for a real job photo
  src: "/pexels-jose-andres-pacheco-cortes-3641213-5463575.jpg",
  alt: "Technician checking refrigerant pressure on an outdoor AC unit with a gauge manifold",
  width: 5293,
  height: 3760,
};

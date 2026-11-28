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
  src: null, // TODO(client): real technician / job photo
  alt: "Sri Sai Cooling technician servicing a split AC at a home in Chromepet",
  width: 1600,
  height: 900,
};

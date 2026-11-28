/**
 * "Recent jobs" — REAL before/after photos from the client's own jobs only.
 *
 * How to add a job:
 *  1. Put both photos in /public/projects/, e.g.
 *       /public/projects/chromepet-gas-before.webp
 *       /public/projects/chromepet-gas-after.webp
 *     Same size and orientation for both (4:3 landscape works best, ~1200×900).
 *  2. Add an entry below. `alt` describes what the photo SHOWS (helps Google + screen readers).
 *
 *   {
 *     service: "AC Chemical Cleaning",
 *     area: "Chromepet",
 *     before: { src: "/projects/chromepet-clean-before.webp", alt: "Dusty split AC indoor coil before cleaning" },
 *     after:  { src: "/projects/chromepet-clean-after.webp",  alt: "Same coil after chemical cleaning" },
 *     width: 1200, height: 900,
 *   },
 *
 * The strip is hidden on the live site while this list is empty.
 */
export type Project = {
  service: string;
  area?: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  width: number;
  height: number;
};

// TODO(client): real before/after job photos.
export const projects: Project[] = [];

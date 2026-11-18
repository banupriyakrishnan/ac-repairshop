export type GalleryItem = {
  src: string; // path inside /public, e.g. "/images/gallery/installation-chromepet.webp"
  alt: string; // describe the photo (helps SEO + screen readers)
  caption?: string;
  width: number;
  height: number;
};

/**
 * REAL job photos from the client only.
 * The old website's photos were stock images, so we did not reuse them —
 * showing stock photos as "our work" would mislead customers.
 *
 * How to add a photo:
 *  1. Put the file in /public/images/gallery/
 *  2. Add an entry below, e.g.
 *     { src: "/images/gallery/install-1.webp", alt: "Split AC installation in Chromepet",
 *       caption: "AC installation – Chromepet", width: 1200, height: 900 },
 */
export const gallery: GalleryItem[] = [];

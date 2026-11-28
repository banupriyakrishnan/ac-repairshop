import type { Metadata } from "next";
import Image from "next/image";
import { Camera } from "lucide-react";

import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { gallery } from "@/data/gallery";
import { copy } from "@/data/copy";

export const metadata: Metadata = {
  title: copy.meta.galleryTitle,
  description: copy.meta.galleryDescription,
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  return (
    <>
      <PageHeader title={copy.gallery.title} description={copy.gallery.description} crumbs={[{ label: copy.gallery.crumb }]} />

      <Container className="py-16 lg:py-20">
        {gallery.length > 0 ? (
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {gallery.map((g) => (
              <figure key={g.src} className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
                {/* next/image: auto-resizes, converts to modern formats and lazy-loads */}
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 hover:scale-105"
                />
                {g.caption && <figcaption className="p-4 text-sm font-medium">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl border-2 border-dashed border-border p-10 text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Camera className="size-8" />
            </span>
            <h2 className="mt-6 text-2xl font-bold">{copy.gallery.emptyTitle}</h2>
            <p className="mt-3 text-muted-foreground">{copy.gallery.emptyText}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <BookButton />
              <CallButton />
              <WhatsAppButton />
            </div>
          </div>
        )}
      </Container>

      <CtaBand />
    </>
  );
}

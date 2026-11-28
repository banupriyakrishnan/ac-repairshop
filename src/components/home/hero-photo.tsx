import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { heroPhoto } from "@/data/media";
import { cn } from "@/lib/utils";

/**
 * Real technician / job photo in the hero (set it in src/data/media.ts).
 *
 * Next.js 16: `priority` is deprecated — the docs recommend `loading="eager"` +
 * `fetchPriority="high"` for the hero (LCP) image. This is the ONLY image on the
 * site that should load eagerly.
 */
export function HeroPhoto({ className }: { className?: string }) {
  if (!heroPhoto.src) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <div
        className={cn(
          "flex aspect-video flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/30 bg-white/5 p-4 text-center text-sm text-white/70",
          className,
        )}
      >
        <ImageIcon aria-hidden="true" className="size-8" />
        TODO: real technician / job photo (1600×900) — see src/data/media.ts
      </div>
    );
  }

  return (
    <Image
      src={heroPhoto.src}
      alt={heroPhoto.alt}
      width={heroPhoto.width}
      height={heroPhoto.height}
      loading="eager"
      fetchPriority="high"
      // full width on phones; about half the 1280px container on desktop
      sizes="(min-width: 1024px) 600px, 100vw"
      className={cn("aspect-video w-full rounded-2xl object-cover shadow-2xl shadow-black/30 ring-1 ring-white/10", className)}
    />
  );
}

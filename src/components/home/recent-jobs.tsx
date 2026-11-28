import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { DevTodo } from "@/components/shared/dev-todo";
import { SectionHeading } from "@/components/shared/section-heading";
import { copy } from "@/data/copy";
import { projects } from "@/data/projects";

function Photo({ src, alt, label, width, height }: { src: string; alt: string; label: string; width: number; height: number }) {
  return (
    <div className="relative">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        // lazy by default — this strip is below the fold. Each photo is ~half a card wide.
        sizes="(min-width: 1024px) 200px, 42vw"
        className="aspect-[4/3] w-full rounded-lg object-cover"
      />
      <span className="absolute left-2 top-2 rounded-md bg-black/65 px-2 py-0.5 text-xs font-semibold text-white">{label}</span>
    </div>
  );
}

/**
 * Before → after photos of real jobs. Swipeable row on phones, 3-up grid on desktop.
 * Hidden on the live site until photos are added in src/data/projects.ts.
 */
export function RecentJobs() {
  if (projects.length === 0) {
    return (
      <Container className="py-4">
        <DevTodo>Recent jobs strip (before → after photos) — add files to /public/projects and entries to src/data/projects.ts</DevTodo>
      </Container>
    );
  }

  const t = copy.recentJobs;
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {projects.map((p) => (
            <li key={p.before.src} className="w-[85%] shrink-0 snap-center rounded-2xl border border-border bg-white p-3 shadow-sm sm:w-[60%] lg:w-auto">
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <Photo {...p.before} label={t.before} width={p.width} height={p.height} />
                <ArrowRight aria-hidden="true" className="size-4 text-muted-foreground" />
                <Photo {...p.after} label={t.after} width={p.width} height={p.height} />
              </div>
              <p className="mt-3 px-1 font-semibold">
                {p.service}
                {p.area && <span className="font-normal text-muted-foreground"> · {p.area}</span>}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

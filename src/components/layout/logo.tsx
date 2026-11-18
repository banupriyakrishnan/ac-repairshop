import Link from "next/link";
import { Snowflake } from "lucide-react";

import { business } from "@/data/business";
import { cn } from "@/lib/utils";

/**
 * Text + icon logo. Replace with the client's real logo file
 * (put it in /public and use next/image) once we receive it.
 */
export function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5", className)}
      aria-label={`${business.name} – Home`}
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Snowflake className="size-6" />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block text-lg font-extrabold tracking-tight",
            variant === "dark" ? "text-foreground" : "text-white",
          )}
        >
          Sri Sai
        </span>
        <span
          className={cn(
            "block text-xs font-semibold uppercase tracking-[0.18em]",
            variant === "dark" ? "text-primary" : "text-sky-300",
          )}
        >
          Cooling System
        </span>
      </span>
    </Link>
  );
}

import { cn } from "@/lib/utils";

/**
 * Dashed "TODO" box shown ONLY in `npm run dev`, marking where real content
 * (reviews, figures, photos) will appear once the client provides it.
 * On the live site it renders nothing, so visitors never see placeholders.
 */
export function DevTodo({ children, tone = "light", className }: { children: React.ReactNode; tone?: "light" | "dark"; className?: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <p
      className={cn(
        "rounded-lg border border-dashed px-3 py-2 text-xs",
        tone === "dark" ? "border-amber-300/60 text-amber-200" : "border-amber-500 bg-amber-50 text-amber-800",
        className,
      )}
    >
      TODO: {children}
    </p>
  );
}

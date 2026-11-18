import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/**
 * Label + input + error message, wired up for accessibility:
 * the error has an id so the input can point to it with aria-describedby,
 * and role="alert" makes screen readers announce it.
 */
export function FormField({
  id,
  label,
  error,
  optional,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional ? (
          <span className="font-normal text-muted-foreground">(optional)</span>
        ) : (
          <span className="text-destructive" aria-hidden="true">*</span>
        )}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Shared size/style for inputs so all forms look the same (16px text avoids iPhone zoom). */
export const fieldClass = "h-11 w-full bg-white text-base md:text-sm";

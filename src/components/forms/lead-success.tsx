"use client";

import { CircleCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { business } from "@/data/business";

/** Shown after a successful submission: booking ID + next steps. */
export function LeadSuccess({
  leadCode,
  name,
  onReset,
}: {
  leadCode: string;
  name: string;
  onReset: () => void;
}) {
  return (
    <div className="animate-in fade-in zoom-in-95 text-center duration-300" role="status" aria-live="polite">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-green-100 text-green-600">
        <CircleCheck className="size-9" />
      </span>
      <h3 className="mt-5 text-2xl font-bold">Thank you, {name}!</h3>
      <p className="mt-2 text-muted-foreground">
        We&apos;ve received your request. Our team will call you shortly to confirm the visit.
      </p>

      <div className="mx-auto mt-6 max-w-xs rounded-xl border-2 border-dashed border-primary/30 bg-secondary px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Your booking ID</p>
        <p className="mt-1 font-mono text-xl font-bold tracking-wide text-primary">{leadCode}</p>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">Need it urgently? Contact us right away:</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <CallButton size="lg" className="h-11 px-5" />
        <WhatsAppButton
          size="lg"
          className="h-11 px-5"
          message={`Hi ${business.name}, my booking ID is ${leadCode}. Please confirm my AC service visit.`}
        />
      </div>

      <Button variant="link" className="mt-4" onClick={onReset}>
        Submit another request
      </Button>
    </div>
  );
}

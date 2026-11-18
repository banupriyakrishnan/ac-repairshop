import { LeadForm } from "@/components/forms/lead-form";

/** Hero "Get a call back" card. The form logic lives in the reusable LeadForm. */
export function QuickEnquiryCard() {
  return (
    <div className="rounded-3xl bg-white p-6 text-foreground shadow-2xl shadow-black/20 ring-1 ring-black/5 sm:p-8">
      <h2 className="text-2xl font-bold">Get a Free Call Back</h2>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">
        Share your details — our team will call you to confirm the visit.
      </p>
      <LeadForm variant="quick" source="hero" />
    </div>
  );
}

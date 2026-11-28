import { LeadForm } from "@/components/forms/lead-form";
import { FormProof } from "@/components/shared/form-proof";
import { copy } from "@/data/copy";

/** Hero "Get a call back" card. The form logic lives in the reusable LeadForm. */
export function QuickEnquiryCard() {
  return (
    <div className="on-light rounded-3xl bg-white p-6 text-foreground shadow-2xl shadow-black/20 ring-1 ring-black/5 sm:p-8">
      <h2 className="text-2xl font-bold">{copy.quickEnquiry.title}</h2>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">{copy.quickEnquiry.text}</p>
      <LeadForm variant="quick" source="hero" />
      {/* Real reviews right where visitors hesitate before typing their number */}
      <FormProof className="mt-6 border-t border-border pt-6" />
    </div>
  );
}

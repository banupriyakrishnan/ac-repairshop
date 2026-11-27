import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { EmergencyLine } from "@/components/shared/emergency-line";
import { copy } from "@/data/copy";

/** Big call-to-action band. Placed once per page, near the point where a visitor has decided. */
export function CtaBand({ title, text }: { title?: string; text?: string }) {
  return (
    <section className="py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-blue-800 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(40%_60%_at_80%_0%,rgba(255,255,255,0.18),transparent)]"
          />
          <h2 className="relative text-3xl font-bold sm:text-4xl">{title ?? copy.ctaBand.title}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">{text ?? copy.ctaBand.text}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <CallButton />
            <WhatsAppButton />
            <BookButton className="bg-white text-primary hover:bg-white/90" />
          </div>
          <EmergencyLine tone="dark" className="relative mx-auto mt-6 w-fit text-left" />
        </div>
      </Container>
    </section>
  );
}

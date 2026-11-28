import { ChevronDown } from "lucide-react";

import { DevTodo } from "@/components/shared/dev-todo";
import { answered, unanswered, type Faq } from "@/data/faqs";

/**
 * FAQ list built on native <details>/<summary>:
 *  - works with zero JavaScript (and before hydration)
 *  - answers are in the HTML, so Google can read them
 *  - keyboard + screen-reader support comes from the browser
 * Only confirmed answers are shown; unconfirmed ones appear in a dev-only TODO box.
 */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  const todo = unanswered(faqs);
  return (
    <div className="w-full">
      {answered(faqs).map((f) => (
        <details key={f.question} className="group border-b border-border last:border-b-0">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold [&::-webkit-details-marker]:hidden">
            {f.question}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="pb-5 text-base leading-relaxed text-muted-foreground">{f.answer}</p>
        </details>
      ))}
      {todo.length > 0 && (
        <DevTodo className="my-4">
          {todo.length} FAQ answer(s) hidden until the client confirms them (src/data/faqs.ts):{" "}
          {todo.map((f) => `“${f.question}” — ${f.todo ?? "confirm answer"}`).join(" · ")}
        </DevTodo>
      )}
    </div>
  );
}

/**
 * FAQPage structured data for the same (confirmed) questions.
 * `<` is escaped so a stray "</script>" in an answer can never break out of the tag.
 */
export function FaqJsonLd({ faqs }: { faqs: Faq[] }) {
  const items = answered(faqs);
  if (items.length === 0) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

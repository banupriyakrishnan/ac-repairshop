"use client";

import { useRef, useState } from "react";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";

import { addLeadDetails } from "@/actions/submit-lead";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { copy } from "@/data/copy";
import { areaOptions, timeSlotOptions } from "@/lib/validations/lead";
import { FormField, fieldClass } from "./form-field";

export type SavedLead = { leadCode: string; token: string; name: string; service: string };

/**
 * Step 2 of the quick form. The lead is ALREADY saved when this shows, so
 * both fields are optional and "Skip" is always one tap away. Whatever happens
 * here, the visitor ends on the thank-you page.
 */
export function LeadDetailsStep({ lead, idPrefix, onDone }: { lead: SavedLead; idPrefix: string; onDone: () => void }) {
  const [area, setArea] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [sending, setSending] = useState(false);
  const busy = useRef(false);
  const t = copy.step2;
  const id = (name: string) => `${idPrefix}-step2-${name}`;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setSending(true);
    try {
      if (area || preferredTime) await addLeadDetails({ ...lead, area, preferredTime });
    } catch {
      /* lead is already saved — never block the visitor here */
    }
    onDone();
  }

  return (
    <form onSubmit={send} className="grid gap-4" aria-labelledby={id("title")}>
      <div role="status" className="flex items-start gap-3 rounded-xl bg-green-50 p-4 text-green-900">
        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-600" />
        <div>
          <p id={id("title")} className="font-semibold">
            {t.saved(lead.name.split(" ")[0])}
          </p>
          <p className="text-sm text-green-800">{t.helps}</p>
        </div>
      </div>

      <FormField id={id("area")} label={copy.form.area} optional>
        <Select value={area} onValueChange={setArea}>
          <SelectTrigger id={id("area")} className={fieldClass}>
            <SelectValue placeholder={copy.form.areaPlaceholder} />
          </SelectTrigger>
          <SelectContent position="popper">
            {areaOptions.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <FormField id={id("time")} label={copy.form.preferredTime} optional>
        <Select value={preferredTime} onValueChange={setPreferredTime}>
          <SelectTrigger id={id("time")} className={fieldClass}>
            <SelectValue placeholder={copy.form.timePlaceholder} />
          </SelectTrigger>
          <SelectContent position="popper">
            {timeSlotOptions.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <Button type="submit" variant="cta" size="xl" className="w-full" disabled={sending} aria-busy={sending}>
        {sending ? (
          <>
            <LoaderCircle className="animate-spin" /> {copy.form.sending}
          </>
        ) : (
          <>
            {t.send} <ArrowRight />
          </>
        )}
      </Button>
      <Button type="button" variant="ghost" className="min-h-12 text-muted-foreground" disabled={sending} onClick={onDone}>
        {t.skip}
      </Button>
    </form>
  );
}

"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, PhoneCall, Send, ShieldCheck } from "lucide-react";

import { submitLead } from "@/actions/submit-lead";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { copy } from "@/data/copy";
import { trackGenerateLead } from "@/lib/analytics";
import { getTracking, markLeadSubmitted } from "@/lib/tracking";
import {
  acTypeOptions,
  areaOptions,
  leadSchema,
  serviceOptions,
  timeSlotOptions,
  todayIST,
  type LeadData,
  type LeadInput,
} from "@/lib/validations/lead";
import { cn } from "@/lib/utils";
import { FormField, fieldClass } from "./form-field";
import { LeadDetailsStep, type SavedLead } from "./lead-details-step";

type Variant = "quick" | "full";

type Props = {
  /** quick = 3 fields (name, mobile, service) + optional step 2; full = everything (booking page) */
  variant?: Variant;
  source: LeadInput["source"]; // which form the lead came from
  defaultService?: string;
  defaultArea?: string;
  /** Called right before going to /thank-you (e.g. to close a pop-up). */
  onComplete?: () => void;
  /** Prefix for element ids; set it when the same `source` appears twice on one page. */
  idPrefix?: string;
  /** A/B variant shown on this page (landing page); otherwise read from the cookie. */
  abVariant?: string;
};

export const thankYouHref = (leadCode: string) => `/thank-you?ref=${encodeURIComponent(leadCode)}`;

/**
 * Lead form.
 *  Step 1 (quick): name + mobile + service → the lead is SAVED right away.
 *  Step 2 (quick, optional): area + preferred time → added to the same lead.
 *  Then → /thank-you.  The full booking form saves everything in one step.
 *
 * Safety nets: honeypot field, button disabled + re-entry guard while sending
 * ("Sending…"), inline errors that keep everything the visitor typed.
 */
export function LeadForm({
  variant = "full",
  source,
  defaultService = "",
  defaultArea = "",
  onComplete,
  idPrefix = source,
  abVariant,
}: Props) {
  const router = useRouter();
  const [saved, setSaved] = useState<SavedLead | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const sending = useRef(false); // blocks a 2nd submit even before React re-renders (fast double-tap)

  // useForm<what the inputs hold, context, clean output after Zod>
  const form = useForm<LeadInput, unknown, LeadData>({
    resolver: zodResolver(leadSchema),
    mode: "onTouched", // validate a field when the user leaves it, then live while fixing
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      area: defaultArea,
      service: defaultService,
      acType: "",
      message: "",
      preferredDate: "",
      preferredTime: "",
      source,
      company: "",
    },
  });
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = form;

  function finish(leadCode: string) {
    onComplete?.();
    router.push(thankYouHref(leadCode));
  }

  // Only runs if the browser-side Zod validation passed.
  async function onSubmit(values: LeadData) {
    if (sending.current) return;
    sending.current = true;
    setServerError(null);
    try {
      const tracking = getTracking({ variant: abVariant });
      const res = await submitLead({ ...values, tracking }); // ← Server Action (POST)
      if (res.ok) {
        markLeadSubmitted();
        trackGenerateLead({ source, variant: tracking.variant, service: values.service });
        if (variant === "quick") {
          setSaved({ leadCode: res.leadCode, token: res.token, name: values.name, service: values.service });
        } else {
          finish(res.leadCode);
        }
        return;
      }
      // Server-side validation failed: show its messages on the right fields (typed values stay).
      for (const [field, messages] of Object.entries(res.fieldErrors ?? {})) {
        if (messages?.[0]) setError(field as keyof LeadInput, { message: messages[0] });
      }
      setServerError(res.message);
    } catch {
      setServerError(copy.form.genericError);
    } finally {
      sending.current = false;
    }
  }

  if (saved) {
    return <LeadDetailsStep lead={saved} idPrefix={idPrefix} onDone={() => finish(saved.leadCode)} />;
  }

  const isFull = variant === "full";
  const err = (name: keyof LeadInput) => errors[name]?.message;
  const a11y = (name: keyof LeadInput) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${idPrefix}-${name}-error` : undefined,
  });
  const id = (name: string) => `${idPrefix}-${name}`; // unique ids even with 2 forms on one page

  return (
    <form onSubmit={(e) => handleSubmit(onSubmit)(e)} noValidate className="grid gap-4">
      <div className={cn("grid gap-4", isFull && "sm:grid-cols-2")}>
        <FormField id={id("name")} label={copy.form.name} error={err("name")}>
          <Input id={id("name")} autoComplete="name" placeholder={copy.form.namePlaceholder} className={fieldClass} {...a11y("name")} {...register("name")} />
        </FormField>

        <FormField id={id("phone")} label={copy.form.phone} error={err("phone")}>
          <Input
            id={id("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            // digits, spaces, + and - only; the server normalises "+91 98765-43210" → "9876543210"
            pattern="[0-9+\s\-]{10,16}"
            maxLength={16}
            placeholder={copy.form.phonePlaceholder}
            className={fieldClass}
            {...a11y("phone")}
            {...register("phone")}
          />
        </FormField>

        {isFull && (
          <FormField id={id("email")} label={copy.form.email} optional error={err("email")} className="sm:col-span-2">
            <Input id={id("email")} type="email" autoComplete="email" placeholder={copy.form.emailPlaceholder} className={fieldClass} {...a11y("email")} {...register("email")} />
          </FormField>
        )}

        {/* shadcn Select isn't a native <select>, so we connect it with <Controller> */}
        <FormField id={id("service")} label={copy.form.service} error={err("service")}>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id={id("service")} className={fieldClass} onBlur={field.onBlur} {...a11y("service")}>
                  <SelectValue placeholder={copy.form.servicePlaceholder} />
                </SelectTrigger>
                <SelectContent position="popper">
                  {serviceOptions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        {isFull && (
          <>
            <FormField id={id("area")} label={copy.form.area} optional error={err("area")}>
              <Controller
                control={control}
                name="area"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id={id("area")} className={fieldClass} onBlur={field.onBlur} {...a11y("area")}>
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
                )}
              />
            </FormField>

            <FormField id={id("acType")} label={copy.form.acType} optional error={err("acType")}>
              <Controller
                control={control}
                name="acType"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id={id("acType")} className={fieldClass} {...a11y("acType")}>
                      <SelectValue placeholder={copy.form.acTypePlaceholder} />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      {acTypeOptions.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </FormField>

            <FormField id={id("preferredDate")} label={copy.form.preferredDate} optional error={err("preferredDate")}>
              <Input
                id={id("preferredDate")}
                type="date"
                className={fieldClass}
                // set the earliest selectable date when the picker opens (avoids server/browser date mismatch)
                onFocus={(e) => (e.currentTarget.min = todayIST())}
                {...a11y("preferredDate")}
                {...register("preferredDate")}
              />
            </FormField>

            <FormField id={id("preferredTime")} label={copy.form.preferredTime} optional error={err("preferredTime")}>
              <Controller
                control={control}
                name="preferredTime"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id={id("preferredTime")} className={fieldClass} {...a11y("preferredTime")}>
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
                )}
              />
            </FormField>

            <FormField id={id("message")} label={copy.form.message} optional error={err("message")} className="sm:col-span-2">
              <Textarea
                id={id("message")}
                rows={4}
                placeholder={copy.form.messagePlaceholder}
                className="min-h-28 bg-white text-base md:text-sm"
                {...a11y("message")}
                {...register("message")}
              />
            </FormField>
          </>
        )}
      </div>

      {/* Honeypot: invisible to people (and skipped by keyboard/screen readers), but bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      {serverError && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {serverError}
        </p>
      )}

      <Button type="submit" variant="cta" size="xl" className="mt-1 w-full" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? (
          <>
            <LoaderCircle className="animate-spin" /> {copy.form.sending}
          </>
        ) : isFull ? (
          <>
            <Send /> {copy.form.submitFull}
          </>
        ) : (
          <>
            <PhoneCall /> {copy.form.submitQuick}
          </>
        )}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <ShieldCheck className="size-4 shrink-0" />
        {copy.form.privacy}
      </p>
    </form>
  );
}

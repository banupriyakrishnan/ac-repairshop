"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, PhoneCall, Send, ShieldCheck } from "lucide-react";

import { submitLead } from "@/actions/submit-lead";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { copy } from "@/data/copy";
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
import { LeadSuccess } from "./lead-success";

type Variant = "quick" | "full";

type Props = {
  variant?: Variant; // quick = 4 fields (hero/popup), full = all fields (booking page)
  source: LeadInput["source"]; // which form the lead came from (shown in admin)
  defaultService?: string;
  defaultArea?: string;
  onSuccess?: () => void;
};

export function LeadForm({ variant = "full", source, defaultService = "", defaultArea = "", onSuccess }: Props) {
  const [result, setResult] = useState<{ leadCode: string; name: string } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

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
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = form;

  // Only runs if the browser-side Zod validation passed.
  async function onSubmit(values: LeadData) {
    setServerError(null);
    try {
      const res = await submitLead(values); // ← calls the Server Action (POST to our server)
      if (res.ok) {
        setResult({ leadCode: res.leadCode, name: values.name.split(" ")[0] });
        reset();
        onSuccess?.();
        return;
      }
      // Server-side validation failed: show its messages on the right fields.
      for (const [field, messages] of Object.entries(res.fieldErrors ?? {})) {
        if (messages?.[0]) setError(field as keyof LeadInput, { message: messages[0] });
      }
      setServerError(res.message);
    } catch {
      setServerError(copy.form.genericError);
    }
  }

  if (result) {
    return <LeadSuccess leadCode={result.leadCode} name={result.name} onReset={() => setResult(null)} />;
  }

  const isFull = variant === "full";
  const err = (name: keyof LeadInput) => errors[name]?.message;
  const a11y = (name: keyof LeadInput) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${source}-${name}-error` : undefined,
  });
  const id = (name: string) => `${source}-${name}`; // unique ids even with 2 forms on one page

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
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
        <FormField id={id("area")} label={copy.form.area} error={err("area")}>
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

            <FormField id={id("preferredTime")} label={copy.form.preferredTime} optional error={err("preferredTime")} className="sm:col-span-2">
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

      <Button type="submit" variant="cta" size="xl" className="mt-1 w-full" disabled={isSubmitting}>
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

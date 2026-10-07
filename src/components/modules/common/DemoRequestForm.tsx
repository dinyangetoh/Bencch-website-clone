"use client";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  demoSchema,
  featureOptions,
} from "@/lib/validations/lead-form";
import {
  DEMO_FIELDS,
  TEAM_COMPOSITION_OPTIONS,
  HEADCOUNT_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/contents/LeadFormData";

export function DemoRequestForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(demoSchema as any),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      teamComposition: "",
      headcount: "",
      timeline: "",
      features: [],
    }
  });

  async function submit(data: any) {
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (!endpoint) {
      setStatus(
        "Online submissions aren’t available yet. Your details have not been sent.",
      );
      return;
    }
    setBusy(true);
    setStatus("");

    const payload = { kind: "demo", ...data };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus(
        "Thank you. Your request has been sent. Our team will be in touch.",
      );
      reset();
    } catch {
      setStatus("Your request could not be sent. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit(submit)}>
      <div className="form-grid">
        {DEMO_FIELDS.map(
          ({ label, name, type, placeholder, autoComplete }) => (
            <label key={name}>
              {label}
              <span aria-hidden="true"> *</span>
              <Input
                {...register(name as any)}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                maxLength={200}
                className={
                  errors[name as any]
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
              />
              {errors[name as any] && (
                <span className="text-sm text-destructive mt-1 block">
                  {(errors[name as any] as any)?.message}
                </span>
              )}
            </label>
          ),
        )}
        <label className="form-full">
          Team Composition <span aria-hidden="true">*</span>
          <Controller
            control={control}
            name="teamComposition"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  className={
                    errors.teamComposition
                      ? "border-destructive focus:ring-destructive"
                      : ""
                  }
                >
                  <SelectValue placeholder="Please select" />
                </SelectTrigger>
                <SelectContent>
                  {TEAM_COMPOSITION_OPTIONS.map((v) => (
                    <SelectItem key={v} value={v}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.teamComposition && (
            <span className="text-sm text-destructive mt-1 block">
              {(errors.teamComposition as any).message}
            </span>
          )}
        </label>
        <label>
          Company Headcount <span aria-hidden="true">*</span>
          <Controller
            control={control}
            name="headcount"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  className={
                    errors.headcount
                      ? "border-destructive focus:ring-destructive"
                      : ""
                  }
                >
                  <SelectValue placeholder="Please select" />
                </SelectTrigger>
                <SelectContent>
                  {HEADCOUNT_OPTIONS.map((v) => (
                    <SelectItem key={v} value={v}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.headcount && (
            <span className="text-sm text-destructive mt-1 block">
              {(errors.headcount as any).message}
            </span>
          )}
        </label>
        <label>
          How soon are you looking to start?{" "}
          <span aria-hidden="true">*</span>
          <Controller
            control={control}
            name="timeline"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  className={
                    errors.timeline
                      ? "border-destructive focus:ring-destructive"
                      : ""
                  }
                >
                  <SelectValue placeholder="Please select" />
                </SelectTrigger>
                <SelectContent>
                  {TIMELINE_OPTIONS.map((v) => (
                    <SelectItem key={v} value={v}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.timeline && (
            <span className="text-sm text-destructive mt-1 block">
              {(errors.timeline as any).message}
            </span>
          )}
        </label>
        <fieldset className="form-full">
          <legend>
            What features are you interested in? (Select all that apply)
          </legend>
          <Controller
            control={control}
            name="features"
            render={({ field }) => (
              <div className="checkbox-grid">
                {featureOptions.map((v) => {
                  const checked = field.value?.includes(v);
                  return (
                    <label key={v}>
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(isChecked) => {
                          if (isChecked) {
                            field.onChange([...(field.value || []), v]);
                          } else {
                            field.onChange(
                              field.value?.filter(
                                (item: string) => item !== v,
                              ) || [],
                            );
                          }
                        }}
                      />
                      {v}
                    </label>
                  );
                })}
              </div>
            )}
          />
          {errors.features && (
            <span className="text-sm text-destructive mt-2 block">
              {(errors.features as any).message}
            </span>
          )}
        </fieldset>
      </div>
      <button className="button" type="submit" disabled={busy}>
        {busy ? "Sending…" : "Book a Demo"}
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </button>
      <p className="form-notice" role="status">
        {status ||
          (!process.env.NEXT_PUBLIC_CONTACT_ENDPOINT
            ? "Online submissions are not available yet."
            : "")}
      </p>
    </form>
  );
}

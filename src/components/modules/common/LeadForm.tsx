"use client";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  contactSchema,
  featureOptions,
} from "@/lib/validations/lead-form";

type FormFieldDef = {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  autoComplete: string;
};

const DEMO_FIELDS: FormFieldDef[] = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    placeholder: "Your full name",
    autoComplete: "name",
  },
  {
    label: "Work Email",
    name: "email",
    type: "email",
    placeholder: "you@company.com",
    autoComplete: "email",
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "tel",
    placeholder: "+2349152460824",
    autoComplete: "tel",
  },
  {
    label: "Company Name",
    name: "company",
    type: "text",
    placeholder: "Acme Corp",
    autoComplete: "organization",
  },
];

const CONTACT_FIELDS: FormFieldDef[] = [
  {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "Your first name",
    autoComplete: "given-name",
  },
  {
    label: "Last Name",
    name: "lastName",
    type: "text",
    placeholder: "Your last name",
    autoComplete: "family-name",
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    placeholder: "you@company.com",
    autoComplete: "email",
  },
  {
    label: "Subject",
    name: "subject",
    type: "text",
    placeholder: "How can we help?",
    autoComplete: "off",
  },
];

const TEAM_COMPOSITION_OPTIONS = [
  "International Contractors",
  "Full-time Global (EOR)",
  "Local Employees only",
  "Mix of Local & Global team",
];

const HEADCOUNT_OPTIONS = ["1–10", "11–50", "51–200", "201–500", "500+"];

const TIMELINE_OPTIONS = [
  "Immediately (Within 2 weeks)",
  "Within 1 month",
  "Within 1–3 months",
  "Just researching/exploring",
];

export function LeadForm({ kind }: { kind: "demo" | "contact" }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const schema = kind === "demo" ? demoSchema : contactSchema;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema as any),
    defaultValues:
      kind === "demo"
        ? {
            fullName: "",
            email: "",
            phone: "",
            company: "",
            teamComposition: "",
            headcount: "",
            timeline: "",
            features: [],
          }
        : { firstName: "", lastName: "", email: "", subject: "", message: "" },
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

    const payload = { kind, ...data };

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
        {(kind === "demo" ? DEMO_FIELDS : CONTACT_FIELDS).map(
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
        {kind === "demo" ? (
          <>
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
          </>
        ) : (
          <label className="form-full">
            Message <span aria-hidden="true">*</span>
            <Textarea
              {...register("message")}
              placeholder="Tell us how we can help"
              rows={6}
              maxLength={5000}
              className={
                errors.message
                  ? "border-destructive focus-visible:ring-destructive"
                  : ""
              }
            />
            {errors.message && (
              <span className="text-sm text-destructive mt-1 block">
                {(errors.message as any).message}
              </span>
            )}
          </label>
        )}
      </div>
      <button className="button" type="submit" disabled={busy}>
        {busy ? "Sending…" : kind === "demo" ? "Book a Demo" : "Send a message"}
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

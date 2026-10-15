"use client";
import { useForm, Controller, type DefaultValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderButton } from "@/components/ui/LoaderButton";
import { FormSelectField } from "@/components/modules/common/partials/FormSelectField";
import { demoRequestSchema, type DemoRequestFormValues } from "@/schemas/demoRequest";
import {
  DEMO_FIELDS,
  FEATURE_OPTIONS,
  HEADCOUNT_OPTIONS,
  TEAM_COMPOSITION_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/contents/LeadFormData";
import { submitDemoRequest } from "@/helpers/demo-request/api/submitDemoRequest";
import { useApiToast } from "@/hooks/useApiToast";

// Selects start unselected (undefined) so the schema reports "Please select …".
const DEFAULT_VALUES: DefaultValues<DemoRequestFormValues> = {
  fullName: "",
  workEmail: "",
  phoneNumber: "",
  companyName: "",
  featuresOfInterest: [],
};

export function DemoRequestForm() {
  const { successToast, errorToast } = useApiToast();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DemoRequestFormValues>({
    resolver: zodResolver(demoRequestSchema),
    mode: "onTouched",
    defaultValues: DEFAULT_VALUES,
  });

  async function submit(values: DemoRequestFormValues) {
    try {
      await submitDemoRequest(values);
      successToast({
        title: "Request received",
        description: "Thank you. Our team will be in touch shortly to schedule your demo.",
      });
      reset(DEFAULT_VALUES);
    } catch (error) {
      errorToast(error, "Your request could not be sent");
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="form-grid">
        {DEMO_FIELDS.map(({ label, name, type, placeholder, autoComplete }) => {
          const error = errors[name];
          return (
            <label key={name}>
              {label}
              <span aria-hidden="true"> *</span>
              <Input
                {...register(name)}
                type={type}
                placeholder={placeholder}
                autoComplete={autoComplete}
                maxLength={200}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${name}-error` : undefined}
              />
              {error && (
                <span id={`${name}-error`} className="field-error">
                  {error.message}
                </span>
              )}
            </label>
          );
        })}
        <FormSelectField
          control={control}
          name="teamComposition"
          label="Team Composition"
          options={TEAM_COMPOSITION_OPTIONS}
          error={errors.teamComposition}
          className="form-full"
        />
        <FormSelectField
          control={control}
          name="companyHeadcount"
          label="Company Headcount"
          options={HEADCOUNT_OPTIONS}
          error={errors.companyHeadcount}
        />
        <FormSelectField
          control={control}
          name="startTimeline"
          label="How soon are you looking to start?"
          options={TIMELINE_OPTIONS}
          error={errors.startTimeline}
        />
        <fieldset className="form-full">
          <legend>
            What features are you interested in? (Select all that apply)
          </legend>
          <Controller
            control={control}
            name="featuresOfInterest"
            render={({ field }) => (
              <div className="checkbox-grid">
                {FEATURE_OPTIONS.map(({ label, value }) => (
                  <label key={value}>
                    <Checkbox
                      checked={field.value.includes(value)}
                      onCheckedChange={(isChecked) => {
                        field.onChange(
                          isChecked
                            ? [...field.value, value]
                            : field.value.filter((item) => item !== value),
                        );
                      }}
                    />
                    {label}
                  </label>
                ))}
              </div>
            )}
          />
          {errors.featuresOfInterest && (
            <span className="field-error">
              {errors.featuresOfInterest.message}
            </span>
          )}
        </fieldset>
      </div>
      <LoaderButton type="submit" isLoading={isSubmitting} data-testid="demo-request-submit">
        {isSubmitting ? "Sending…" : "Book a Demo"}
        {!isSubmitting && (
          <span className="arrow" aria-hidden="true">
            →
          </span>
        )}
      </LoaderButton>
    </form>
  );
}

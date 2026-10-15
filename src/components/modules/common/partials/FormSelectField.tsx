"use client";
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FormOption } from "@/contents/LeadFormData";

type FormSelectFieldProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;
  options: FormOption<string>[];
  error?: FieldError;
  className?: string;
  placeholder?: string;
};

export function FormSelectField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  options,
  error,
  className,
  placeholder = "Please select",
}: FormSelectFieldProps<TFieldValues>) {
  const errorId = `${name}-error`;

  return (
    <label className={className}>
      {label} <span aria-hidden="true">*</span>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select
            items={options}
            value={field.value || null}
            onValueChange={(value) => field.onChange(value ?? "")}
          >
            <SelectTrigger
              onBlur={field.onBlur}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      {error && (
        <span id={errorId} className="field-error">
          {error.message}
        </span>
      )}
    </label>
  );
}

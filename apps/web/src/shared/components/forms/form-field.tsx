"use client";

import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";
import { Input } from "@/shared/components/ui/input";
import type { FormFieldConfig } from "@/types";

interface FormFieldProps<T extends FieldValues> {
  config: FormFieldConfig;
  control: Control<T>;
}

export function FormField<T extends FieldValues>({ config, control }: FormFieldProps<T>) {
  const name = config.name as Path<T>;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const error = fieldState.error?.message;

        switch (config.type) {
          case "textarea":
            return (
              <div className={colSpanClass(config.colSpan)}>
                <Label config={config} />
                <textarea
                  {...field}
                  value={String(field.value ?? "")}
                  placeholder={config.placeholder}
                  disabled={config.disabled}
                  className="flex min-h-[80px] w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                />
                <FieldError message={error} description={config.description} />
              </div>
            );

          case "select":
            return (
              <div className={colSpanClass(config.colSpan)}>
                <Label config={config} />
                <select
                  {...field}
                  value={String(field.value ?? "")}
                  disabled={config.disabled}
                  className="flex h-10 w-full rounded-lg border border-border bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                  <option value="">Select…</option>
                  {config.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <FieldError message={error} description={config.description} />
              </div>
            );

          case "checkbox":
            return (
              <div className={cnCol(config.colSpan, "flex items-center gap-2 pt-6")}>
                <input
                  type="checkbox"
                  checked={Boolean(field.value)}
                  onChange={(e) => field.onChange(e.target.checked)}
                  disabled={config.disabled}
                  className="h-4 w-4 rounded border-border"
                />
                <label className="text-sm font-medium">{config.label}</label>
                <FieldError message={error} />
              </div>
            );

          case "number":
          case "currency":
            return (
              <div className={colSpanClass(config.colSpan)}>
                <Label config={config} />
                <Input
                  type="number"
                  step={config.type === "currency" ? "0.01" : "1"}
                  placeholder={config.placeholder}
                  disabled={config.disabled}
                  error={error}
                  {...field}
                  value={field.value === undefined ? "" : String(field.value)}
                  onChange={(e) =>
                    field.onChange(e.target.value === "" ? "" : Number(e.target.value))
                  }
                />
                {config.description && !error ? (
                  <p className="mt-1 text-xs text-muted-foreground">{config.description}</p>
                ) : null}
              </div>
            );

          default:
            return (
              <div className={colSpanClass(config.colSpan)}>
                <Label config={config} />
                <Input
                  type={config.type}
                  placeholder={config.placeholder}
                  disabled={config.disabled}
                  error={error}
                  {...field}
                  value={String(field.value ?? "")}
                />
                {config.description && !error ? (
                  <p className="mt-1 text-xs text-muted-foreground">{config.description}</p>
                ) : null}
              </div>
            );
        }
      }}
    />
  );
}

function Label({ config }: { config: FormFieldConfig }) {
  return (
    <label className="mb-1.5 block text-sm font-medium text-foreground">
      {config.label}
    </label>
  );
}

function FieldError({
  message,
  description,
}: {
  message?: string;
  description?: string;
}) {
  if (message) return <p className="mt-1 text-xs text-destructive">{message}</p>;
  if (description) return <p className="mt-1 text-xs text-muted-foreground">{description}</p>;
  return null;
}

function colSpanClass(colSpan?: 1 | 2): string {
  return colSpan === 2 ? "md:col-span-2" : "";
}

function cnCol(colSpan: 1 | 2 | undefined, extra: string): string {
  return [colSpanClass(colSpan), extra].filter(Boolean).join(" ");
}

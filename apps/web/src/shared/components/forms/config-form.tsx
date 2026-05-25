"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type DefaultValues, type FieldValues } from "react-hook-form";
import { Button } from "@/shared/components/ui/button";
import { FormField } from "./form-field";
import type { FormConfig } from "@/types";

interface ConfigFormProps<T extends FieldValues> {
  config: FormConfig;
  defaultValues?: DefaultValues<T>;
  onSubmit: (values: T) => void | Promise<void>;
  isLoading?: boolean;
  onCancel?: () => void;
}

export function ConfigForm<T extends FieldValues>({
  config,
  defaultValues,
  onSubmit,
  isLoading,
  onCancel,
}: ConfigFormProps<T>) {
  const form = useForm<T>({
    resolver: zodResolver(config.schema),
    defaultValues,
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    await onSubmit(values);
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {config.title ? (
        <div>
          <h3 className="text-lg font-semibold">{config.title}</h3>
          {config.description ? (
            <p className="text-sm text-muted-foreground">{config.description}</p>
          ) : null}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {config.fields.map((field) => (
          <FormField<T> key={field.name} config={field} control={form.control} />
        ))}
      </div>

      <div className="flex justify-end gap-3">
        {onCancel ? (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" isLoading={isLoading ?? form.formState.isSubmitting}>
          {config.submitLabel ?? "Save"}
        </Button>
      </div>
    </form>
  );
}

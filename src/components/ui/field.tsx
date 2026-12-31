import type { ComponentProps, ReactNode } from "react";

const control =
  "w-full rounded-field border border-field bg-white px-4 text-base text-ink aria-invalid:border-red-700 aria-invalid:border-2";

function FieldShell({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

type FieldProps = { id: string; label: string; error?: string };

function describe(id: string, error?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

export function TextField({
  id,
  label,
  error,
  ...props
}: FieldProps & Omit<ComponentProps<"input">, "id">) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <input
        id={id}
        className={`${control} h-12`}
        {...describe(id, error)}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  ...props
}: FieldProps & Omit<ComponentProps<"select">, "id">) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <select
        id={id}
        className={`${control} h-12`}
        {...describe(id, error)}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  ...props
}: FieldProps & Omit<ComponentProps<"textarea">, "id">) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea
        id={id}
        rows={4}
        className={`${control} py-3`}
        {...describe(id, error)}
        {...props}
      />
    </FieldShell>
  );
}

import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const fieldBase =
  "w-full min-h-12 bg-transparent border-b border-ink/25 focus:border-ink px-1 py-3 font-body text-base text-ink placeholder:text-ink-soft/60 outline-none transition-colors";

export function FieldShell({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-xs uppercase tracking-[0.1em] text-ink-soft">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({
  label,
  id,
  error,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; id: string; error?: string }) {
  return (
    <FieldShell label={label} htmlFor={id} error={error}>
      <input
        id={id}
        className={fieldBase}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
    </FieldShell>
  );
}

export function Textarea({
  label,
  id,
  error,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; id: string; error?: string }) {
  return (
    <FieldShell label={label} htmlFor={id} error={error}>
      <textarea id={id} rows={3} className={`${fieldBase} resize-none`} {...props} />
    </FieldShell>
  );
}

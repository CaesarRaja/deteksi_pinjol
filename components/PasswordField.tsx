"use client";

import { useState, type ChangeEvent } from "react";
import { Field, inputClass } from "@/components/ui";

export function PasswordField({
  label,
  hint,
  value,
  onChange,
  autoComplete,
  placeholder,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
  placeholder?: string;
}) {
  const [tampil, setTampil] = useState(false);

  return (
    <Field label={label} hint={hint} icon="lock">
      <input
        className={`${inputClass} pl-11 pr-11`}
        type={tampil ? "text" : "password"}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => setTampil((sebelumnya) => !sebelumnya)}
        aria-label={tampil ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        aria-pressed={tampil}
        title={tampil ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        className="absolute right-3 flex h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary focus:outline-none focus:ring-1 focus:ring-secondary"
      >
        <span className="material-symbols-outlined text-[20px]">
          {tampil ? "visibility_off" : "visibility"}
        </span>
      </button>
    </Field>
  );
}

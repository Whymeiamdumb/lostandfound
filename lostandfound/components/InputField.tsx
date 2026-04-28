import React from 'react';

type InputFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export const InputField = ({ label, id, className = '', ...props }: InputFieldProps) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="font-mono text-sm tracking-wider text-[var(--color-on-surface-variant)] uppercase">
        {label}
      </label>
      <input
        id={id}
        className="w-full px-4 py-3 bg-[var(--color-secondary-fixed)] text-[var(--color-on-secondary-fixed)] font-sans text-lg transition-all duration-300 outline-none focus:bg-[var(--color-primary-fixed)] focus:shadow-[0_2px_10px_rgba(0,0,0,0.2)] rounded-sm placeholder:text-[color-mix(in_srgb,var(--color-on-secondary-fixed)_50%,transparent)]"
        {...props}
      />
    </div>
  );
};

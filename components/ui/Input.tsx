import { forwardRef } from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

const base =
  "w-full rounded-xl border bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-50";
const normal =
  "border-neutral-200 focus:border-brand-400 focus:ring-brand-400/30";
const error = "border-red-400 focus:border-red-400 focus:ring-red-400/30";

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { hasError = false, className = "", ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={`${base} ${hasError ? error : normal} ${className}`}
      {...props}
    />
  );
});

export default Input;

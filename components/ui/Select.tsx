import { forwardRef } from "react";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  hasError?: boolean;
};

const base =
  "w-full appearance-none rounded-xl border bg-white bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat px-4 py-3 pr-10 text-neutral-900 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-50";
const normal =
  "border-neutral-200 focus:border-brand-400 focus:ring-brand-400/30";
const error = "border-red-400 focus:border-red-400 focus:ring-red-400/30";

// Стрелочка-иконка через inline SVG (data-URI), чтобы не тянуть зависимости
const chevron =
  "bg-[url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23737373' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")]";

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { hasError = false, className = "", children, ...props },
  ref,
) {
  return (
    <select
      ref={ref}
      className={`${base} ${chevron} ${hasError ? error : normal} ${className}`}
      {...props}
    >
      {children}
    </select>
  );
});

export default Select;

import { forwardRef } from "react";

const Select = forwardRef(({ label, error, children, className = "", ...props }, ref) => {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-ledger-600">
          {label}
        </span>
      )}
      <select
        ref={ref}
        className={`w-full rounded-sm border border-ledger-200 bg-white px-3 py-2.5 text-sm text-ink focus:border-ledger-500 focus:outline-none focus:ring-1 focus:ring-ledger-500 ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
});

Select.displayName = "Select";
export default Select;

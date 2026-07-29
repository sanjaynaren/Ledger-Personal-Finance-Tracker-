const variants = {
  primary: "bg-ledger-800 text-paper hover:bg-ledger-700 focus-visible:outline-ledger-800",
  brass: "bg-brass-500 text-ledger-950 hover:bg-brass-400 focus-visible:outline-brass-500",
  ghost: "bg-transparent text-ledger-800 hover:bg-ledger-100 focus-visible:outline-ledger-400",
  danger: "bg-transparent text-red-700 hover:bg-red-50 focus-visible:outline-red-400",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

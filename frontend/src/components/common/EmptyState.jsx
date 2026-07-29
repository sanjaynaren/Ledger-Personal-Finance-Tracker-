export default function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-ledger-300 py-16 text-center">
      <p className="font-display text-lg text-ledger-800">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-ledger-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

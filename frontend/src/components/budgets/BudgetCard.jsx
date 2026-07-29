import { Trash2 } from "lucide-react";

const formatCurrency = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);

export default function BudgetCard({ budget, onDelete }) {
  const pct = budget.limit > 0 ? Math.min((budget.spent / budget.limit) * 100, 100) : 0;
  const over = budget.spent > budget.limit;

  return (
    <div className="rounded-sm border border-ledger-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
          style={{ backgroundColor: `${budget.category?.color}1a`, color: budget.category?.color }}
        >
          {budget.category?.name}
        </span>
        <button
          onClick={() => onDelete(budget)}
          className="rounded-sm p-1 text-ledger-400 hover:bg-red-50 hover:text-red-700"
          aria-label="Delete budget"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="mb-1.5 flex items-baseline justify-between font-mono text-sm tabular">
        <span className={over ? "text-red-700" : "text-ink"}>{formatCurrency(budget.spent)}</span>
        <span className="text-ledger-400">of {formatCurrency(budget.limit)}</span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ledger-100">
        <div
          className={`h-full rounded-full ${over ? "bg-red-600" : "bg-ledger-600"}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {over && <p className="mt-1.5 text-xs text-red-600">Over budget by {formatCurrency(budget.spent - budget.limit)}</p>}
    </div>
  );
}

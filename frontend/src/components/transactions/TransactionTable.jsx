import { Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";

const formatCurrency = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);

export default function TransactionTable({ transactions, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-sm border border-ledger-200 bg-white">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ledger-200 bg-ledger-50 text-left text-xs uppercase tracking-wider text-ledger-500">
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Description</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 text-right font-medium">Amount</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t._id} className="border-b border-ledger-100 last:border-0 hover:bg-ledger-50/60">
              <td className="whitespace-nowrap px-4 py-3 text-ledger-600 tabular">
                {format(new Date(t.date), "MMM d, yyyy")}
              </td>
              <td className="px-4 py-3 text-ink">{t.description || <span className="text-ledger-400">—</span>}</td>
              <td className="px-4 py-3">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{ backgroundColor: `${t.category?.color}1a`, color: t.category?.color }}
                >
                  {t.category?.name}
                </span>
              </td>
              <td
                className={`whitespace-nowrap px-4 py-3 text-right font-mono tabular ${
                  t.type === "income" ? "text-ledger-600" : "text-red-700"
                }`}
              >
                {t.type === "income" ? "+" : "−"}
                {formatCurrency(t.amount)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right">
                <button
                  onClick={() => onEdit(t)}
                  className="mr-1 rounded-sm p-1.5 text-ledger-500 hover:bg-ledger-100 hover:text-ledger-800"
                  aria-label="Edit"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => onDelete(t)}
                  className="rounded-sm p-1.5 text-ledger-500 hover:bg-red-50 hover:text-red-700"
                  aria-label="Delete"
                >
                  <Trash2 size={15} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

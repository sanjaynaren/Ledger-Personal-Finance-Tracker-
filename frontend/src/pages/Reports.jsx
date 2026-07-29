import { useEffect, useState, useCallback } from "react";
import { Download } from "lucide-react";
import Button from "../components/common/Button";
import Select from "../components/common/Select";
import EmptyState from "../components/common/EmptyState";
import TransactionTable from "../components/transactions/TransactionTable";
import { useCategoryStore } from "../store/categoryStore";
import { getTransactions } from "../api/transactions";

function toCsv(transactions) {
  const header = ["Date", "Type", "Category", "Description", "Amount"];
  const rows = transactions.map((t) => [
    new Date(t.date).toISOString().slice(0, 10),
    t.type,
    t.category?.name || "",
    (t.description || "").replace(/,/g, ";"),
    t.amount,
  ]);
  return [header, ...rows].map((r) => r.join(",")).join("\n");
}

export default function Reports() {
  const { categories, fetchCategories } = useCategoryStore();
  const [transactions, setTransactions] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 100 };
      if (categoryFilter) params.category = categoryFilter;
      if (typeFilter) params.type = typeFilter;
      const data = await getTransactions(params);
      setTransactions(data.transactions);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load report data.");
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, typeFilter]);

  useEffect(() => {
    if (!categories.length) fetchCategories();
  }, [categories.length, fetchCategories]);

  useEffect(() => {
    load();
  }, [load]);

  const handleExport = () => {
    const csv = toCsv(transactions);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl text-ledger-900">Reports</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-40">
            <option value="">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>
          <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-48">
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </Select>
          <Button variant="brass" onClick={handleExport} disabled={!transactions.length}>
            <Download size={16} /> Export CSV
          </Button>
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-sm text-ledger-500">Loading…</p>
      ) : transactions.length === 0 ? (
        <EmptyState title="No matching transactions" description="Try adjusting the filters above." />
      ) : (
        <TransactionTable transactions={transactions} onEdit={() => {}} onDelete={() => {}} />
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { getSummary } from "../api/transactions";
import CategoryPieChart from "../components/charts/CategoryPieChart";
import TrendLineChart from "../components/charts/TrendLineChart";

const formatCurrency = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n || 0);

function StatCard({ label, value, icon: Icon, accent }) {
  return (
    <div className="rounded-sm border border-ledger-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-ledger-500">{label}</span>
        <Icon size={16} className={accent} />
      </div>
      <p className="font-mono text-2xl tabular text-ink">{formatCurrency(value)}</p>
    </div>
  );
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getSummary();
        setSummary(data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className="text-sm text-ledger-500">Loading your overview…</p>;
  if (error) return <p className="text-sm text-red-600">{error}</p>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Income this month" value={summary.income} icon={TrendingUp} accent="text-ledger-600" />
        <StatCard label="Expenses this month" value={summary.expense} icon={TrendingDown} accent="text-red-600" />
        <StatCard label="Net balance" value={summary.balance} icon={Wallet} accent="text-brass-600" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-sm border border-ledger-200 bg-white p-5">
          <h2 className="mb-3 font-display text-lg text-ledger-900">Spending by category</h2>
          <CategoryPieChart data={summary.byCategory} />
        </div>
        <div className="rounded-sm border border-ledger-200 bg-white p-5">
          <h2 className="mb-3 font-display text-lg text-ledger-900">Income vs. expenses — last 6 months</h2>
          <TrendLineChart trend={summary.trend} />
        </div>
      </div>
    </div>
  );
}

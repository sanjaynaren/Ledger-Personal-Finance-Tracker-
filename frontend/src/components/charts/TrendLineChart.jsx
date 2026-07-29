import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const formatCurrency = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// Transforms the raw aggregation ({_id:{year,month,type}, total}) into per-month rows
function buildChartData(trend) {
  const map = {};
  (trend || []).forEach(({ _id, total }) => {
    const key = `${_id.year}-${_id.month}`;
    if (!map[key]) map[key] = { key, label: `${MONTHS[_id.month - 1]} '${String(_id.year).slice(2)}`, income: 0, expense: 0 };
    map[key][_id.type] = total;
  });
  return Object.values(map).sort((a, b) => a.key.localeCompare(b.key));
}

export default function TrendLineChart({ trend }) {
  const data = buildChartData(trend);

  if (!data.length) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-ledger-400">
        Not enough history yet to show a trend.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e4e9e3" />
        <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#4f6b4a" }} axisLine={{ stroke: "#c8d3c5" }} />
        <YAxis tick={{ fontSize: 12, fill: "#4f6b4a" }} axisLine={{ stroke: "#c8d3c5" }} tickFormatter={formatCurrency} />
        <Tooltip formatter={(value) => formatCurrency(value)} />
        <Line type="monotone" dataKey="income" stroke="#4f6b4a" strokeWidth={2} dot={false} name="Income" />
        <Line type="monotone" dataKey="expense" stroke="#c19a4e" strokeWidth={2} dot={false} name="Expense" />
      </LineChart>
    </ResponsiveContainer>
  );
}

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const formatCurrency = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);

export default function CategoryPieChart({ data }) {
  if (!data?.length) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-ledger-400">
        No expenses recorded yet this month.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} dataKey="total" nameKey="category" innerRadius={60} outerRadius={100} paddingAngle={2}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color || "#4f6b4a"} stroke="#faf8f3" strokeWidth={2} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => formatCurrency(value)} />
        <Legend
          layout="vertical"
          verticalAlign="middle"
          align="right"
          wrapperStyle={{ fontSize: 12, lineHeight: "22px" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

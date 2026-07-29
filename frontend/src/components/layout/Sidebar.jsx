import { NavLink } from "react-router-dom";
import { LayoutGrid, Receipt, PiggyBank, FileBarChart, BookOpen } from "lucide-react";

const links = [
  { to: "/", label: "Overview", icon: LayoutGrid, end: true },
  { to: "/transactions", label: "Transactions", icon: Receipt },
  { to: "/budgets", label: "Budgets", icon: PiggyBank },
  { to: "/reports", label: "Reports", icon: FileBarChart },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-ledger-200 bg-ledger-950 md:flex md:flex-col">
      <div className="flex items-center gap-2 px-6 py-6">
        <BookOpen size={20} className="text-brass-400" />
        <span className="font-display text-lg text-paper">Ledger</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-ledger-800 text-paper"
                  : "text-ledger-300 hover:bg-ledger-900 hover:text-paper"
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-ledger-800 px-6 py-4">
        <p className="text-[11px] uppercase tracking-widest text-ledger-500">Every entry, accounted for</p>
      </div>
    </aside>
  );
}

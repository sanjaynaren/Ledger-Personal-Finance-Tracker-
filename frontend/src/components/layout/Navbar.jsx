import { LogOut, User } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between border-b border-ledger-200 bg-paper px-6 py-4 md:px-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-ledger-500">
          {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <h1 className="font-display text-2xl text-ledger-900">Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-sm border border-ledger-200 bg-white px-3 py-1.5 text-sm text-ledger-700 sm:flex">
          <User size={15} />
          {user?.email}
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm text-ledger-600 hover:bg-ledger-100 hover:text-ledger-900"
        >
          <LogOut size={15} />
          Sign out
        </button>
      </div>
    </header>
  );
}

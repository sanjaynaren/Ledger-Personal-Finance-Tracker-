import { useEffect, useState, useCallback } from "react";
import { Plus } from "lucide-react";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import EmptyState from "../components/common/EmptyState";
import BudgetCard from "../components/budgets/BudgetCard";
import BudgetForm from "../components/budgets/BudgetForm";
import { useCategoryStore } from "../store/categoryStore";
import { getBudgets, setBudget, deleteBudget } from "../api/budgets";

const now = new Date();

export default function Budgets() {
  const { categories, fetchCategories } = useCategoryStore();
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getBudgets({ month, year });
      setBudgets(data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load budgets.");
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    if (!categories.length) fetchCategories();
  }, [categories.length, fetchCategories]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      await setBudget({ ...data, month, year });
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the budget.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (budget) => {
    if (!confirm(`Remove the budget for "${budget.category?.name}"?`)) return;
    try {
      await deleteBudget(budget._id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the budget.");
    }
  };

  const monthLabel = now.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-ledger-900">Budgets</h2>
          <p className="text-sm text-ledger-500">{monthLabel}</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} /> Set a budget
        </Button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-sm text-ledger-500">Loading budgets…</p>
      ) : budgets.length === 0 ? (
        <EmptyState
          title="No budgets set for this month"
          description="Set a spending limit per category to track how you're pacing."
          action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Set a budget</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {budgets.map((b) => (
            <BudgetCard key={b._id} budget={b} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Set a monthly budget">
        <BudgetForm
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          submitting={submitting}
        />
      </Modal>
    </div>
  );
}

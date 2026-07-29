import { useEffect, useState, useCallback } from "react";
import { Plus } from "lucide-react";
import Button from "../components/common/Button";
import Select from "../components/common/Select";
import Modal from "../components/common/Modal";
import EmptyState from "../components/common/EmptyState";
import TransactionTable from "../components/transactions/TransactionTable";
import TransactionForm from "../components/transactions/TransactionForm";
import { useCategoryStore } from "../store/categoryStore";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../api/transactions";

export default function Transactions() {
  const { categories, fetchCategories } = useCategoryStore();
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [typeFilter, setTypeFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page };
      if (typeFilter) params.type = typeFilter;
      const data = await getTransactions(params);
      setTransactions(data.transactions);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load transactions.");
    } finally {
      setLoading(false);
    }
  }, [page, typeFilter]);

  useEffect(() => {
    if (!categories.length) fetchCategories();
  }, [categories.length, fetchCategories]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (t) => {
    setEditing({
      ...t,
      category: t.category?._id,
      date: t.date.slice(0, 10),
    });
    setModalOpen(true);
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editing) {
        await updateTransaction(editing._id, data);
      } else {
        await createTransaction(data);
      }
      setModalOpen(false);
      loadTransactions();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the transaction.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (t) => {
    if (!confirm(`Delete "${t.description || t.category?.name}"? This can't be undone.`)) return;
    try {
      await deleteTransaction(t._id);
      loadTransactions();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the transaction.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl text-ledger-900">Transactions</h2>
        <div className="flex items-center gap-3">
          <Select value={typeFilter} onChange={(e) => { setPage(1); setTypeFilter(e.target.value); }} className="w-40">
            <option value="">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>
          <Button onClick={openCreate}>
            <Plus size={16} /> Add transaction
          </Button>
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-sm text-ledger-500">Loading transactions…</p>
      ) : transactions.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Add your first income or expense to start building your ledger."
          action={<Button onClick={openCreate}><Plus size={16} /> Add transaction</Button>}
        />
      ) : (
        <>
          <TransactionTable transactions={transactions} onEdit={openEdit} onDelete={handleDelete} />
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2 text-sm">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-sm px-3 py-1.5 text-ledger-600 hover:bg-ledger-100 disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-ledger-500">Page {page} of {totalPages}</span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-sm px-3 py-1.5 text-ledger-600 hover:bg-ledger-100 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit transaction" : "Add transaction"}>
        <TransactionForm
          categories={categories}
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          submitting={submitting}
        />
      </Modal>
    </div>
  );
}

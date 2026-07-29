import { useForm } from "react-hook-form";
import { useEffect } from "react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

export default function TransactionForm({ categories, initial, onSubmit, onCancel, submitting }) {
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
    defaultValues: initial || {
      type: "expense",
      amount: "",
      category: "",
      description: "",
      date: new Date().toISOString().slice(0, 10),
      isRecurring: false,
      recurrenceInterval: "monthly",
    },
  });

  const type = watch("type");
  const isRecurring = watch("isRecurring");

  useEffect(() => {
    if (initial) reset(initial);
  }, [initial, reset]);

  const filteredCategories = categories.filter((c) => c.type === type);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Select label="Type" {...register("type")}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </Select>
        <Input
          label="Amount"
          type="number"
          step="0.01"
          min="0.01"
          placeholder="0.00"
          error={errors.amount?.message}
          {...register("amount", { required: "Amount is required", min: { value: 0.01, message: "Must be greater than 0" } })}
        />
      </div>

      <Select label="Category" error={errors.category?.message} {...register("category", { required: "Category is required" })}>
        <option value="">Select a category</option>
        {filteredCategories.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </Select>

      <Input label="Description" placeholder="e.g. Weekly groceries" {...register("description")} />

      <Input
        label="Date"
        type="date"
        error={errors.date?.message}
        {...register("date", { required: "Date is required" })}
      />

      <label className="flex items-center gap-2 text-sm text-ledger-700">
        <input type="checkbox" className="rounded-sm border-ledger-300" {...register("isRecurring")} />
        This is a recurring transaction
      </label>

      {isRecurring && (
        <Select label="Repeats" {...register("recurrenceInterval")}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </Select>
      )}

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Saving…" : initial ? "Save changes" : "Add transaction"}
        </Button>
      </div>
    </form>
  );
}

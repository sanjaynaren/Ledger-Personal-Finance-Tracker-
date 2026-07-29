import { useForm } from "react-hook-form";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

export default function BudgetForm({ categories, onSubmit, onCancel, submitting }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { category: "", limit: "" },
  });

  const expenseCategories = categories.filter((c) => c.type === "expense");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select label="Category" error={errors.category?.message} {...register("category", { required: "Category is required" })}>
        <option value="">Select a category</option>
        {expenseCategories.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </Select>

      <Input
        label="Monthly limit"
        type="number"
        step="0.01"
        min="0"
        placeholder="0.00"
        error={errors.limit?.message}
        {...register("limit", { required: "Limit is required", min: { value: 0, message: "Must be 0 or more" } })}
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Saving…" : "Set budget"}
        </Button>
      </div>
    </form>
  );
}

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { signup } from "../api/auth";
import { useAuthStore } from "../store/authStore";

export default function Signup() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setServerError("");
    setLoading(true);
    try {
      const res = await signup(data);
      setUser(res, res.token);
      navigate("/");
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ledger-950 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-2">
          <BookOpen className="text-brass-400" size={28} />
          <h1 className="font-display text-2xl text-paper">Ledger</h1>
          <p className="text-sm text-ledger-400">Open a new set of books</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-sm bg-paper p-7">
          <Input
            label="Name"
            placeholder="Jordan Rivera"
            error={errors.name?.message}
            {...register("name", { required: "Name is required" })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email", { required: "Email is required" })}
          />
          <Input
            label="Password"
            type="password"
            placeholder="At least 6 characters"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Must be at least 6 characters" },
            })}
          />

          {serverError && <p className="text-sm text-red-600">{serverError}</p>}

          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </Button>

          <p className="pt-2 text-center text-sm text-ledger-600">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-ledger-900 underline underline-offset-2">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

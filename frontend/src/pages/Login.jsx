import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { login } from "../api/auth";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setServerError("");
    setLoading(true);
    try {
      const res = await login(data);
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
          <p className="text-sm text-ledger-400">Sign in to your accounts</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-sm bg-paper p-7">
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
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password", { required: "Password is required" })}
          />

          {serverError && <p className="text-sm text-red-600">{serverError}</p>}

          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>

          <p className="pt-2 text-center text-sm text-ledger-600">
            Don't have an account?{" "}
            <Link to="/signup" className="font-medium text-ledger-900 underline underline-offset-2">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

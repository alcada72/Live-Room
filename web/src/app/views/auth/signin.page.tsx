import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import tr from "@/shared/traductor";

export default function SignInPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    setLoading(true);

    try {
      // await authService.login({ email, password, rememberMe });
      console.log({ email, password, rememberMe });
    } catch {
      setError(tr("loginError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-full w-full items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-sm">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold opacity-85 tracking-tight text-foreground">
            {tr("login")}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {tr("loginDescription")}
          </p>
        </header>

        {/* Form */}
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <Input
            label={tr("email")}
            type="email"
            name="email"
            placeholder="email@exemplo.com"
            autoComplete="email"
            required
            disabled={loading}
          />

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                {tr("password")}
              </label>

              <button
                type="button"
                disabled={loading}
                onClick={() => navigate("/forgot-password")}
                className="text-xs font-medium text-primary hover:underline disabled:opacity-50"
              >
                {tr("forgotPassword")}
              </button>
            </div>

            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                autoComplete="current-password"
                required
                disabled={loading}
                className="pr-11"
              />

              <button
                type="button"
                disabled={loading}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? tr("hidePassword") : tr("showPassword")
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              name="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={loading}
              className="size-4 rounded border-input accent-primary"
            />

            <span className="text-sm text-muted-foreground">
              {tr("rememberMe")}
            </span>
          </label>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </div>
          )}

          {/* Submit */}
          <Button
            label={loading ? tr("loading") : tr("login")}
            type="submit"
            loading={loading}
            disabled={loading}
            className="mt-2 h-11 w-full"
            icon={loading ? undefined : ArrowRight}
          />
        </form>
      </div>
    </main>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff, Info, ArrowRight } from "lucide-react";

type FormErrors = {
  email?: string;
  password?: string;
};

/**
 * Frontend-only login demonstration.
 * No authentication is performed, no credentials are sent anywhere,
 * and nothing is stored.
 */
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [demoMessage, setDemoMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!password) {
      nextErrors.password = "Please enter your password.";
    } else if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters (demo validation).";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setDemoMessage(null);
      return;
    }
    try{ const res=await fetch("https://xavertise-erp-api.onrender.com/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email.trim(),password})}); const data=await res.json(); if(!res.ok) throw new Error(data.message||"Login failed"); localStorage.setItem("erp_token",data.accessToken); localStorage.setItem("erp_user",JSON.stringify(data)); window.location.href="/dashboard/profile"; }catch(e){ setDemoMessage(e instanceof Error?e.message:"Login failed"); }
  }

  const inputClasses = (invalid: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-slate-950 shadow-sm transition outline-none placeholder:text-slate-400 focus:ring-4 ${
      invalid
        ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
        : "border-slate-300 focus:border-cyan-500 focus:ring-cyan-100"
    }`;

  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">
        Welcome back
      </h2>
      <p className="mt-2 text-slate-600">
        Sign in to your XAVERTISE ERP workspace.{" "}
        <span className="font-medium text-cyan-800"></span>
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClasses(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-sm text-rose-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={`${inputClasses(Boolean(errors.password))} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-500 transition hover:text-slate-900"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Eye className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" role="alert" className="mt-1.5 text-sm text-rose-600">
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <label htmlFor="remember" className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
            <input
              id="remember"
              name="remember"
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 rounded"
            />
            Remember me
          </label>
          <a
            href="#forgot-password"
            onClick={(event) => {
              event.preventDefault();
              setDemoMessage(
                "Password recovery is not implemented in this frontend demo. No email was sent.",
              );
            }}
            className="text-sm font-semibold text-cyan-700 transition hover:text-cyan-900"
          >
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-200 focus:outline-none"
        >
          Sign in
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        {demoMessage && (
          <p
            role="status"
            className="flex gap-3 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm leading-relaxed text-cyan-950"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" aria-hidden="true" />
            {demoMessage}
          </p>
        )}
      </form>

      <p className="mt-8 text-center text-sm text-slate-600">
        Exploring the frontend?{" "}
        <Link
          href="/auth/register"
          className="font-semibold text-cyan-700 transition hover:text-cyan-900"
        >
          Create company account
        </Link>{" "}
        or{" "}
        <Link href="/" className="font-semibold text-cyan-700 transition hover:text-cyan-900">
          return home
        </Link>
        .
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const inputClass = "w-full rounded-lg border border-border bg-background px-4 py-3";

export default function AccountForm({ signup = false }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const title = signup ? "Create an account" : "Sign in";

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const credentials = { email: form.get("email").trim(), password: form.get("password") };
    setPending(true);
    setError("");
    try {
      const result = signup
        ? await authClient.signUp.email({ ...credentials, name: form.get("name").trim() })
        : await authClient.signIn.email({ ...credentials, rememberMe: form.has("remember") });
      if (result.error) throw new Error(result.error.message || "Check your details and try again.");
      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
      setError(error.message || "Could not reach the server.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-lg px-6 py-12 sm:py-20">
      <Link href="/" className="font-serif text-2xl font-bold">ContribuX</Link>
      <h1 className="mt-12 font-serif text-5xl">{title}</h1>
      <p className="my-5 text-muted-foreground">
        {signup ? "Start with five credits to book your first skill exchange." : "See your bookings, listings, and wallet."}
      </p>
      <form onSubmit={submit} className="space-y-5 rounded-2xl border border-border bg-card p-6">
        {signup && <label className="block space-y-2"><span>Name</span><input className={inputClass} name="name" autoComplete="name" required maxLength={255} /></label>}
        <label className="block space-y-2"><span>Email</span><input className={inputClass} name="email" type="email" autoComplete="email" required /></label>
        <label className="block space-y-2"><span>Password</span><input className={inputClass} name="password" type={showPassword ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} minLength={signup ? 8 : undefined} required /></label>
        <div className="flex flex-wrap justify-between gap-3 text-sm">
          <label><input type="checkbox" checked={showPassword} onChange={event => setShowPassword(event.target.checked)} /> Show password</label>
          {!signup && <label><input type="checkbox" name="remember" defaultChecked /> Keep me signed in</label>}
        </div>
        {error && <p role="alert" className="text-destructive">{error}</p>}
        <button className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-60" disabled={pending}>
          {pending ? "Please wait..." : title}
        </button>
      </form>
      <p className="mt-6 text-sm">
        {signup ? "Already have an account? " : "New to ContribuX? "}
        <Link className="underline" href={signup ? "/auth/login" : "/auth/signup"}>{signup ? "Sign in" : "Create an account"}</Link>
      </p>
    </main>
  );
}

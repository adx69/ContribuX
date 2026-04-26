"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { topUpAmounts } from "@/features/wallet/top-up-options";

export default function TopUpPage() {
  const router = useRouter();
  const [amount, setAmount] = useState(10);
  const [pending, setPending] = useState(false);

  async function topUp(event) {
    event.preventDefault();
    setPending(true);
    try {
      const response = await fetch("/api/wallet/top-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      if (response.status === 401) {
        router.replace("/auth/login");
        return;
      }
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not add credits");
      toast.success(`Added ${amount} credits to your wallet.`);
      router.push("/wallet");
    } catch (error) {
      toast.error(error.message);
      setPending(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-xl px-6 py-16">
        <Link href="/wallet" className="text-sm underline">Back to wallet</Link>
        <h1 className="mt-8 font-serif text-5xl">Add demo credits</h1>
        <p className="my-5 text-muted-foreground">Use these free credits to try a booking. No payment details are needed.</p>
        <form onSubmit={topUp} className="space-y-6 rounded-2xl border border-border bg-card p-6">
          <fieldset className="space-y-3">
            <legend className="mb-2 font-semibold">Choose an amount</legend>
            {topUpAmounts.map(value => (
              <label key={value} className="flex items-center gap-3 rounded-lg border border-border p-3">
                <input type="radio" name="amount" checked={amount === value} onChange={() => setAmount(value)} />
                {value} credits
              </label>
            ))}
          </fieldset>
          <button disabled={pending} className="w-full rounded-lg bg-primary py-3 text-primary-foreground">
            {pending ? "Adding credits..." : `Add ${amount} credits`}
          </button>
        </form>
      </main>
    </>
  );
}

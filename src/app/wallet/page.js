"use client";

import SiteFooter from "@/components/SiteFooter";
import { motion } from "framer-motion";
import { PlusCircle, Wallet2, TrendingUp, ShoppingCart, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function WalletPage() {
  const [walletData, setWalletData] = useState(null);
  const [loading,    setLoading]    = useState(true);

  const router = useRouter();

  useEffect(() => {
    async function fetchWallet() {
      try {
        const res = await fetch("/api/wallet");
        if (res.status === 401) {
          toast.error("Session expired, logging out");
          router.push("/");
          return;
        }
        if (!res.ok) throw new Error();
        setWalletData(await res.json());
      } catch {
        toast.error("Could not load wallet data");
      } finally {
        setLoading(false);
      }
    }
    fetchWallet();
  }, [router]);

  if (!walletData && !loading) return null;

  const { balance = 0, transactions = [] } = walletData || {};

  const totalEarned = transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const totalSpent  = transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);

  return (
    <div className="bg-background min-h-screen text-foreground font-sans">
      <div className="fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-[0.03] bg-primary" />
      <Navbar />

      <main className="max-w-[960px] mx-auto px-6 py-12 lg:py-20">
        <section className="mb-16 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-2"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase block">Available Balance</span>
              {loading ? (
                <div className="animate-pulse h-20 w-48 bg-secondary rounded-xl" />
              ) : (
                <h1 className="font-serif text-7xl md:text-8xl font-bold text-foreground tracking-tighter">
                  {balance.toFixed(1)}<span className="text-primary italic">.</span>
                </h1>
              )}
              <p className="font-mono text-sm text-muted-foreground tracking-widest uppercase">TOTAL CREDITS</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-4"
            >
              <Link href="/wallet/top-up" className="bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-semibold shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-95 flex items-center gap-2">
                <PlusCircle className="h-5 w-5" /> Add demo credits
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card p-8 rounded-2xl relative overflow-hidden group hover:bg-secondary/40 transition-colors duration-300 border border-border/50 shadow-sm hover:shadow-md"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="text-primary h-6 w-6" />
              </div>
              <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-2">Total Earned</p>
              {loading ? (
                <div className="animate-pulse h-10 w-32 bg-secondary rounded-lg" />
              ) : (
                <h3 className="font-serif text-4xl font-bold text-foreground mb-1">{totalEarned.toFixed(2)}</h3>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card p-8 rounded-2xl relative overflow-hidden group hover:bg-secondary/40 transition-colors duration-300 border border-border/50 shadow-sm hover:shadow-md"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6">
                <ShoppingCart className="text-secondary-foreground h-6 w-6" />
              </div>
              <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-2">Total Spent</p>
              {loading ? (
                <div className="animate-pulse h-10 w-32 bg-secondary rounded-lg" />
              ) : (
                <h3 className="font-serif text-4xl font-bold text-foreground mb-1">{totalSpent.toFixed(2)}</h3>
              )}
            </div>
          </motion.div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl font-bold text-foreground italic">Transaction Ledger</h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border"
          >
            {loading ? (
              <div className="animate-pulse p-8 space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="h-12 bg-secondary rounded-lg" />)}
              </div>
            ) : transactions.length === 0 ? (
              <div className="p-12 text-center text-muted-foreground font-serif italic">
                No transactions yet. Book a session or create a listing to get started.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-secondary/50">
                      <th className="px-8 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Date</th>
                      <th className="px-8 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Description</th>
                      <th className="px-8 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Status</th>
                      <th className="px-8 py-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground text-right">Credits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-secondary/30 transition-colors group">
                        <td className="px-8 py-6 font-mono text-sm text-muted-foreground">
                          {new Date(tx.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </td>
                        <td className="px-8 py-6">
                          <p className="font-semibold text-foreground">{tx.description}</p>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-tighter uppercase font-bold ${
                            tx.status === "completed"
                              ? "bg-primary/10 text-primary"
                              : "bg-secondary text-muted-foreground border border-border"
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                        <td className={`px-8 py-6 text-right font-mono font-bold ${tx.amount > 0 ? "text-primary" : "text-destructive"}`}>
                          {tx.amount > 0 ? "+" : ""}{tx.amount.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

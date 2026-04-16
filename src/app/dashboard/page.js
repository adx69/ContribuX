"use client";

import { motion } from "framer-motion";
import { Calendar, Download, Clock } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const fetchDashboard = useCallback(async () => {
    try {
      const res = await fetch("/api/dashboard");
      if (res.status === 401) {
        toast.error("Session expired, logging out");
        router.push("/");
        return;
      }
      if (!res.ok) throw new Error("Failed to load");
      const json = await res.json();
      setData(json);
    } catch {
      toast.error("Could not load dashboard data");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { fetchDashboard(); }, [fetchDashboard]);

  const handleBookingAction = async (bookingId, action) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Action failed");
      }
      toast.success(action === "accept" ? "Booking accepted!" : "Booking rejected");
      fetchDashboard();
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (loading) return (
    <main className="max-w-[960px] mx-auto px-6 py-12 space-y-12">
      <div className="animate-pulse space-y-4">
        <div className="h-12 w-64 bg-secondary rounded-xl" />
        <div className="h-6 w-48 bg-secondary/60 rounded-lg" />
        <div className="h-40 bg-secondary rounded-2xl" />
      </div>
    </main>
  );

  if (!data) return null;

  const { user, balance, activeListings, pendingBookings, recentTransactions } = data;

  return (
    <main className="max-w-[960px] mx-auto px-6 py-12 space-y-12 relative z-10">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <h1 className="text-5xl font-serif font-bold text-foreground leading-tight">
          Welcome back, <span className="italic font-normal">{user?.name?.split(" ")[0] || "Scholar"} 👋</span>
        </h1>
        <p className="text-muted-foreground font-serif text-xl italic">Ready to exchange your knowledge for time?</p>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-8 bg-card rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group border-l-4 border-primary border border-border/50"
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground">CURRENT BALANCE</span>
              <div className="flex items-baseline space-x-2 mt-2">
                <span className="text-7xl font-serif font-bold text-foreground">{(balance ?? 0).toFixed(1)}</span>
                <span className="text-2xl font-serif italic text-primary">Credits</span>
              </div>
            </div>
            <div className="flex space-x-4 mt-8">
              <Link href="/wallet" className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-95">
                View Wallet
              </Link>
              <Link href="/explore" className="bg-transparent border border-border text-foreground px-8 py-3 rounded-2xl font-medium hover:bg-secondary/50 transition-all active:scale-95">
                Earn Credits
              </Link>
            </div>
          </div>
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-4 bg-secondary/50 rounded-2xl p-6 flex flex-col justify-center space-y-4 border border-border/50"
        >
          <div className="space-y-1">
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground block">TOTAL SESSIONS</span>
            <span className="text-3xl font-mono text-foreground font-semibold">{user?.totalSessions ?? 0} <span className="text-sm font-normal text-muted-foreground">sessions</span></span>
          </div>
          <div className="w-full h-[1px] bg-border/50" />
          <div className="space-y-1">
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground block">DEPARTMENT</span>
            <span className="text-base font-serif italic text-foreground font-medium">{user?.department || "— not set"}</span>
          </div>
        </motion.div>
      </div>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-serif font-bold text-foreground">Active Listings</h2>
          <Link href="/listings/create" className="text-primary font-medium text-sm border-b border-primary/20 hover:border-primary transition-all">
            Create New Listing
          </Link>
        </div>
        {activeListings?.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground font-serif italic border border-dashed border-border rounded-2xl">
            No active listings yet.{" "}
            <Link href="/listings/create" className="text-primary underline">Create one →</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeListings?.map((listing) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group border-l-4 border-foreground border border-border/50"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-foreground/10 text-foreground font-mono font-medium text-[10px] px-3 py-1 rounded-full uppercase tracking-tighter">Active</span>
                  <span className="font-mono font-semibold text-sm text-foreground">{listing.creditsPerHour} <span className="text-[10px] text-muted-foreground font-normal">CR/HR</span></span>
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">{listing.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{listing.description}</p>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                    {listing._count?.bookings ?? 0} booking{listing._count?.bookings !== 1 ? "s" : ""}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-serif font-bold text-foreground">Pending Requests</h2>
          <div className="space-y-4">
            {pendingBookings?.length === 0 && (
              <p className="text-muted-foreground text-sm font-serif italic">No pending requests.</p>
            )}
            {pendingBookings?.map((booking) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border/40 rounded-2xl p-5 shadow-sm space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold text-foreground text-lg border border-border">
                    {booking.requester.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{booking.requester.name}</h4>
                    <p className="text-xs text-muted-foreground font-serif italic">
                      {booking.listing.title} • {booking.durationMinutes} min
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleBookingAction(booking.id, "accept")}
                    className="bg-primary/10 text-primary text-xs font-bold py-2 rounded-xl border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleBookingAction(booking.id, "reject")}
                    className="bg-secondary/50 text-destructive text-xs font-bold py-2 rounded-xl border border-transparent hover:border-destructive transition-all"
                  >
                    Decline
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <h2 className="text-2xl font-serif font-bold text-foreground">Recent Ledger</h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl bg-card border border-border/40"
          >
            {recentTransactions?.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground font-serif italic text-sm">
                No transactions yet.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="bg-secondary/50">
                  <tr>
                    <th className="p-4 font-mono text-[10px] tracking-widest text-muted-foreground font-medium">DATE</th>
                    <th className="p-4 font-mono text-[10px] tracking-widest text-muted-foreground font-medium">ACTIVITY</th>
                    <th className="p-4 font-mono text-[10px] tracking-widest text-muted-foreground text-right font-medium">CREDITS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {recentTransactions?.map((tx) => (
                    <tr key={tx.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="p-4 text-xs font-mono text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase()}
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-foreground text-sm">{tx.description}</div>
                      </td>
                      <td className={`p-4 text-right font-mono font-medium ${tx.amount > 0 ? "text-primary" : "text-destructive"}`}>
                        {tx.amount > 0 ? "+" : ""}{tx.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </motion.div>
          <div className="text-center pt-2">
            <Link href="/wallet" className="text-muted-foreground font-mono text-[10px] tracking-[0.2em] uppercase hover:text-foreground transition-colors flex items-center justify-center gap-2 mx-auto">
              <Download className="w-3 h-3" />
              View Full Ledger
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

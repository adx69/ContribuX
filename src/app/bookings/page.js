"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Briefcase, ChevronRight } from "lucide-react";
import BookingCard from "@/features/bookings/BookingCard";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

export default function BookingsPage() {
  const router = useRouter();
  const [tab, setTab] = useState("learning"); // "learning" | "teaching"
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);

  const fetchBookings = useCallback(async (role) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings?role=${role === "learning" ? "requester" : "provider"}`);
      if (res.status === 401) { router.push("/"); return; }
      if (!res.ok) throw new Error();
      setBookings(await res.json());
    } catch {
      toast.error("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { fetchBookings(tab); }, [tab, fetchBookings]);

  const handleAction = async (bookingId, action) => {
    setLoadingId(bookingId);
    try {
      if (action === "complete") {
        // Use the sessions/complete endpoint for credit transfer
        const res = await fetch("/api/sessions/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookingId }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to complete session");
        toast.success(`Session complete! ${data.creditTransferred?.toFixed(2)} credit(s) transferred.`);
      } else {
        const res = await fetch(`/api/bookings/${bookingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Action failed");
        const msgs = { accept: "Booking accepted! Session scheduled.", reject: "Booking declined.", cancel: "Request cancelled." };
        toast.success(msgs[action] || "Done!");
      }
      fetchBookings(tab);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoadingId(null);
    }
  };

  const active = bookings.filter(b => ["requested", "scheduled"].includes(b.status));
  const history = bookings.filter(b => ["completed", "rejected", "cancelled"].includes(b.status));

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <Navbar />

      <main className="max-w-[860px] mx-auto px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-5xl font-serif font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground text-lg font-light">
            Manage all your session requests — as a learner and as a teacher.
          </p>
        </motion.div>

        <div className="flex gap-1 bg-secondary/50 rounded-2xl p-1.5 mb-8 w-fit">
          {[
            { key: "learning", icon: BookOpen, label: "Learning" },
            { key: "teaching", icon: Briefcase, label: "Teaching" },
          ].map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
                tab === key
                  ? "bg-background shadow text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse h-44 bg-secondary/40 rounded-2xl" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-muted-foreground text-center"
          >
            <BookOpen className="w-16 h-16 mb-6 opacity-20" />
            <p className="font-serif text-2xl font-bold mb-2">No bookings yet</p>
            <p className="text-sm">
              {tab === "learning"
                ? "Explore skills and request a session to get started."
                : "Create a skill listing to start receiving booking requests."}
            </p>
            <button
              onClick={() => router.push(tab === "learning" ? "/explore" : "/listings/create")}
              className="mt-6 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition flex items-center gap-2"
            >
              {tab === "learning" ? "Browse Skills" : "Create Listing"} <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <div className="space-y-10">
            {active.length > 0 && (
              <section>
                <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Active ({active.length})
                </h2>
                <AnimatePresence mode="popLayout">
                  <div className="space-y-4">
                    {active.map(b => (
                      <BookingCard key={b.id} booking={b} role={tab} onAction={handleAction} loadingId={loadingId} />
                    ))}
                  </div>
                </AnimatePresence>
              </section>
            )}

            {history.length > 0 && (
              <section>
                <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  History ({history.length})
                </h2>
                <div className="space-y-4 opacity-70">
                  {history.map(b => (
                    <BookingCard key={b.id} booking={b} role={tab} onAction={handleAction} loadingId={loadingId} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

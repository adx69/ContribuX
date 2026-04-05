"use client";

import SiteFooter from "@/components/SiteFooter";
import { motion } from "framer-motion";
import { Search, Clock, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { categories } from "@/features/listings/categories";

const CATEGORIES = ["All", ...categories];

export default function ExplorePage() {
  const router = useRouter();
  const [listings, setListings]   = useState([]);
  const [loading,  setLoading]    = useState(true);
  const [search,   setSearch]     = useState("");
  const [category, setCategory]   = useState("");
  const [booking,  setBooking]    = useState(null); // listingId being booked

  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search)   params.set("search",   search);
      if (category) params.set("category", category);
      const res = await fetch(`/api/listings?${params}`);
      if (!res.ok) throw new Error();
      setListings(await res.json());
    } catch {
      toast.error("Failed to load listings");
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const t = setTimeout(fetchListings, search ? 400 : 0);
    return () => clearTimeout(t);
  }, [fetchListings, search]);

  const handleBook = async (listingId) => {
    setBooking(listingId);
    try {
      const res = await fetch("/api/bookings", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ listingId }),
      });

      if (res.status === 401) {
        toast.error("Please log in to book a session");
        router.push("/auth/login");
        return;
      }

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Booking failed");
      toast.success("Session requested! The teacher will confirm shortly.");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBooking(null);
    }
  };

  return (
    <div className="bg-background min-h-screen text-foreground font-sans">
      <div className="fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-[0.03] bg-primary" />
      <Navbar />

      <main className="max-w-[960px] mx-auto px-6 py-16">
        <section className="mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl font-bold text-foreground mb-4 leading-tight"
          >
            Curated <span className="italic text-primary">Knowledge</span> Exchange
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg mb-8 max-w-2xl leading-relaxed"
          >
            Find a student who teaches the skill you want to learn. Each listing shows the rate and session length.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="text-muted-foreground h-5 w-5" />
            </div>
            <input
              className="w-full bg-card border-b-2 border-border py-5 pl-14 pr-6 rounded-xl focus:bg-background focus:border-primary focus:ring-0 transition-all text-foreground text-lg shadow-sm"
              placeholder="Search skills like Python, Guitar..."
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3 mt-8"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat === "All" ? "" : cat)}
                className={`px-6 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all ${
                  (cat === "All" && !category) || cat === category
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </section>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-card rounded-2xl border border-border h-72" />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground font-serif italic text-lg">
            No listings found. Try a different search or category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {listings.map((listing, i) => (
              <motion.article
                key={listing.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-border/50"
              >
                <div className="p-8 pb-0">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-secondary border-l-4 border-primary px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                      {listing.category}
                    </span>
                    <div className="flex flex-col items-end">
                      <span className="font-mono text-primary font-bold text-lg">{listing.creditsPerHour}</span>
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">Credit/Hr</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{listing.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-2">{listing.description}</p>
                </div>
                <div className="px-8 mb-8 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-tight">{listing.durationMinutes} Min Session</span>
                </div>
                <div className="bg-secondary/30 px-8 py-6 flex items-center justify-between border-t border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-foreground border border-border text-sm">
                      {listing.provider?.name?.charAt(0) || "?"}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{listing.provider?.name}</p>
                      <p className="text-[10px] font-mono uppercase text-muted-foreground">{listing.provider?.department || "Contributor"}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <button className="p-2 text-primary hover:bg-secondary rounded-lg transition-colors">
                      <Info className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleBook(listing.id)}
                      disabled={booking === listing.id}
                      className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold transition-transform active:scale-95 shadow-sm disabled:opacity-60"
                    >
                      {booking === listing.id ? "Booking..." : "Book Session"}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, AlertCircle, Plus, Minus, Send, CheckCircle, Lightbulb, Star, Bookmark } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { categories } from "@/features/listings/categories";
import { toast } from "sonner";

export default function CreateListingPage() {
  const router = useRouter();
  const [title,       setTitle]       = useState("");
  const [category,    setCategory]    = useState("");
  const [credits,     setCredits]     = useState(1.5);
  const [description, setDescription] = useState("");
  const [duration,    setDuration]    = useState(60);
  const [submitting,  setSubmitting]  = useState(false);
  const [submitted,   setSubmitted]   = useState(false);

  const handleDecrease = () => setCredits(c => Math.max(0.5, parseFloat((c - 0.5).toFixed(1))));
  const handleIncrease = () => setCredits(c => Math.min(10, parseFloat((c + 0.5).toFixed(1))));

  const isFormValid = title.trim() !== "" && category !== "" && description.trim() !== "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/listings", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          title,
          description,
          category,
          creditsPerHour:  credits,
          durationMinutes: duration,
        }),
      });

      if (res.status === 401) {
        toast.error("Session expired, logging out");
        router.push("/");
        return;
      }

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to create listing");

      setSubmitted(true);
      toast.success("Listing published successfully!");
      setTimeout(() => router.push("/dashboard"), 2000);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-background text-foreground font-sans min-h-screen overflow-x-hidden relative">
      <div className="fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-[0.03] bg-primary" />

      <main className="min-h-screen relative flex flex-col items-center justify-center py-12 px-4 md:px-8">
        <div className="absolute top-8 left-8">
          <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-mono uppercase tracking-widest text-xs">Exit Builder</span>
          </Link>
        </div>

        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 space-y-10"
          >
            <header className="space-y-4">
              <span className="font-mono text-primary text-xs uppercase tracking-[0.2em]">Contribution Entry</span>
              <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-foreground">
                Offer your <span className="italic font-normal">craft</span> to the atelier.
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Define a new barter listing. Share your knowledge and earn time credits.
              </p>
            </header>

            <div className="bg-card p-8 md:p-12 rounded-2xl shadow-sm border border-border space-y-8">
              {!isFormValid && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="flex items-start gap-3 p-4 bg-destructive/10 rounded-xl border-l-4 border-destructive text-destructive">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <div className="text-sm">
                    <p className="font-semibold">Incomplete Information</p>
                    <p className="opacity-80">Please fill in all fields before publishing.</p>
                  </div>
                </motion.div>
              )}

              <form className="space-y-10" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold" htmlFor="skill-title">Skill Title</label>
                  <input
                    className="w-full bg-secondary/50 border-b-2 border-border px-4 py-4 text-2xl font-serif placeholder:text-muted-foreground/50 transition-all focus:bg-background focus:border-primary focus:ring-0 rounded-t-xl"
                    id="skill-title"
                    placeholder="e.g., Python Tutoring"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold" htmlFor="category">Category</label>
                    <select
                      className="w-full bg-secondary/50 border-b-2 border-border px-4 py-4 text-lg font-sans appearance-none transition-all focus:bg-background focus:border-primary focus:ring-0 rounded-t-xl"
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option disabled value="">Select a craft</option>
                      {categories.map(name => <option key={name} value={name}>{name}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Credits per Hour</label>
                    <div className="flex items-center gap-4 bg-secondary/50 border-b-2 border-border px-4 py-2 rounded-t-xl transition-all hover:bg-secondary">
                      <button onClick={handleDecrease} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-background transition-colors shadow-sm" type="button"><Minus className="w-4 h-4 text-foreground" /></button>
                      <span className="text-2xl font-mono font-bold flex-1 text-center text-foreground">{credits.toFixed(1)}</span>
                      <button onClick={handleIncrease} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-background transition-colors shadow-sm" type="button"><Plus className="w-4 h-4 text-foreground" /></button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Session Duration (minutes)</label>
                  <div className="flex gap-3 flex-wrap">
                    {[30, 45, 60, 90, 120].map(d => (
                      <button key={d} type="button" onClick={() => setDuration(d)}
                        className={`px-5 py-2 rounded-full font-mono text-sm border transition-all ${duration === d ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:bg-secondary"}`}>
                        {d} min
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground font-bold" htmlFor="description">Detailed Description</label>
                  <textarea
                    className="w-full bg-secondary/50 border-b-2 border-border px-4 py-4 text-lg font-sans resize-none transition-all focus:bg-background focus:border-primary focus:ring-0 rounded-t-xl"
                    id="description"
                    placeholder="Describe how you can help others. Be specific about your experience..."
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="pt-6 flex flex-col md:flex-row gap-4">
                  <button
                    disabled={!isFormValid || submitting || submitted}
                    className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-sans font-bold text-lg hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:translate-y-0"
                    type="submit"
                  >
                    {submitting ? "Publishing..." : submitted ? "Published! Redirecting..." : "Publish Listing"}
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>

              {isFormValid && !submitted && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-primary text-foreground shadow-sm">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <p className="text-sm font-medium">Looking good! Ready to publish.</p>
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 sticky top-12"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Live Preview</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-mono text-primary">SYNCING</span>
                </div>
              </div>

              <div className="bg-card rounded-2xl overflow-hidden shadow-xl border border-border">
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    {category && (
                      <span className="bg-secondary border-l-4 border-primary px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                        {category}
                      </span>
                    )}
                    <div className="flex flex-col items-end ml-auto">
                      <span className="font-mono text-primary font-bold text-lg">{credits.toFixed(1)}</span>
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">Credit/Hr</span>
                    </div>
                  </div>
                  <h2 className={`text-2xl font-serif font-bold leading-tight ${title ? "text-foreground" : "text-muted-foreground/30"}`}>
                    {title || "Your Listing Title"}
                  </h2>
                  <p className={`text-sm leading-relaxed line-clamp-3 min-h-[4rem] ${description ? "text-muted-foreground" : "text-muted-foreground/30"}`}>
                    {description || "Your detailed description will appear here."}
                  </p>
                  <div className="text-xs font-mono text-muted-foreground border-t border-border pt-4">
                    ⏱ {duration} min session
                  </div>
                </div>
              </div>

              <div className="bg-secondary/30 p-6 rounded-2xl border border-border flex gap-4 hover:bg-secondary/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-foreground">Atelier Pro-Tip</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Listings with clear, compelling descriptions receive 3x more barter requests from the community.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

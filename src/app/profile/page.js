"use client";

import Image from "next/image";
import SiteFooter from "@/components/SiteFooter";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Calendar, Mail, Star, History, HourglassIcon, Quote, Edit2, Save, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", department: "", bio: "" });
  const [isSaving, setIsSaving] = useState(false);

  const router = useRouter();

  const fetchProfile = useCallback(async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.status === 401) {
        toast.error("Session expired, logging out");
        router.push("/");
        return;
      }
      if (!res.ok) throw new Error("Failed to load profile data");
      const json = await res.json();
      setData(json);
      setEditForm({ 
        name: json.user.name || "", 
        department: json.user.department || "", 
        bio: json.user.bio || "" 
      });
    } catch {
      toast.error("Could not load profile");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      if (!res.ok) throw new Error("Failed to save profile");
      toast.success("Profile updated successfully!");
      setData(prev => ({ ...prev, user: { ...prev.user, ...editForm } }));
      setIsEditing(false);
    } catch {
      toast.error("Could not update profile");
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  if (loading) {
    return (
      <div className="bg-background min-h-screen text-foreground font-sans">
        <Navbar />
        <main className="max-w-[960px] mx-auto px-6 py-12 space-y-12">
          <div className="animate-pulse space-y-4">
            <div className="h-48 w-48 bg-secondary rounded-2xl" />
            <div className="h-12 w-64 bg-secondary rounded-xl" />
            <div className="h-8 w-48 bg-secondary/60 rounded-lg" />
            <div className="h-40 bg-secondary rounded-2xl" />
          </div>
        </main>
      </div>
    );
  }

  if (!data) return null;

  const { user, balance, creditsEarned, listings, sessionsHistory } = data;

  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-primary-foreground selection:text-primary">
      <div className="fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-[0.03] bg-primary" />
      <Navbar />

      <main className="max-w-[960px] mx-auto px-6 py-12 md:py-20">
        <section className="relative mb-16">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-8 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-secondary-foreground rounded-2xl opacity-20 blur-sm"></div>
              {user?.image ? (
                <Image unoptimized width={192} height={192} className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl object-cover shadow-lg border-4 border-background ring-1 ring-border" alt={user.name} src={user.image} />
              ) : (
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl shadow-lg border-4 border-background ring-1 ring-border bg-secondary flex items-center justify-center text-6xl font-serif text-primary">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex-1 w-full"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="space-y-1 w-full max-w-xl">
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase font-medium">Contributor</span>
                  
                  {isEditing ? (
                    <div className="space-y-4 mt-3 w-full animate-in fade-in zoom-in-95">
                      <input 
                        type="text" 
                        value={editForm.name} 
                        onChange={e => setEditForm({...editForm, name: e.target.value})} 
                        placeholder="Your Name"
                        className="w-full bg-secondary/20 border border-border px-4 py-3 rounded-xl font-serif text-3xl font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <input 
                        type="text" 
                        value={editForm.department} 
                        onChange={e => setEditForm({...editForm, department: e.target.value})} 
                        placeholder="University Department"
                        className="w-full bg-secondary/20 border border-border px-4 py-3 rounded-xl font-serif italic text-xl text-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <textarea 
                        value={editForm.bio} 
                        onChange={e => setEditForm({...editForm, bio: e.target.value})} 
                        placeholder="A short bio..."
                        className="w-full bg-secondary/20 border border-border px-4 py-3 rounded-xl text-muted-foreground text-lg min-h-[120px] focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
                      />
                      <div className="flex gap-3 pt-2">
                        <button onClick={handleSaveProfile} disabled={isSaving} className="flex items-center justify-center gap-2 bg-foreground text-background px-6 py-3 rounded-xl text-sm font-bold shadow-sm hover:opacity-90 hover:-translate-y-0.5 transition-all w-full sm:w-auto">
                          {isSaving ? "Saving..." : <><Save className="w-4 h-4" /> Save</>}
                        </button>
                        <button onClick={() => { setIsEditing(false); setEditForm({ name: user.name, department: user.department || "", bio: user.bio || "" }); }} disabled={isSaving} className="flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-xl text-sm font-bold hover:bg-secondary/80 transition-colors w-full sm:w-auto">
                          <X className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight">{user?.name}</h1>
                      <p className="font-serif italic text-xl text-primary">{user?.department || "No department specified"}</p>
                      <p className="font-mono text-sm text-muted-foreground mt-2">{user?.email}</p>
                      <p className="text-muted-foreground leading-relaxed text-lg mt-6">
                        {user?.bio || "This user hasn't added a bio yet. They prefer to let their skills speak for themselves."}
                      </p>
                    </>
                  )}
                </div>

                {!isEditing && (
                  <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border/60 bg-card hover:bg-secondary/50 shadow-sm transition-all text-sm font-medium hover:-translate-y-0.5 active:scale-95 shrink-0">
                    <Edit2 className="w-4 h-4" /> Edit Profile
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card p-6 rounded-2xl flex flex-col justify-center space-y-2 border border-border shadow-sm"
          >
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Current Balance</span>
            <span className="text-3xl font-serif font-bold text-primary">{balance.toFixed(2)}</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card p-6 rounded-2xl flex flex-col justify-center space-y-2 border border-border shadow-sm"
          >
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Credits Earned</span>
            <span className="text-3xl font-serif font-bold">{creditsEarned.toFixed(2)}</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card p-6 rounded-2xl flex flex-col justify-center space-y-2 border border-border shadow-sm"
          >
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Total Sessions</span>
            <span className="text-3xl font-serif font-bold">{user?.totalSessions}</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card p-6 rounded-2xl flex flex-col justify-center space-y-2 border border-border shadow-sm"
          >
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Rating</span>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-primary text-primary" />
              <span className="text-3xl font-serif font-bold">{user?.rating.toFixed(1)}</span>
            </div>
          </motion.div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-[1px] flex-1 bg-border/80"></div>
              <h3 className="font-serif italic text-2xl font-bold text-foreground">Skills Offered</h3>
              <div className="h-[1px] w-8 bg-border/80"></div>
            </div>
            {listings?.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-3"
              >
                {listings.map(listing => (
                  <div key={listing.id} className="bg-secondary/50 p-4 rounded-xl border-l-4 border-primary hover:bg-secondary transition-colors group">
                    <div className="flex justify-between items-start">
                       <h4 className="font-serif font-bold text-lg group-hover:text-primary transition-colors">{listing.title}</h4>
                       <span className="font-mono text-xs text-muted-foreground">{listing.creditsPerHour} cr/hr</span>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-tight">{listing.category}</span>
                  </div>
                ))}
              </motion.div>
            ) : (
              <p className="text-muted-foreground font-serif italic text-sm">You haven&apos;t offered any skills yet.</p>
            )}
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-8 bg-border/80"></div>
              <h3 className="font-serif italic text-2xl font-bold text-foreground">Session History</h3>
              <div className="h-[1px] flex-1 bg-border/80"></div>
            </div>
            {sessionsHistory?.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-3"
              >
                {sessionsHistory.map(session => (
                  <div key={session.id} className="bg-secondary/30 p-4 rounded-xl border border-border flex items-center justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-md">{session.listing.title}</h4>
                      <p className="text-xs text-muted-foreground">with {session.requesterId === user.id ? session.provider.name : session.requester.name}</p>
                    </div>
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-mono font-bold uppercase">Completed</span>
                  </div>
                ))}
              </motion.div>
            ) : (
              <p className="text-muted-foreground font-serif italic text-sm">No completed sessions yet.</p>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

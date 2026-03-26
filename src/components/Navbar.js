"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Loader2, ChevronDown, User, BookMarked } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Logged out successfully");
            router.push("/");
          },
        },
      });
    } catch (error) {
      toast.error("Error logging out");
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore Skills", path: "/explore" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "My Bookings", path: "/bookings" },
    { name: "Wallet", path: "/wallet" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md shadow-sm border-b border-border w-full">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
        <Link href="/" className="text-2xl font-bold font-serif text-foreground">
          ContribuX
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8 font-serif italic text-lg tracking-tight">
          {navLinks.map((link) => {
            const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`transition-colors relative pb-1 ${
                  isActive 
                    ? "text-primary font-semibold" 
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-4">

          {isPending ? (
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-border/50">
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
            </div>
          ) : session ? (
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 hover:bg-secondary/30 pr-2 rounded-full transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden border border-border/50 hover:ring-2 hover:ring-primary/20 transition-all">
                  {session.user.image ? (
                    <Image unoptimized width={40} height={40} alt="User avatar" className="w-full h-full object-cover" src={session.user.image} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-bold text-lg bg-primary/10 text-primary">
                      {session.user.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-48 bg-card border border-border shadow-lg rounded-xl overflow-hidden py-1 z-50 flex flex-col"
                  >
                    <div className="px-4 py-3 border-b border-border/50 mb-1">
                      <p className="text-sm font-semibold truncate text-foreground">{session.user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{session.user.email}</p>
                    </div>
                    
                    <Link 
                      href="/profile" 
                      onClick={() => setDropdownOpen(false)}
                      className="px-4 py-2 text-sm text-foreground hover:bg-secondary flex items-center gap-2 transition-colors"
                    >
                      <User className="w-4 h-4 text-muted-foreground" />
                      View Profile
                    </Link>

                    <Link 
                      href="/bookings" 
                      onClick={() => setDropdownOpen(false)}
                      className="px-4 py-2 text-sm text-foreground hover:bg-secondary flex items-center gap-2 transition-colors"
                    >
                      <BookMarked className="w-4 h-4 text-muted-foreground" />
                      My Bookings
                    </Link>
                    
                    <button 
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-sm text-destructive hover:bg-destructive/10 flex items-center gap-2 text-left transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link 
              href="/auth/login"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm hover:shadow-md transition-all active:scale-95"
            >
              Log In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

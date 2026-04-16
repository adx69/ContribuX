import SiteFooter from "@/components/SiteFooter";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="bg-background min-h-screen text-foreground font-sans">
      <div className="fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-[0.03] bg-primary" />
      
      <Navbar />
      
      {children}
      
      <SiteFooter />
    </div>
  );
}

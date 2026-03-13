import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/playfair-display/wght.css";
import "@fontsource/dm-mono/latin-400.css";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "ContribuX | Student skill exchange",
  description: "Teach a skill, book a session with another student, and trade time credits.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}

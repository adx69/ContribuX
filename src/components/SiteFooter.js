import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-secondary/30">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
        <Link href="/" className="font-serif text-xl font-bold">ContribuX</Link>
        <Link href="/explore" className="text-sm hover:underline">Explore skills</Link>
      </div>
    </footer>
  );
}

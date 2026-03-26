import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";

const steps = [
  ["Offer a skill", "List what you teach, set an hourly rate, and choose how long each session lasts."],
  ["Book a session", "Find a classmate who teaches what you want to learn. Send a request and check your bookings for their reply."],
  ["Exchange credits", "When the teacher marks the session complete, the cost moves from the learner's wallet to the teacher's."],
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-6">
        <section className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <h1 className="font-serif text-5xl leading-tight sm:text-7xl">Teach a skill.<br /><em>Learn another.</em></h1>
            <p className="my-6 max-w-md text-lg text-muted-foreground">
              Trade lessons with other students. Your wallet starts with five credits. Earn more by teaching something you know.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/explore" className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground">Explore skills</Link>
              <Link href="/auth/signup" className="rounded-lg border border-border px-6 py-3">Create an account</Link>
            </div>
          </div>
          <Image unoptimized width={800} height={600} className="aspect-[4/3] w-full rounded-2xl bg-secondary object-cover" alt="Students studying together" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVhWiGLE1edL78m1rV9gsqSM-xmGNJiM9iMG_7_s3OAVBqFklPxd5CBhd1w8_7l8p_rwN2AWK_PnZJaUIHNfezDTLW8h36oQkfn6YxfJ88iEx3yIGg4rkTkfzbEF4at_JeKFGAJ1M5rXXxeeth8DRdEaraeHdUCtSwqEmvZzlutSSE3vWG9jRPmpitVnVG0EqiLLI88PBPhh6BPMMxUe30ZNKT-LhBdPlR3Pfk9a-SMsXRR7WtIVQeQGlQf_euf48Htd6JWZSJF5_y" />
        </section>
        <section aria-label="How skill exchanges work" className="grid gap-8 border-t border-border py-10 md:grid-cols-3">
          {steps.map(([title, description]) => (
            <article key={title}>
              <h2 className="mb-3 font-serif text-2xl">{title}</h2>
              <p className="leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

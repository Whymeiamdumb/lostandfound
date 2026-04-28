import { Button } from "@/components/Button";
import { Evidence } from "@/components/Evidence";
import { Card } from "@/components/Card";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

const stats = [
  { value: "1,204", label: "Active Inquiries" },
  { value: "84.2%", label: "Recovery Rate" },
  { value: "12.4k", label: "Archived Dossiers" },
  { value: "04:12", label: "Avg Response Time" },
];

const recentIntake = [
  {
    id: "B-2849",
    title: "Silver Pocket Watch",
    detail: "Scratch on back casing. Lost at Central Station, Oct 12.",
    status: "Lost",
    time: "2h ago",
  },
  {
    id: "C-9121",
    title: "Leather Briefcase (Brown)",
    detail: "Monogrammed 'R.F.' interior lining. Found near Pier 7.",
    status: "Found",
    time: "5h ago",
  },
  {
    id: "B-2847",
    title: "Set of Keys (Brass)",
    detail: "Rabbit-foot keychain. Lost somewhere downtown district.",
    status: "Lost",
    time: "18h ago",
  },
  {
    id: "C-9119",
    title: "Manila Folder (Classified)",
    detail: "Red stamp, partial contents visible. Found in Café Noir.",
    status: "Found",
    time: "1d ago",
  },
];

export default function LandingPortal() {
  return (
    <>
      <Navbar />
      <main className="flex-1 relative overflow-x-hidden">
      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative px-6 py-20 md:py-32 max-w-7xl mx-auto">
        {/* Background watermark */}
        <div className="absolute top-16 right-6 md:right-16 opacity-[0.04] select-none pointer-events-none hidden md:block">
          <p className="font-mono text-[clamp(6rem,14vw,14rem)] text-[var(--color-on-background)] tracking-tighter leading-none">
            NOIR
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="font-mono text-xs tracking-[0.35em] text-[var(--color-primary)] uppercase mb-6">
              Badge ID: Agent 704 · Status: Central Intelligence Active
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-[var(--color-on-background)] mb-8">
              Every object has<br />
              <em className="text-[var(--color-surface-variant)]">a secret to tell.</em>
            </h1>
            <p className="font-sans text-xl md:text-2xl text-[var(--color-on-surface-variant)] max-w-2xl leading-relaxed mb-4">
              The Bureau of Missing Artifacts is now operational. Log your
              disappearances or report discovered clues. Our forensic analysts
              are standing by to reconnect history.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link href="/report">
                <Button variant="primary">Open a Lost Case</Button>
              </Link>
              <Link href="/report">
                <Button variant="secondary">Submit a Found Clue</Button>
              </Link>
              <Link href="/secure-line">
                <Button variant="tertiary">Secure Line →</Button>
              </Link>
            </div>
          </div>

          {/* Right: evidence cards */}
          <div className="lg:col-span-5 relative min-h-[420px]">
            <div className="absolute top-10 right-0 z-20">
              <Evidence
                src="https://images.unsplash.com/photo-1542382257-80dedb725088?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Classified document"
                caption="DOC-7389"
                className="-rotate-3"
              />
            </div>
            <div className="absolute top-44 right-44 z-10 opacity-80">
              <Evidence
                src="https://images.unsplash.com/photo-1590086782792-42dd2350140d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Vintage pocket watch"
                caption="EVID-001"
                className="rotate-6"
              />
            </div>

            {/* Status panel */}
            <div className="absolute bottom-0 right-8 glass-panel border-ghost shadow-ambient p-5 max-w-xs z-30">
              <p className="font-mono text-[10px] text-[var(--color-tertiary-container)] uppercase tracking-[0.25em] mb-2">
                System Status
              </p>
              <p className="font-sans text-sm text-[var(--color-on-surface)] leading-relaxed">
                AI Matching Hub is active. 42 open cases pending review.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────────────── */}
      <section className="bg-[var(--color-surface-container-low)] border-y border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-mono text-3xl md:text-4xl text-[var(--color-primary)] mb-1">
                {s.value}
              </p>
              <p className="font-mono text-xs tracking-widest text-[var(--color-on-surface-variant)] uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA CARDS ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lost Case */}
        <Card level={1} className="flex flex-col gap-6 group hover:bg-[var(--color-surface-container)] transition-colors duration-300 cursor-pointer">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--color-primary)] uppercase mb-2">
              Form ID: B-704-MISSING
            </p>
            <h2 className="font-serif text-3xl text-[var(--color-on-background)] mb-3">
              Open a Lost Case
            </h2>
            <p className="font-sans text-[var(--color-on-surface-variant)] leading-relaxed">
              If you have misplaced an item of value, sentimental or otherwise,
              begin the official reclamation process here.
            </p>
          </div>
          <div className="mt-auto">
            <Link href="/report">
              <Button variant="primary">File Report →</Button>
            </Link>
          </div>
        </Card>

        {/* Found Clue */}
        <Card level="highlight" className="flex flex-col gap-6 group hover:brightness-110 transition-all duration-300 cursor-pointer">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--color-primary)] uppercase mb-2">
              Form ID: C-912-RECOVERY
            </p>
            <h2 className="font-serif text-3xl text-[var(--color-on-secondary-container)] mb-3">
              Submit a Found Clue
            </h2>
            <p className="font-sans text-[var(--color-on-secondary-container)] opacity-80 leading-relaxed">
              Found an object that doesn&apos;t belong to you? Document its
              location and condition to assist our agents in the matching protocol.
            </p>
          </div>
          <div className="mt-auto">
            <Link href="/report">
              <Button variant="secondary">Submit Clue →</Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* ── RECENT EVIDENCE INTAKE ─────────────────────────────── */}
      <section className="bg-[var(--color-surface-container-low)] border-t border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-baseline justify-between mb-12">
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--color-primary)] uppercase mb-2">
                Live Feed
              </p>
              <h2 className="font-serif text-4xl text-[var(--color-on-background)]">
                Recent Evidence Intake
              </h2>
            </div>
            <Link href="/report">
              <Button variant="tertiary">View All →</Button>
            </Link>
          </div>

          <div className="flex flex-col gap-8">
            {recentIntake.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8 group cursor-pointer">
                {/* Status stamp */}
                <div
                  className={`shrink-0 px-3 py-1 font-mono text-[10px] tracking-widest uppercase font-bold self-start sm:self-auto ${
                    item.status === "Lost"
                      ? "bg-[var(--color-tertiary-container)] text-[var(--color-on-tertiary-container)] font-serif italic"
                      : "bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface-variant)]"
                  }`}
                  style={{ minWidth: "3.5rem", textAlign: "center" }}
                >
                  {item.status}
                </div>

                <div className="flex-1">
                  <div className="flex items-baseline gap-4 mb-1">
                    <h3 className="font-sans text-lg text-[var(--color-on-surface)] group-hover:text-[var(--color-primary)] transition-colors">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs text-[var(--color-outline)]">
                      #{item.id}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[var(--color-on-surface-variant)]">
                    {item.detail}
                  </p>
                </div>

                <div className="shrink-0">
                  <span className="font-mono text-xs text-[var(--color-outline)] whitespace-nowrap">
                    {item.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI HUB CTA ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="font-mono text-[10px] tracking-[0.35em] text-[var(--color-primary)] uppercase mb-4">
          Forensic Technology
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-on-background)] mb-6 max-w-2xl mx-auto">
          AI Matching Hub
        </h2>
        <p className="font-sans text-[var(--color-on-surface-variant)] max-w-xl mx-auto mb-10 leading-relaxed">
          Cross-reference lost and found items using our neural network. The
          system compares texture data, descriptions, and location proximity to
          surface high-confidence matches.
        </p>
        <Link href="/matching">
          <Button variant="primary">Access Matching Hub</Button>
        </Link>
      </section>
      </main>
      <Footer />
    </>
  );
}

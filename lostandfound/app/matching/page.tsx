import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import Link from "next/link";

export const metadata = {
  title: "AI Matching Hub — The Dossier",
  description: "Cross-reference lost and found items using the forensic neural network.",
};

const matchData = [
  {
    confidence: 94,
    lostCase: {
      id: "2849",
      title: "Silver Pocket Watch",
      attributes: [
        { key: "Brand", value: "Unknown" },
        { key: "Marks", value: "Scratch on back casing" },
        { key: "Date", value: "Oct 12, 1984" },
      ],
    },
    foundLog: {
      id: "9932",
      title: "Antique Watch",
      attributes: [
        { key: "Loc", value: "Central Station" },
        { key: "Cond", value: "Scratched back" },
        { key: "Logged", value: "Oct 14, 1984" },
      ],
    },
  },
  {
    confidence: 77,
    lostCase: {
      id: "2851",
      title: "Leather Briefcase",
      attributes: [
        { key: "Color", value: "Dark brown" },
        { key: "Marks", value: "Monogram 'R.F.'" },
        { key: "Date", value: "Oct 18, 1984" },
      ],
    },
    foundLog: {
      id: "9934",
      title: "Brown Briefcase",
      attributes: [
        { key: "Loc", value: "Pier 7, Waterfront" },
        { key: "Cond", value: "Some wear, initials faint" },
        { key: "Logged", value: "Oct 20, 1984" },
      ],
    },
  },
];

export default function AIMatchingHub() {
  return (
    <div className="flex-1 flex">
      <Sidebar />

      <div className="flex-1 overflow-auto">
        {/* App top nav */}
        <div className="sticky top-0 z-30 bg-[var(--color-surface-container-lowest)] border-b border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] px-8 py-3 flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="font-mono text-xs tracking-wider text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] uppercase transition-colors">
              Case Files
            </Link>
            <Link href="/report" className="font-mono text-xs tracking-wider text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] uppercase transition-colors">
              Evidence Log
            </Link>
            <Link href="/secure-line" className="font-mono text-xs tracking-wider text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] uppercase transition-colors">
              Secure Line
            </Link>
          </div>
        </div>

        <main className="p-8 max-w-[1200px] pt-12">
          <header className="mb-12 flex justify-between items-center">
            <div>
              <h2 className="font-mono text-xs tracking-[0.25em] text-[var(--color-primary)] uppercase mb-2">
                Cross-Referencing Database
              </h2>
              <h1 className="font-serif text-5xl text-[var(--color-on-background)]">
                AI Matching Hub
              </h1>
            </div>

            {/* Neural Net status orb */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col text-right">
                <span className="font-mono text-xs text-[var(--color-on-surface-variant)]">System Load: 42%</span>
                <span className="font-mono text-xs text-[var(--color-primary)]">Neural Net: Online</span>
              </div>
              <div className="w-16 h-16 border-2 border-[var(--color-primary)] rounded-full flex items-center justify-center animate-pulse shadow-ambient">
                <div className="w-10 h-10 border border-[var(--color-primary-container)] rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-[var(--color-primary)] rounded-full"></div>
                </div>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Analysis Queue */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              <Card level={2}>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--color-outline)] mb-6">
                  Analysis Queue
                </h3>

                <div className="space-y-6">
                  <div className="pl-4 border-l-2 border-[var(--color-primary)]">
                    <p className="font-mono text-xs text-[var(--color-primary)] mb-1">ANALYZING: CASE #4992</p>
                    <p className="font-sans text-sm text-[var(--color-on-surface)]">
                      Comparing texture data on &ldquo;Leather Briefcase&rdquo; against 144 recent &lsquo;Found&rsquo; records.
                    </p>
                  </div>
                  <div className="pl-4 border-l-2 border-[var(--color-surface-container-highest)]">
                    <p className="font-mono text-xs text-[var(--color-on-surface-variant)] mb-1">QUEUED: CASE #4991</p>
                    <p className="font-sans text-sm text-[var(--color-on-surface-variant)]">
                      Awaiting facial recognition scan on photo evidence.
                    </p>
                  </div>
                  <div className="pl-4 border-l-2 border-[var(--color-surface-container-highest)]">
                    <p className="font-mono text-xs text-[var(--color-on-surface-variant)] mb-1">QUEUED: CASE #4990</p>
                    <p className="font-sans text-sm text-[var(--color-on-surface-variant)]">
                      Cross-referencing location data with Station B archives.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-ghost">
                  <p className="font-mono text-xs text-[var(--color-outline)] uppercase tracking-widest mb-2">Processing Power</p>
                  <div className="w-full h-1.5 bg-[var(--color-surface-container-highest)] rounded-full overflow-hidden">
                    <div className="h-full gradient-gold rounded-full" style={{ width: "42%" }} />
                  </div>
                  <p className="font-mono text-xs text-[var(--color-primary)] mt-1">42% · 3 active threads</p>
                </div>
              </Card>

              {/* Quick nav */}
              <Card level={1}>
                <p className="font-mono text-xs text-[var(--color-outline)] uppercase tracking-widest mb-4">Navigation</p>
                <nav className="flex flex-col gap-3">
                  {[
                    { icon: "folder_open", label: "Files", href: "/report" },
                    { icon: "search_check", label: "Matching", href: "/matching" },
                    { icon: "notifications", label: "Alerts", href: "/secure-line" },
                    { icon: "account_circle", label: "Badge", href: "/login" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-3 text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors group"
                    >
                      <span className="material-symbols-outlined text-lg">{link.icon}</span>
                      <span className="font-mono text-xs tracking-wider uppercase">{link.label}</span>
                    </Link>
                  ))}
                </nav>
              </Card>
            </div>

            {/* Matches */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              <Card level={1}>
                <div className="flex justify-between items-center mb-8 border-b border-ghost pb-4">
                  <h3 className="font-serif text-2xl">High Confidence Matches</h3>
                  <span className="font-mono text-xs bg-[var(--color-surface-container-highest)] px-3 py-1 text-[var(--color-on-surface)]">
                    {matchData.length} RESULTS
                  </span>
                </div>

                <div className="space-y-8">
                  {matchData.map((match) => (
                    <div key={match.lostCase.id} className="bg-[var(--color-surface-container-low)] p-6 relative">
                      {/* Confidence badge */}
                      <div
                        className={`absolute top-0 right-0 px-3 py-1 font-mono text-xs font-bold tracking-widest ${
                          match.confidence >= 90
                            ? "bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]"
                            : "bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface)]"
                        }`}
                      >
                        {match.confidence}% MATCH
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <p className="font-mono text-xs text-[var(--color-tertiary-container)] uppercase tracking-widest mb-2">
                            Reported Lost (Case #{match.lostCase.id})
                          </p>
                          <h4 className="font-sans text-xl mb-4">{match.lostCase.title}</h4>
                          <ul className="font-mono text-sm text-[var(--color-on-surface-variant)] space-y-2">
                            {match.lostCase.attributes.map((a) => (
                              <li key={a.key}>
                                <span className="text-[var(--color-outline)]">{a.key}:</span> {a.value}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="relative">
                          <div className="absolute -left-4 top-0 bottom-0 w-px bg-ghost md:block hidden"></div>
                          <p className="font-mono text-xs text-[var(--color-outline)] uppercase tracking-widest mb-2">
                            Found Item (Log #{match.foundLog.id})
                          </p>
                          <h4 className="font-sans text-xl mb-4">{match.foundLog.title}</h4>
                          <ul className="font-mono text-sm text-[var(--color-on-surface-variant)] space-y-2">
                            {match.foundLog.attributes.map((a) => (
                              <li key={a.key}>
                                <span className="text-[var(--color-outline)]">{a.key}:</span> {a.value}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-ghost flex justify-end">
                        <Button variant="primary">Review Evidence &amp; Confirm</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

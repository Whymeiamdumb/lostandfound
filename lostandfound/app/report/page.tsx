import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { Card } from "@/components/Card";
import Link from "next/link";

export const metadata = {
  title: "Evidence Submission — The Dossier",
  description: "Submit new forensic findings to the central repository.",
};

export default function ReportInterface() {
  return (
    <div className="flex-1 flex">
      <Sidebar />

      <div className="flex-1 overflow-auto">
        {/* Top navigation bar for authenticated app */}
        <div className="sticky top-0 z-30 bg-[var(--color-surface-container-lowest)] border-b border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] px-8 py-3 flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="font-mono text-xs tracking-wider text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] uppercase transition-colors">
              Case Files
            </Link>
            <Link href="/report" className="font-mono text-xs tracking-wider text-[var(--color-primary)] uppercase">
              Evidence Log
            </Link>
            <Link href="/secure-line" className="font-mono text-xs tracking-wider text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] uppercase transition-colors">
              Secure Line
            </Link>
          </div>
        </div>

        <main className="p-8 max-w-6xl pt-12">
          <header className="mb-16 flex justify-between items-end border-b border-ghost pb-8">
            <div>
              <h2 className="font-mono text-xs tracking-[0.25em] text-[var(--color-primary)] uppercase mb-2">
                Active Module
              </h2>
              <h1 className="font-serif text-5xl text-[var(--color-on-background)]">
                Submit New Findings
              </h1>
              <p className="font-sans text-[var(--color-on-surface-variant)] mt-2 max-w-xl">
                The details provided here will be filed immediately into the central
                repository. Accuracy is paramount for forensic integrity.
              </p>
            </div>
            <div className="text-right hidden md:block">
              <p className="font-mono text-xs text-[var(--color-outline)] tracking-widest uppercase mb-1">Current Status</p>
              <div className="inline-block px-3 py-1 bg-[var(--color-surface-container-high)] text-[var(--color-primary)] font-mono tracking-widest uppercase text-xs">
                Awaiting Input
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main form */}
            <div className="lg:col-span-8">
              <Card level={1}>
                <h3 className="font-serif text-2xl mb-8">File New Report</h3>

                <form className="flex flex-col gap-8">
                  {/* Report type toggle */}
                  <div className="flex gap-4 mb-4 border-b border-[var(--color-surface-container-highest)] pb-8">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="reportType" className="sr-only" defaultChecked />
                      <div className="w-4 h-4 rounded-full border border-[var(--color-outline)] group-hover:border-[var(--color-primary)] flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]"></div>
                      </div>
                      <span className="font-mono text-sm uppercase tracking-widest text-[var(--color-on-surface)]">Lost Asset</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group ml-8">
                      <input type="radio" name="reportType" className="sr-only" />
                      <div className="w-4 h-4 rounded-full border border-[var(--color-outline)] group-hover:border-[var(--color-primary)] flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-transparent"></div>
                      </div>
                      <span className="font-mono text-sm uppercase tracking-widest text-[var(--color-on-surface-variant)]">Found Asset</span>
                    </label>
                  </div>

                  <InputField id="item_name" label="Item Classification / Name" placeholder="e.g. Leather Briefcase, 1980s" />

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-sm tracking-wider text-[var(--color-on-surface-variant)] uppercase">
                      Physical Description (Detailed)
                    </label>
                    <textarea
                      className="w-full px-4 py-3 bg-[var(--color-secondary-fixed)] text-[var(--color-on-secondary-fixed)] font-sans text-lg transition-all duration-300 outline-none focus:bg-[var(--color-primary-fixed)] focus:shadow-[0_2px_10px_rgba(0,0,0,0.2)] rounded-sm min-h-[150px] resize-y placeholder:text-[color-mix(in_srgb,var(--color-on-secondary-fixed)_50%,transparent)]"
                      placeholder="Note any distinguishing marks, serial numbers, or wear patterns..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InputField id="location" label="Last Known Location" />
                    <InputField id="date" label="Date of Incident" type="date" />
                  </div>

                  {/* Image upload */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-sm tracking-wider text-[var(--color-on-surface-variant)] uppercase">
                      Capture Visual Evidence
                    </label>
                    <div className="border-2 border-dashed border-[var(--color-outline-variant)] rounded-sm p-12 text-center cursor-pointer hover:border-[var(--color-primary)] transition-colors group">
                      <span className="material-symbols-outlined text-5xl text-[var(--color-outline)] group-hover:text-[var(--color-primary)] transition-colors block mb-3">
                        photo_camera
                      </span>
                      <p className="font-mono text-sm text-[var(--color-on-surface-variant)]">Drag file or use lens</p>
                      <p className="font-mono text-xs text-[var(--color-outline)] mt-1">JPG, PNG, HEIF accepted</p>
                    </div>
                  </div>

                  <div className="bg-[var(--color-surface-container-highest)] p-4">
                    <p className="font-mono text-xs text-[var(--color-on-surface-variant)] uppercase tracking-widest leading-relaxed">
                      By submitting this dossier, you certify that the information provided is accurate and relevant to
                      current investigations. Fraudulent reporting will be flagged for Unit review.
                    </p>
                  </div>

                  <div className="mt-2 flex justify-end">
                    <Button variant="primary" type="button">Log Report into Database</Button>
                  </div>
                </form>
              </Card>
            </div>

            {/* Right sidebar */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <Card level={2}>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-6">
                  Recent Case Files
                </h3>

                <div className="flex flex-col gap-6">
                  {[
                    { name: "Silver Pocket Watch", id: 2849, status: "Lost" },
                    { name: "Manila Folder (Classified)", id: 2850, status: "Found" },
                    { name: "Set of Keys (Brass)", id: 2851, status: "Found" },
                  ].map((item) => (
                    <div key={item.id} className="group cursor-pointer">
                      <div className="flex justify-between items-baseline mb-1">
                        <p className="font-sans text-lg text-[var(--color-on-surface)] group-hover:text-[var(--color-primary)] transition-colors">
                          {item.name}
                        </p>
                        <span className="font-mono text-xs text-[var(--color-outline)">#{item.id}</span>
                      </div>
                      <div className="flex gap-2 items-center">
                        <span
                          className={`text-[10px] px-2 py-0.5 font-mono uppercase tracking-wider ${item.status === "Lost"
                              ? "bg-[var(--color-tertiary-container)] text-[var(--color-on-tertiary-container)]"
                              : "bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface-variant)]"
                            }`}
                        >
                          {item.status}
                        </span>
                        <span className="font-mono text-xs text-[var(--color-on-surface-variant)]">48h ago</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-ghost pt-4">
                  <Link href="/matching">
                    <Button variant="tertiary" className="!px-0">Access AI Matching Hub &rarr;</Button>
                  </Link>
                </div>
              </Card>

              <Card level="highlight">
                <p className="font-mono text-xs text-[var(--color-primary)] uppercase tracking-widest mb-4">
                  Directive
                </p>
                <p className="font-serif text-xl leading-relaxed text-[var(--color-on-secondary-container)]">
                  Ensure all descriptions are forensic in nature. Vague details lead to cold cases.
                </p>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

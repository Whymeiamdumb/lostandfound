import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/Card";
import Link from "next/link";

export const metadata = {
  title: "The Secure Line — The Dossier",
  description: "Encrypted communications channel for field agents.",
};

const messages = [
  {
    side: "left" as const,
    timestamp: "Live Connection · Channel 88.2 High Frequency",
    sender: "Origin: Confidential Source // Field Agent X",
    body: "The package has been moved to the waterfront warehouse. Third crate from the left, under the false floor. The manifest was forged, as we suspected. Watch your back, Detective. There are eyes in every shadow tonight.",
    type: "incoming",
  },
  {
    side: "right" as const,
    timestamp: "Transmission: Unit 704 // Outbound",
    sender: "15:45 HRS - AGENT 47",
    body: "Understood. Dispatching forensics team to the site at 0200 hours. Keep the frequency clear. If the heat gets too high, dump the line and head to the safehouse.",
    type: "outgoing",
  },
  {
    side: "left" as const,
    timestamp: "Warning: Signal Interference",
    sender: "15:48 HRS - SYSTEM",
    body: 'Encryption strength dipping below 40%. Recommend switching to analog protocols or terminating session.',
    type: "system",
  },
  {
    side: "right" as const,
    timestamp: "File Attached: IMG_0094_REDACTED.JPG",
    sender: "15:52 HRS - FIELD AGENT X",
    body: "This is the one. Note the symbol on the side. It matches the ring from the crime scene.",
    type: "outgoing",
  },
];

export default function SecureLine() {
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
            <Link href="/secure-line" className="font-mono text-xs tracking-wider text-[var(--color-primary)] uppercase">
              Secure Line
            </Link>
          </div>
        </div>

        <main className="flex flex-col h-[calc(100vh-8rem)]">
          {/* Header */}
          <div className="px-8 py-8 border-b border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--color-primary)] uppercase mb-2">
              Encrypted Communications Channel
            </p>
            <h1 className="font-serif text-4xl text-[var(--color-on-background)]">
              The Secure Line
            </h1>
          </div>

          {/* Messages feed */}
          <div className="flex-1 overflow-y-auto px-8 py-8 space-y-10 relative">
            {/* Center timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] -translate-x-1/2 hidden md:block pointer-events-none" />

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col md:flex-row gap-6 w-full ${msg.side === "right" ? "md:flex-row-reverse" : ""}`}
              >
                {/* Message card */}
                <div
                  className={`md:w-[46%] relative ${msg.side === "right" ? "md:pl-8" : "md:pr-8"}`}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute top-6 hidden md:block w-3 h-3 rounded-full border-4 border-[var(--color-surface)] ${
                      msg.type === "system"
                        ? "bg-[var(--color-tertiary-container)]"
                        : msg.type === "outgoing"
                        ? "bg-[var(--color-surface-container-highest)]"
                        : "bg-[var(--color-primary)]"
                    } ${
                      msg.side === "right"
                        ? "left-0 -translate-x-1/2"
                        : "right-0 translate-x-1/2"
                    }`}
                  />

                  <p className={`font-mono text-[10px] text-[var(--color-outline)] mb-2 ${msg.side === "right" ? "text-right" : ""}`}>
                    {msg.sender}
                  </p>

                  {msg.type === "system" ? (
                    <Card level={1}>
                      <p className="font-mono text-sm text-[var(--color-tertiary-container)] uppercase tracking-widest mb-2">
                        {msg.timestamp}
                      </p>
                      <p className="font-sans text-[var(--color-on-surface)] leading-relaxed">
                        {msg.body}
                      </p>
                    </Card>
                  ) : msg.type === "outgoing" ? (
                    <Card level="highlight">
                      <p className="font-mono text-[10px] text-[var(--color-primary)] tracking-widest uppercase mb-2">
                        {msg.timestamp}
                      </p>
                      <p className="font-sans text-[var(--color-on-secondary-container)] leading-relaxed">
                        {msg.body}
                      </p>
                    </Card>
                  ) : (
                    <Card level={2} className="shadow-ambient">
                      <p className="font-mono text-[10px] text-[var(--color-outline)] tracking-widest uppercase mb-2">
                        {msg.timestamp}
                      </p>
                      <p className="font-sans text-[var(--color-on-surface)] leading-relaxed">
                        {msg.body}
                      </p>
                    </Card>
                  )}
                </div>

                {/* Spacer */}
                <div className="md:w-[46%] hidden md:block" />
              </div>
            ))}
          </div>

          {/* Input bar */}
          <div className="px-8 pb-6 pt-4 border-t border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] bg-[var(--color-surface-container-lowest)]">
            <div className="bg-[var(--color-surface-container-low)] p-4 flex gap-4 items-center">
              <p className="font-mono text-xs text-[var(--color-outline)] whitespace-nowrap uppercase tracking-widest">
                INPUT &gt;
              </p>
              <input
                type="text"
                className="w-full bg-transparent outline-none font-mono text-sm text-[var(--color-on-surface)] placeholder:text-[var(--color-surface-container-highest)]"
                placeholder="Transmit encrypted message..."
              />
              <button className="shrink-0 w-8 h-8 gradient-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-sm text-[var(--color-on-primary)]">send</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

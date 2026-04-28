'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Case Files' },
  { href: '/report', label: 'Evidence Log' },
  { href: '/secure-line', label: 'Secure Line' },
];

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--color-surface-container-lowest)_90%,transparent)] backdrop-blur-[12px] border-b border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo / Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 gradient-gold rounded-none flex items-center justify-center">
            <span className="font-mono text-xs font-bold text-[var(--color-on-primary)]">BD</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-mono text-xs tracking-[0.25em] text-[var(--color-primary)] uppercase leading-none">
              The Dossier
            </p>
            <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--color-outline)] uppercase leading-none mt-0.5">
              Bureau of Missing Artifacts
            </p>
          </div>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  px-4 py-2 font-mono text-xs tracking-widest uppercase transition-all duration-200
                  ${isActive
                    ? 'text-[var(--color-primary)] bg-[color-mix(in_srgb,var(--color-primary)_8%,transparent)]'
                    : 'text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] hover:bg-[color-mix(in_srgb,var(--color-surface-container-highest)_50%,transparent)]'
                  }
                `}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Agent Badge */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="font-mono text-[10px] tracking-widest text-[var(--color-outline)] uppercase">Agent 704</span>
            <span className="font-mono text-[10px] text-[var(--color-primary)] uppercase tracking-wider">Central Intelligence Active</span>
          </div>
          <Link href="/login">
            <div className="w-8 h-8 rounded-full bg-[var(--color-surface-container-high)] border border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] flex items-center justify-center hover:border-[var(--color-primary)] transition-colors">
              <span className="font-mono text-xs text-[var(--color-on-surface-variant)]">704</span>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

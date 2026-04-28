import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="border-t border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] bg-[var(--color-surface-container-lowest)] py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-[var(--color-outline)] tracking-widest uppercase">
          © 1948 Noir Campus Investigations. All Rights Reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="#" className="font-mono text-xs text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] tracking-wider uppercase transition-colors">
            Privacy Protocol
          </Link>
          <Link href="#" className="font-mono text-xs text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] tracking-wider uppercase transition-colors">
            Service Terms
          </Link>
          <Link href="#" className="font-mono text-xs text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] tracking-wider uppercase transition-colors">
            Contact Agency
          </Link>
        </div>
      </div>
    </footer>
  );
};

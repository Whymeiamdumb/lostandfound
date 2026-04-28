'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sidebarItems = [
  { href: '/report', icon: 'folder_open', label: 'Dashboard' },
  { href: '/report?tab=active', icon: 'search_check', label: 'Active Cases' },
  { href: '/report?tab=closed', icon: 'inventory_2', label: 'Closed Dossiers' },
  { href: '/matching', icon: 'biotech', label: 'Forensic Lab' },
  { href: '/secure-line', icon: 'history', label: 'Archives' },
  { href: '/login', icon: 'settings', label: 'Settings' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-[var(--color-surface-container-lowest)] border-r border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)] flex flex-col min-h-full">
      {/* Agent Badge */}
      <div className="p-6 border-b border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-gold rounded-full flex items-center justify-center shrink-0">
            <span className="font-mono text-sm font-bold text-[var(--color-on-primary)]">704</span>
          </div>
          <div>
            <p className="font-sans text-sm text-[var(--color-on-surface)]">Unit 704</p>
            <p className="font-mono text-[10px] tracking-wider text-[var(--color-outline)] uppercase">Forensic Investigator</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href.split('?')[0] && item.href === item.href.split('?')[0];
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-none transition-all duration-200 group
                ${isActive
                  ? 'bg-[color-mix(in_srgb,var(--color-primary)_10%,transparent)] text-[var(--color-primary)]'
                  : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'
                }
              `}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              <span className="font-mono text-xs tracking-wider uppercase">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-[color-mix(in_srgb,var(--color-outline-variant)_15%,transparent)]">
        <Link
          href="/login"
          className="flex items-center gap-3 px-3 py-2.5 text-[var(--color-on-surface-variant)] hover:text-[var(--color-tertiary)] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">logout</span>
          <span className="font-mono text-xs tracking-wider uppercase">Logout</span>
        </Link>
      </div>
    </aside>
  );
};

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VERACT_LINKS } from '../data/physicalAiContent';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: VERACT_LINKS.home, external: true, active: false },
  { label: 'Services', href: VERACT_LINKS.services, external: true, active: false },
  { label: 'Agentic AI', href: VERACT_LINKS.agenticAi, external: true, active: false },
  { label: 'Physical AI', href: '#top', external: false, active: true },
  { label: 'Case Studies', href: VERACT_LINKS.caseStudies, external: true, active: false },
] as const;

export function Navbar({ onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-[920px] pointer-events-auto">
        <div className="flex items-center justify-between gap-8 rounded-full bg-[#0D0D0D]/92 border border-white/12 px-5 sm:px-7 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
          {/* Zone 1: Veract brand wordmark (single text element) */}
          <a
            href={VERACT_LINKS.home}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Veract Home"
            className="font-display text-[22px] font-bold tracking-tight leading-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] rounded"
          >
            <span className="text-white">ver</span>
            <span className="text-[#4285F4]">act</span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[14px] font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-current={item.active ? 'page' : undefined}
                className={`relative py-1 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] rounded ${
                  item.active
                    ? 'text-[#4285F4]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {item.active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#4285F4] rounded-full"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-white text-[#0D0D0D] hover:bg-[#E9EEF8] px-5 py-2 text-[14px] font-display font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]"
            >
              Talk to us
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-2 rounded-2xl bg-[#0E1016] border border-white/12 p-5 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2 text-base font-medium border-b border-white/8 last:border-b-0 ${
                    item.active ? 'text-[#4285F4]' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="mt-2 w-full rounded-full bg-white text-[#0D0D0D] py-3 text-sm font-display font-semibold cursor-pointer"
              >
                Talk to us
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

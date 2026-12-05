import Link from 'next/link';
import { MobileMenu } from '@/components/MobileMenu';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#plans', label: 'Real Plans' },
  { href: '/#experts', label: 'Experts' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-[72px] border-b border-[rgba(59,31,94,0.10)] bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-serif text-lg font-semibold text-white"
            aria-hidden="true"
          >
            A
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold text-ink">
              {siteConfig.shortName}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              {siteConfig.subtitle}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-semibold text-muted transition-colors hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral rounded-full px-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#quiz-engine"
            className="hidden min-h-[44px] items-center justify-center rounded-full bg-coral px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-coral-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand md:inline-flex"
          >
            Take 60-Sec Assessment
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

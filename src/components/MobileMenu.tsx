'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#plans', label: 'Real Plans' },
  { href: '/#experts', label: 'Experts' },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-controls="quiz-mobile-menu"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[rgba(59,31,94,0.15)] bg-surface text-ink hover:bg-lilac focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="quiz-mobile-menu"
          className="absolute top-[72px] right-0 left-0 z-50 border-b border-[rgba(59,31,94,0.12)] bg-surface px-4 py-5 shadow-quiz"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-semibold text-ink hover:bg-lilac"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#quiz-engine"
              onClick={() => {
                setOpen(false);
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full bg-coral px-6 py-3 text-sm font-bold text-white hover:bg-coral-hover"
            >
              Take 60-Sec Assessment
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

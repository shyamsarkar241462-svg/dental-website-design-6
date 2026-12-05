'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/config/site';

interface FaqAccordionProps {
  faqs: FaqItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `quiz-faq-panel-${idx}`;
        const buttonId = `quiz-faq-btn-${idx}`;

        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-[rgba(59,31,94,0.12)] bg-surface"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  setOpenIndex(isOpen ? null : idx);
                }}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-serif text-lg font-medium text-ink hover:bg-lilac/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-brand transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-[rgba(59,31,94,0.08)] px-6 pt-3 pb-5 text-[15px] leading-[1.6] text-muted"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

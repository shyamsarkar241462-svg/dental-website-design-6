'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-[24px] border border-[rgba(59,31,94,0.12)] bg-lilac/50">
      {loaded ? (
        <iframe
          src={siteConfig.googleMapsEmbedUrl}
          title={`${siteConfig.name} Location Map in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
          loading="lazy"
          className="h-[220px] w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-[220px] flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-brand shadow-sm">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-sm font-semibold text-ink">
              {siteConfig.address.locality}, {siteConfig.address.city} {siteConfig.address.postalCode}
            </p>
            <p className="mt-0.5 text-xs text-muted">{siteConfig.address.landmark}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setLoaded(true);
            }}
            className="min-h-[44px] rounded-full border border-[rgba(59,31,94,0.2)] bg-surface px-5 py-2 text-xs font-bold text-brand hover:bg-brand hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            Load Interactive Google Map
          </button>
        </div>
      )}
    </div>
  );
}

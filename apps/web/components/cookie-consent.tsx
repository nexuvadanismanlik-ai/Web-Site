'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';

/**
 * Cookie choice: asked once, remembered, changeable.
 *
 * Only strictly necessary storage (the visit's campaign in sessionStorage and
 * this choice itself) and the site's own cookie-less measurement run without
 * asking. Anything a third party sets — analytics or advertising tags switched
 * on in the panel — is rendered through <ConsentGate> and so loads only after
 * the visitor has accepted. The choice lives in localStorage under one key and
 * a footer button reopens the banner.
 */
const KEY = 'nexuva.cookie-consent';
const OPEN_EVENT = 'nexuva:cookie-settings';

type Choice = 'accepted' | 'rejected';

function read(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'accepted' || v === 'rejected' ? v : null;
  } catch {
    return null;
  }
}

function useChoice() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setChoice(read());
    setReady(true);
    const onChange = () => setChoice(read());
    window.addEventListener('storage', onChange);
    window.addEventListener('nexuva:cookie-choice', onChange);
    return () => {
      window.removeEventListener('storage', onChange);
      window.removeEventListener('nexuva:cookie-choice', onChange);
    };
  }, []);
  return { choice, ready };
}

/** Renders its children only once the visitor has accepted optional cookies. */
export function ConsentGate({ children }: { children: ReactNode }) {
  const { choice } = useChoice();
  return choice === 'accepted' ? <>{children}</> : null;
}

export function CookieBanner() {
  const { choice, ready } = useChoice();
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const open = () => setForced(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (!ready || (choice && !forced)) return null;

  function decide(value: Choice) {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* private mode: the choice just lasts until reload */
    }
    window.dispatchEvent(new Event('nexuva:cookie-choice'));
    setForced(false);
    if (value === 'rejected' && choice === 'accepted') window.location.reload();
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cerez-baslik"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-[var(--r-lg)] border border-white/12 bg-[#101219]/95 p-5 text-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur sm:bottom-5 sm:p-6"
    >
      <h2 id="cerez-baslik" className="font-heading text-lg">
        Çerez tercihleriniz
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-white/70">
        Site çalışması için gerekli olanların dışındaki çerezleri yalnızca onayınızla kullanırız. Tercihinizi
        istediğiniz zaman değiştirebilirsiniz. Ayrıntılar için{' '}
        <Link href="/gizlilik" className="text-white underline decoration-[color:var(--gold)] underline-offset-4">
          Gizlilik ve Çerez Politikası
        </Link>
        ’nı okuyabilirsiniz.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => decide('accepted')}
          className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#101219] transition-opacity hover:opacity-90"
        >
          Kabul et
        </button>
        <button
          type="button"
          onClick={() => decide('rejected')}
          className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          Yalnızca gerekli olanlar
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner. */
export function CookieSettingsButton({ className = '' }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Çerez tercihleri
    </button>
  );
}

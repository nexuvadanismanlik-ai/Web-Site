import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion';
import { WordsIn } from '../words-in';
import { FounderPortrait } from './founder-portrait';
import { FOUNDER_LINKEDIN_URL } from '../../lib/verified-facts';

/**
 * The founder, set as a section of its own rather than a strip under a card.
 *
 * Positioned as an entrepreneur who builds products, which is how the owner
 * describes himself. Everything stated is a description of approach — no
 * years, sizes, rounds or results — so nothing here needs a source.
 */
export function FounderTeaser() {
  return (
    <section className="section" aria-labelledby="kurucu-baslik">
      <div className="container-x">
        <div className="cta-band relative grid items-center gap-10 overflow-hidden rounded-[var(--r-xl)] p-7 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:p-14">
          <div className="rule-gold absolute inset-x-10 top-0" aria-hidden />
          <Reveal>
            <FounderPortrait className="mx-auto max-w-sm lg:max-w-none" />
          </Reveal>
          <div>
            <p className="text-sm font-medium text-white/60">Kurucu</p>
            <h2 id="kurucu-baslik" className="display-2 mt-3 text-white">
              <WordsIn text="Arda Sarısaç" />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-2 font-heading text-xl italic text-[color:var(--gold)] sm:text-2xl">Girişimci. Nexuva’nın kurucusu.</p>
              <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-white/75 sm:text-lg">
                Nexuva’yı kuran, kendi teknoloji ürünlerini geliştiren ve farklı sektörlerdeki iş modellerini inceleyen bir girişimci. Reklamcılık ve lojistik sektörlerinde çalıştı; amacı fikirleri gerçek ürünlere dönüştürmek.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm text-white/80">
                {['Girişimcilik', 'Ürün geliştirme', 'Lojistik ve dış ticaret', 'Reklamcılık deneyimi'].map((tag) => (
                  <li key={tag} className="rounded-full border border-white/15 px-4 py-1.5">{tag}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="/arda-sarisac"
                  data-cta="home-founder"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink-950 transition-transform duration-[--t-fast] hover:-translate-y-0.5"
                >
                  Kurucuyu tanıyın
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener noreferrer me" className="text-sm text-white/70 underline decoration-[color:var(--gold)] underline-offset-[6px] hover:text-white">
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

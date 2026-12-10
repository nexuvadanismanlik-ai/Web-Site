import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion';

/** A short introduction to the founder, with the way to the full page. */
export function FounderTeaser() {
  return (
    <section className="section" aria-labelledby="kurucu-baslik">
      <div className="container-x">
        <Reveal>
          <div className="card-surface grid items-center gap-8 rounded-[var(--r-xl)] p-7 sm:p-10 md:grid-cols-[auto_1fr_auto]">
            <div
              aria-hidden
              className="flex h-24 w-24 items-center justify-center rounded-full border border-[color:var(--gold)]/50 font-heading text-3xl text-[color:var(--gold)]"
            >
              AS
            </div>
            <div>
              <h2 id="kurucu-baslik" className="font-heading text-2xl text-fg sm:text-3xl">
                Nexuva’nın arkasındaki kişi: Arda Sarısaç
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">
                Nexuva’nın kurucusu. Teknoloji ve iş geliştirme alanında çalışıyor; SaaS ve ERP çözümleri,
                lojistik ve dış ticaret teknolojileri ile dijital dönüşüm üzerine geliştirme yapıyor.
              </p>
            </div>
            <Link
              href="/arda-sarisac"
              data-cta="home-founder"
              className="btn-ghost inline-flex items-center gap-2 justify-self-start md:justify-self-end"
            >
              Kurucuyu tanıyın
              <ArrowUpRight className="h-4 w-4 opacity-60" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

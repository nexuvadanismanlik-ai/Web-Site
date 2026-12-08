import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion';

/**
 * LogiOps on the home page.
 *
 * The product used to be reachable only through the menu, so the home page —
 * the page search engines weigh most — never said what LogiOps is. One band,
 * plain words, one link to the product page.
 */
export function LogiOpsBand() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="cta-band relative overflow-hidden rounded-[var(--r-xl)] px-6 py-14 sm:px-14 sm:py-16">
            <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="text-sm font-medium text-white/60">Nexuva ürünü · SaaS</p>
                <h2 className="display-2 mt-4 text-white">
                  LogiOps: dış ticaret operasyonlarınızı tek dosyada yönetin.
                </h2>
                <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-white/70 sm:text-lg">
                  Freight forwarder ve lojistik firmaları için operasyon, AWB, BL, CMR, mail,
                  doküman ve fatura süreçlerini aynı platformda birleştiren yazılım.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
                <Link
                  href="/logiops"
                  data-cta="home-logiops"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-[var(--shadow-float)] transition-transform duration-[--t-fast] hover:-translate-y-0.5"
                >
                  LogiOps’u inceleyin
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

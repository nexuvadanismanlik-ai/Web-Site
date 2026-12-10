import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '../motion';
import { OperationFileUi } from '../logiops/operation-file-ui';

/**
 * Nexuva's own products, side by side.
 *
 * LogiOps is the live product and gets the larger card with its interface
 * drawn. Ravena is described only as far as it has been described to us: a
 * platform for appointment-based businesses, dental clinics first. It is
 * marked as in development and carries no feature list, because none has been
 * confirmed — a product card that lists features that do not exist is the
 * quickest way to lose a reader's trust in the card next to it.
 */
export function Products() {
  return (
    <section id="urunler" className="section scroll-mt-24" aria-labelledby="urunler-baslik">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Nexuva ürünleri</span>
            <h2 id="urunler-baslik" className="display-2 mt-5 text-fg">
              Kendi geliştirdiğimiz iki platform.
            </h2>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-6" gap={0.12}>
          <StaggerItem className="h-full">
            <article className="cta-band relative grid h-full gap-10 overflow-hidden rounded-[var(--r-xl)] p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-14">
              <div className="rule-gold absolute inset-x-10 top-0" aria-hidden />
              <div>
                <p className="text-sm font-medium text-white/60">Lojistik ve dış ticaret · SaaS</p>
                <h3 className="display-2 mt-3 text-white">LogiOps</h3>
                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-white/70">
                  Hava, kara ve deniz operasyonlarını, belgeleri, mailleri ve faturaları tek operasyon
                  dosyasında birleştirir. Tek Dosya. Tek Veri. Tek Platform.
                </p>
                <div className="mt-8">
                  <Link
                    href="/logiops"
                    data-cta="home-logiops"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-[var(--shadow-float)] transition-transform duration-[--t-fast] hover:-translate-y-0.5"
                  >
                    LogiOps’u inceleyin
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <OperationFileUi />
            </article>
          </StaggerItem>

          <StaggerItem className="h-full">
            <article className="card-surface grid h-full gap-8 rounded-[var(--r-xl)] p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-14">
              <div>
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium text-muted">Sektöre özel web siteleri</p>
                  <span className="rounded-full border border-[color:var(--gold)]/50 px-3 py-1 text-xs text-fg">
                    Geliştiriliyor
                  </span>
                </div>
                <h3 className="display-2 mt-3 text-fg">Ravena</h3>
              </div>
              <div>
                <p className="text-base leading-relaxed text-muted">
                  Belirli sektörlerdeki işletmeler için web sitesi üreten, bu siteleri yöneten ve otomatik
                  e-postalar gönderen platform. Web sitesi hizmetimizi tek tek yapılan işler yerine Ravena
                  projesi olarak sunuyoruz; SEO da platformun içinde yürütülür.
                </p>
                <Link
                  href="/contact"
                  data-cta="home-ravena"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75"
                >
                  Ravena hakkında bilgi alın
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

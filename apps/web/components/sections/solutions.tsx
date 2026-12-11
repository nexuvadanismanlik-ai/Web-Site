import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '../motion';
import { WordsIn } from '../words-in';

/**
 * How Nexuva works with a business, as one list.
 *
 * Deliberately not a grid of service cards. Nexuva sells no separate
 * advertising, SEO or web-design packages; what it does for a business is one
 * approach, and the web presence, SEO foundation and management tools belong
 * to Ravena. So this is four lines about the approach — rows with a hover
 * state, not boxes with a heading and a paragraph each.
 */
const ROWS = [
  { title: 'Özel yazılım ve dijital platformlar', text: 'İşletmenin sürecine göre kurgulanan yazılımlar ve sistemler.' },
  { title: 'Süreç otomasyonu ve entegrasyon', text: 'Tekrarlayan işlerin ve sistemler arası veri akışının otomatikleştirilmesi.' },
  { title: 'Dijital dönüşüm danışmanlığı', text: 'Mevcut işleyişi çıkarır, neyin dijitale taşınacağını birlikte belirleriz.' },
  { title: 'Ürünleştirme ve iş geliştirme', text: 'Bir fikri çalışan bir ürüne ve sürdürülebilir bir iş modeline dönüştürmek.' },
] as const;

export function Solutions({ heading = true }: { heading?: boolean }) {
  return (
    <section id="cozumler" className="section scroll-mt-24" aria-labelledby="cozumler-baslik">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          {heading && (
            <>
              <Reveal>
                <span className="eyebrow">Çözümler</span>
              </Reveal>
              <h2 id="cozumler-baslik" className="display-2 mt-5 text-fg text-balance">
                <WordsIn text="İşletmenize özel teknoloji ve iş çözümleri." />
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-muted">
                  Tek tek hizmet satmıyoruz. İşletmenin ihtiyacını bir bütün olarak ele alır, çözümü onun sürecine göre kurarız.
                </p>
              </Reveal>
            </>
          )}
        </div>
        <Stagger className="divide-y divide-overlay/10 border-y border-overlay/10" gap={0.08}>
          {ROWS.map((row) => (
            <StaggerItem key={row.title}>
              <Link
                href="/contact"
                className="group relative flex items-start justify-between gap-6 py-7 transition-transform duration-500 hover:translate-x-1.5"
              >
                <span>
                  <span className="block font-heading text-xl text-fg sm:text-2xl">{row.title}</span>
                  <span className="mt-2 block max-w-[52ch] text-sm leading-relaxed text-muted sm:text-base">{row.text}</span>
                </span>
                <ArrowUpRight className="mt-1.5 h-5 w-5 shrink-0 text-[color:var(--gold)] opacity-40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                <span aria-hidden className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[color:var(--gold)] transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

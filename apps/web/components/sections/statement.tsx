import Link from 'next/link';
import { Reveal, Stagger, StaggerItem } from '../motion';

/**
 * What Nexuva is, said once and plainly.
 *
 * The sentence is fully readable from the first frame — it does not fade in
 * from grey as the page scrolls, which read as a half-loaded page. It is set
 * large in two lines of thought: the company, then the two products it builds,
 * each product a link. The three principles under it are columns under a gold
 * rule rather than boxes.
 */
const PRINCIPLES = [
  { title: 'Kendi ürünlerimiz', text: 'LogiOps ve Ravena’yı kendi vizyonumuzla, kendi ekibimizle geliştiriyoruz.' },
  { title: 'İşletmeye özel çözümler', text: 'Hazır kalıplar yerine işletmenin gerçek sürecine uyan yazılım ve platformlar kurarız.' },
  { title: 'Uzun vadeli bakış', text: 'Bir iş süreci tek seferlik değil, sürekli iyileşen bir sistem olmalı.' },
] as const;

export function Statement() {
  return (
    <section className="section" aria-labelledby="nexuva-nedir">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-16">
          <Reveal>
            <h2 id="nexuva-nedir" className="font-heading text-lg text-muted">
              Nexuva nedir?
            </h2>
          </Reveal>
          <div className="max-w-4xl">
            <Reveal blur>
              <p className="font-heading text-[1.75rem] leading-[1.25] text-fg text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.2]">
                Nexuva, kendi teknoloji ürünlerini geliştiren bir teknoloji ve iş çözümleri şirketidir.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted sm:text-xl">
                Lojistik ve dış ticaret için{' '}
                <Link href="/logiops" className="text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75">
                  LogiOps
                </Link>
                ’u, işletmelerin web sitesi, SEO ve yönetim ihtiyaçlarını tek çatı altında toplamayı hedefleyen{' '}
                <Link href="/#ravena" className="text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75">
                  Ravena
                </Link>
                ’yı geliştiriyoruz.
              </p>
            </Reveal>
          </div>
        </div>
        <Stagger className="mt-16 grid gap-10 border-t border-overlay/10 pt-12 md:grid-cols-3 md:gap-8" gap={0.1}>
          {PRINCIPLES.map((p) => (
            <StaggerItem key={p.title}>
              <div className="rule-gold w-12" aria-hidden />
              <h3 className="mt-5 font-heading text-xl text-fg">{p.title}</h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

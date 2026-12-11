import { ScrollWords } from '../scroll-words';
import { Reveal, Stagger, StaggerItem } from '../motion';

/**
 * What Nexuva is, in one sentence, and the three things that follow from it.
 *
 * The sentence is the page's thesis and the only thing here that moves with
 * the reader: its words take their colour as they arrive. The principles under
 * it are set as plain columns under a gold rule, not as cards — they are three
 * statements, and a box around each would only add weight.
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
        <div className="max-w-5xl">
          <h2 id="nexuva-nedir" className="sr-only">
            Nexuva nedir?
          </h2>
          <ScrollWords
            className="font-heading text-[1.75rem] leading-[1.25] text-fg sm:text-4xl md:text-5xl md:leading-[1.2]"
            text="Nexuva, kendi teknoloji ürünlerini geliştiren bir teknoloji ve iş çözümleri şirketidir. Yazılım, otomasyon ve dijital platformlarla işletmelerin süreçlerini dönüştürüyoruz."
          />
        </div>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8" gap={0.1}>
          {PRINCIPLES.map((p) => (
            <StaggerItem key={p.title}>
              <div className="rule-gold w-12" aria-hidden />
              <h3 className="mt-5 font-heading text-xl text-fg">{p.title}</h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal>
          <span className="sr-only">Nexuva’nın ürünleri LogiOps ve Ravena’dır.</span>
        </Reveal>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { ScrollWords } from '../scroll-words';
import { Reveal } from '../motion';

/**
 * What Nexuva is, in one sentence, straight after the hero.
 *
 * The sentence is the page's thesis and the only thing here that moves: its
 * words take their colour as the reader arrives. The two links under it are
 * the two things a first-time visitor most often wants next.
 */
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
            text="Nexuva; lojistik ve dış ticaret için LogiOps SaaS platformunu geliştiren, işletmelere web sitesi, dijital pazarlama ve yapay zekâ destekli otomasyon çözümleri sunan bir teknoloji ve iş çözümleri şirketidir."
          />
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
              <Link href="/logiops" className="text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75">
                LogiOps’u inceleyin
              </Link>
              <Link href="/arda-sarisac" className="text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75">
                Kurucu: Arda Sarısaç
              </Link>
              <Link href="/about" className="text-muted underline-offset-[6px] hover:underline">
                Nexuva hakkında
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

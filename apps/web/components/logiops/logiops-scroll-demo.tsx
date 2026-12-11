'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { useReducedMotionSafe } from '../motion';

/**
 * One operation, told as the reader scrolls.
 *
 * A representative walk through a LogiOps operation file, in nine steps: the
 * file opens, takes its number and its type, gains an Air Waybill that goes
 * from draft to ready, gains a manifest, a sales invoice and a financial
 * record, and ends as one file. Every element is a capability the product page
 * lists as available (operation file, AWB, manifest, sales invoice, financial
 * transactions). It is drawn, not recorded, and says so ("Temsili demo"): the
 * number is a placeholder and no figure, date or customer appears.
 *
 * Mechanics. The section is tall and its stage is sticky; scroll progress maps
 * to a step number, and the only React state is that integer, so the page
 * re-renders nine times over the whole section. Everything visual is a CSS
 * transition on opacity and transform, keyed to the step.
 *
 * Without script, or with reduced motion, the stage is not sticky and shows the
 * finished state — step nine — so nothing is hidden from a reader or a crawler.
 */
const CAPTIONS = [
  { title: 'Operasyon dosyası açılır', text: 'Her iş tek bir dosyayla başlar.' },
  { title: 'Dosya numarası atanır', text: 'Dosyanın kendine ait operasyon numarası olur.' },
  { title: 'Operasyon türü: hava ithalat', text: 'Taşıma modu ve yönü dosyaya işlenir.' },
  { title: 'AWB bilgisi dosyaya girer', text: 'Air Waybill, dosyadaki veriyle taslak olarak oluşur.' },
  { title: 'AWB taslaktan hazıra geçer', text: 'Belge hazır olduğunda durumu dosyada güncellenir.' },
  { title: 'Manifest dosyada belirir', text: 'Manifest aynı veriden üretilir, durumu güncellenir.' },
  { title: 'Satış faturası dosyaya eklenir', text: 'Fatura, operasyon dosyasından oluşturulur.' },
  { title: 'Finansal kayıt ilişkilendirilir', text: 'Finansal kayıt, aynı operasyon dosyasına bağlanır.' },
  { title: 'Tek Dosya. Tek Veri. Tek Platform.', text: 'Operasyon, belge ve finans aynı dosyada buluşur.' },
] as const;

const LAST: number = CAPTIONS.length;

function stepFor(p: number): number {
  if (p < 0.03) return 0;
  return Math.min(LAST, 1 + Math.floor(((p - 0.03) / 0.97) * LAST));
}

const row = (on: boolean) =>
  `transition-all duration-700 ease-out ${on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`;

function Status({ from, to, flipped, delay = 0, className = '' }: { from: string; to: string; flipped: boolean; delay?: number; className?: string }) {
  return (
    <span className={`relative inline-grid rounded-full px-2.5 py-0.5 text-xs ${className}`}>
      <span className={`col-start-1 row-start-1 text-white/55 transition-opacity duration-500 ${flipped ? 'opacity-0' : 'opacity-100'}`} style={{ transitionDelay: flipped ? `${delay}ms` : '0ms' }}>{from}</span>
      <span className={`col-start-1 row-start-1 text-[color:var(--gold)] transition-opacity duration-500 ${flipped ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: flipped ? `${delay}ms` : '0ms' }}>{to}</span>
    </span>
  );
}

export function LogiOpsScrollDemo() {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(LAST);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!reduced) setStep(stepFor(p));
  });
  // Take over from the server's finished state once the browser can scroll it.
  useEffect(() => {
    if (!reduced) setStep(stepFor(scrollYProgress.get()));
  }, [reduced, scrollYProgress]);

  const s = step;
  const caption = CAPTIONS[Math.max(0, s - 1)]!;
  const linked = s >= LAST;

  return (
    <section
      ref={ref}
      aria-labelledby="demo-baslik"
      className={`relative bg-[#0b0d13] text-white ${reduced ? '' : 'h-[420svh]'}`}
    >
      <div className={`${reduced ? 'py-24' : 'sticky top-0 flex h-[100svh] items-center overflow-hidden'}`}>
        <div className="container-x grid w-full items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Narration */}
          <div>
            <h2 id="demo-baslik" className="font-heading text-3xl text-white sm:text-4xl md:text-5xl">
              Bir operasyon dosyası böyle şekillenir.
            </h2>
            <div className="mt-6 min-h-[5.5rem] sm:mt-8">
              <p key={s} className="font-heading text-xl text-[color:var(--gold)] [animation:opfile-in_0.5s_ease-out_both] sm:text-2xl">
                {caption.title}
              </p>
              <p key={`t${s}`} className="mt-2 max-w-[44ch] text-sm leading-relaxed text-white/65 [animation:opfile-in_0.5s_0.08s_ease-out_both] sm:text-base">
                {caption.text}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5" aria-hidden>
              {CAPTIONS.map((_, i) => (
                <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i < s ? 'bg-[color:var(--gold)]' : 'bg-white/12'}`} />
              ))}
            </div>
            <p className="mt-4 text-xs text-white/40">Temsili demo. Numara ve içerik örnektir.</p>
          </div>

          {/* The file */}
          <div
            className={`relative overflow-hidden rounded-[var(--r-lg)] border bg-[#101219] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] transition-all duration-700 ${
              s >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            } ${linked ? 'border-[color:var(--gold)]/60 shadow-[0_0_60px_-20px_rgba(201,169,110,0.45)]' : 'border-white/12'}`}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
              <span className="text-sm font-medium text-white/85">Operasyon dosyası</span>
              <span className={`ml-2 font-heading text-lg ${s >= 2 ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}>LO-000</span>
              <span className={`ml-auto rounded-full border border-[color:var(--gold)]/40 px-2.5 py-0.5 text-xs text-[color:var(--gold)] transition-opacity duration-500 ${s >= 3 ? 'opacity-100' : 'opacity-0'}`}>
                Hava · İthalat
              </span>
            </div>

            <div className="relative space-y-2.5 p-5">
              {/* the thread that binds the rows once the file is whole */}
              <span
                aria-hidden
                className={`absolute bottom-7 left-[1.4rem] top-7 w-px origin-top bg-gradient-to-b from-[color:var(--gold)] to-[color:var(--gold)]/20 transition-transform duration-1000 ${
                  linked ? 'scale-y-100' : 'scale-y-0'
                }`}
              />
              <Line label="AWB" on={s >= 4} body={<Status from="Taslak" to="Hazır" flipped={s >= 5} />} />
              <Line label="Manifest" on={s >= 6} body={<Status from="Taslak" to="Hazır" flipped={s >= 6} delay={1100} />} />
              <Line label="Satış faturası" on={s >= 7} body={<Status from="Taslak" to="Oluşturuldu" flipped />} />
              <Line label="Finansal kayıt" on={s >= 8} body={<Status from="—" to="Dosyaya bağlı" flipped />} />
              {s < 4 && (
                <div className="space-y-2.5" aria-hidden>
                  <div className="h-10 rounded-[var(--r-sm)] border border-dashed border-white/10" />
                  <div className="h-10 rounded-[var(--r-sm)] border border-dashed border-white/10" />
                </div>
              )}
            </div>

            <div className={`border-t border-white/10 px-5 py-4 text-center transition-all duration-700 ${linked ? 'opacity-100' : 'opacity-0'}`}>
              <p className="font-heading text-lg text-[color:var(--gold)] sm:text-xl">Tek Dosya. Tek Veri. Tek Platform.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ label, on, body }: { label: string; on: boolean; body: React.ReactNode }) {
  return (
    <div className={`relative ml-4 flex items-center justify-between rounded-[var(--r-sm)] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm ${row(on)}`}>
      <span className="text-white/90">{label}</span>
      {body}
    </div>
  );
}


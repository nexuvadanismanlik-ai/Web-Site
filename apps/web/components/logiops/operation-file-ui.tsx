'use client';

import { useEffect, useState } from 'react';
import { useReducedMotionSafe } from '../motion';

/**
 * A drawing of what LogiOps is built around: one operation file that holds the
 * shipment, its documents, its mail and its invoices together — and it plays.
 *
 * Every few seconds the file works through its own life: the Air Waybill goes
 * from draft to ready and is ticked green, then the manifest, then the sales
 * invoice, then an e-mail is linked to the file, and the timeline on the right
 * ticks each of those off as it happens. It then rests on the finished file
 * and starts over.
 *
 * It is an illustration and says so on its face ("Örnek"): the reference
 * number is a placeholder and nothing in it states a figure, a date or a name.
 * Every row stands for a module the product page lists as available today —
 * documents, invoicing, mail and the timeline.
 *
 * Without script, or with reduced motion, it shows the finished file.
 */
const DONE = 5;
const STEP_MS = 1100;
const REST_MS = 3600;

const DOCS = [
  { name: 'Air Waybill', at: 2 },
  { name: 'Manifest', at: 3 },
  { name: 'Satış faturası', at: 4 },
] as const;

const TIMELINE = [
  { text: 'Dosya açıldı', at: 1 },
  { text: 'Air Waybill hazırlandı', at: 2 },
  { text: 'Manifest hazırlandı', at: 3 },
  { text: 'Satış faturası oluşturuldu', at: 4 },
  { text: 'Mail dosyaya bağlandı', at: 5 },
] as const;

function Tick({ on, className = '' }: { on: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={`h-4 w-4 shrink-0 transition-all duration-500 ${on ? 'scale-100 opacity-100' : 'scale-50 opacity-0'} ${className}`}
    >
      <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.18" />
      <path d="M4.6 8.4l2.3 2.3 4.6-4.9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function State({ ready, from, to }: { ready: boolean; from: string; to: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <Tick on={ready} className="text-emerald-400" />
      <span
        className={`rounded-full px-2 py-0.5 text-xs transition-colors duration-500 ${
          ready ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/8 text-white/55'
        }`}
      >
        {ready ? to : from}
      </span>
    </span>
  );
}

export function OperationFileUi({ className = '' }: { className?: string }) {
  const reduced = useReducedMotionSafe();
  const [step, setStep] = useState(DONE);

  useEffect(() => {
    if (reduced) {
      setStep(DONE);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    let current = 0;
    setStep(0);
    const tick = () => {
      current += 1;
      setStep(current);
      if (current >= DONE) {
        timer = setTimeout(() => {
          current = 0;
          setStep(0);
          timer = setTimeout(tick, 700);
        }, REST_MS);
      } else {
        timer = setTimeout(tick, STEP_MS);
      }
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, [reduced]);

  const whole = step >= DONE;

  return (
    <figure className={`relative ${className}`} aria-label="LogiOps operasyon dosyası arayüzünden örnek çizim">
      <div
        className={`relative overflow-hidden rounded-[var(--r-lg)] border bg-[#101219] text-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] transition-colors duration-700 ${
          whole ? 'border-emerald-400/40' : 'border-white/12'
        }`}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <span className="text-sm font-medium text-white/85">Operasyon dosyası</span>
          <span className="ml-auto rounded-full border border-[color:var(--gold)]/40 px-2.5 py-0.5 text-xs text-[color:var(--gold)]">Örnek</span>
        </div>

        <div className="grid gap-px bg-white/10 sm:grid-cols-[1.1fr_1fr]">
          <div className="space-y-4 bg-[#101219] p-5">
            <div>
              <p className="text-xs text-white/50">Dosya no</p>
              <p className="mt-1 font-heading text-xl text-white">OP-0000</p>
              <p className="mt-1 text-sm text-white/60">Hava taşımacılığı · İhracat</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-white/50">Belgeler</p>
              {DOCS.map((doc) => (
                <div key={doc.name} className="flex items-center justify-between rounded-[var(--r-sm)] border border-white/10 bg-white/[0.03] px-3 py-2 text-sm">
                  <span className="text-white/85">{doc.name}</span>
                  <State ready={step >= doc.at} from="Taslak" to="Hazır" />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-[var(--r-sm)] border border-white/10 bg-white/[0.03] px-3 py-2 text-sm">
              <span className="text-white/85">Dosyaya bağlı mailler</span>
              <State ready={step >= 5} from="Bekliyor" to="Bağlandı" />
            </div>
          </div>

          <div className="bg-[#0d0f15] p-5">
            <p className="text-xs text-white/50">Timeline</p>
            <ol className="relative mt-4 space-y-4 pl-6">
              <span aria-hidden className="absolute bottom-1 left-[0.4375rem] top-1 w-px bg-white/10" />
              <span
                aria-hidden
                className="absolute left-[0.4375rem] top-1 w-px origin-top bg-gradient-to-b from-emerald-400 to-emerald-400/30 transition-transform duration-700 ease-out"
                style={{ bottom: '0.25rem', transform: `scaleY(${Math.min(step, DONE) / DONE})` }}
              />
              {TIMELINE.map((item) => {
                const on = step >= item.at;
                return (
                  <li key={item.text} className={`relative text-sm transition-colors duration-500 ${on ? 'text-white/90' : 'text-white/35'}`}>
                    <span
                      aria-hidden
                      className={`absolute -left-6 top-1.5 h-2 w-2 rounded-full border transition-colors duration-500 ${
                        on ? 'border-emerald-400 bg-emerald-400' : 'border-white/25 bg-[#0d0f15]'
                      }`}
                    />
                    {item.text}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <p className={`border-t border-white/10 px-5 py-3 text-xs transition-colors duration-700 ${whole ? 'text-emerald-300' : 'text-white/45'}`}>
          Tek dosya. Tek veri. Tek platform.
        </p>
      </div>
      <figcaption className="sr-only">
        Bir operasyon dosyasında Air Waybill, manifest ve satış faturasının hazır olduğunu ve maillerin dosyaya bağlandığını gösteren örnek çizim.
      </figcaption>
    </figure>
  );
}

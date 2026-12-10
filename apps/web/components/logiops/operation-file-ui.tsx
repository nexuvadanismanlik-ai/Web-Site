/**
 * A drawing of what LogiOps is built around: one operation file that holds the
 * shipment, its documents, its mail and its invoices together.
 *
 * Drawn in markup rather than shown as a screenshot, so it is sharp at any
 * size, weighs nothing and cannot show a customer's data. It is an
 * illustration and says so on its face ("Örnek"): the reference number is a
 * placeholder, and nothing in it states a figure, a date or a name.
 *
 * Every row stands for a module the product page lists as available today —
 * operations, documents, transport documents, mail, timeline, invoicing. The
 * roadmap items (live integrations and the like) are not drawn here.
 *
 * Static markup. The only motion is a staggered rise on load (CSS, switched
 * off for reduced motion in globals.css).
 */
const DOCS = [
  { name: 'Air Waybill', state: 'Hazır' },
  { name: 'Manifest', state: 'Taslak' },
  { name: 'Satış faturası', state: 'Taslak' },
] as const;

const TIMELINE = ['Dosya açıldı', 'Taşıma belgesi oluşturuldu', 'Satış faturası taslağı hazırlandı'] as const;

export function OperationFileUi({ className = '' }: { className?: string }) {
  return (
    <figure
      className={`relative ${className}`}
      aria-label="LogiOps operasyon dosyası arayüzünden örnek çizim"
    >
      <div className="relative overflow-hidden rounded-[var(--r-lg)] border border-white/12 bg-[#101219] text-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)]">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <span className="text-sm font-medium text-white/85">Operasyon dosyası</span>
          <span className="ml-auto rounded-full border border-[color:var(--gold)]/40 px-2.5 py-0.5 text-xs text-[color:var(--gold)]">
            Örnek
          </span>
        </div>

        <div className="grid gap-px bg-white/10 sm:grid-cols-[1.1fr_1fr]">
          {/* left: the file */}
          <div className="space-y-4 bg-[#101219] p-5">
            <div className="opfile-row" style={{ animationDelay: '0.1s' }}>
              <p className="text-xs text-white/50">Dosya no</p>
              <p className="mt-1 font-heading text-xl text-white">OP-0000</p>
              <p className="mt-1 text-sm text-white/60">Hava taşımacılığı · İhracat</p>
            </div>

            <div className="opfile-row space-y-2" style={{ animationDelay: '0.25s' }}>
              <p className="text-xs text-white/50">Belgeler</p>
              {DOCS.map((doc) => (
                <div
                  key={doc.name}
                  className="flex items-center justify-between rounded-[var(--r-sm)] border border-white/10 bg-white/[0.03] px-3 py-2 text-sm"
                >
                  <span className="text-white/85">{doc.name}</span>
                  <span
                    className={
                      doc.state === 'Hazır'
                        ? 'rounded-full bg-[color:var(--gold)]/15 px-2 py-0.5 text-xs text-[color:var(--gold)]'
                        : 'rounded-full bg-white/8 px-2 py-0.5 text-xs text-white/55'
                    }
                  >
                    {doc.state}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="opfile-row flex items-center justify-between rounded-[var(--r-sm)] border border-white/10 bg-white/[0.03] px-3 py-2 text-sm"
              style={{ animationDelay: '0.4s' }}
            >
              <span className="text-white/85">Dosyaya bağlı mailler</span>
              <span className="text-xs text-white/50">Dosyanın içinde</span>
            </div>
          </div>

          {/* right: the timeline */}
          <div className="bg-[#0d0f15] p-5">
            <p className="text-xs text-white/50">Timeline</p>
            <ol className="relative mt-4 space-y-5 pl-6">
              <span
                aria-hidden
                className="opfile-line absolute bottom-1 left-[0.4375rem] top-1 w-px origin-top bg-gradient-to-b from-[color:var(--gold)] to-white/10"
              />
              {TIMELINE.map((item, i) => (
                <li
                  key={item}
                  className="opfile-row relative text-sm text-white/80"
                  style={{ animationDelay: `${0.35 + i * 0.18}s` }}
                >
                  <span
                    aria-hidden
                    className="absolute -left-6 top-1.5 h-2 w-2 rounded-full border border-[color:var(--gold)] bg-[#0d0f15]"
                  />
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="border-t border-white/10 px-5 py-3 text-xs text-white/45">
          Tek dosya. Tek veri. Tek platform.
        </p>
      </div>
      <figcaption className="sr-only">
        Bir operasyon dosyasında belgelerin, maillerin ve zaman çizelgesinin birlikte durduğunu gösteren örnek çizim.
      </figcaption>
    </figure>
  );
}

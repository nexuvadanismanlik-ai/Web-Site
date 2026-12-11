/**
 * Ravena, drawn: the shape of what it is meant to bring together.
 *
 * A concept illustration, not a screenshot — Ravena is in development and
 * there is no product interface to show yet. It sketches the pieces named in
 * the brief: a business's own website, an appointment calendar, a management
 * panel, automatic e-mail, and the SEO groundwork under the site. It carries
 * no patient or customer data, no figures and no feature claims beyond those
 * names, and it is labelled "Konsept görünüm" on its face.
 *
 * Static markup; the section that holds it brings it in on scroll.
 */
const DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'] as const;
// Which hour-slots carry an appointment block, per day. Purely illustrative.
const BLOCKS: Record<number, number[]> = { 0: [1, 3], 1: [0, 2, 4], 2: [1], 3: [2, 3], 4: [0, 4] };

export function RavenaUi({ className = '' }: { className?: string }) {
  return (
    <figure className={`relative ${className}`} aria-label="Ravena konsept görünümü">
      <div className="relative overflow-hidden rounded-[var(--r-lg)] border border-overlay/10 bg-[#f6f3ec] shadow-[0_40px_80px_-40px_rgba(20,24,36,0.45)]">
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-black/10 bg-white/70 px-4 py-3">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full bg-black/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-black/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-black/15" />
          </span>
          <span className="rounded-full bg-black/5 px-3 py-1 text-xs text-black/50">klinik web sitesi</span>
          <span className="ml-auto rounded-full border border-black/15 px-2.5 py-0.5 text-xs text-black/55">Konsept görünüm</span>
        </div>

        <div className="grid gap-px bg-black/10 md:grid-cols-[1.05fr_1fr]">
          {/* the business's website */}
          <div className="space-y-3 bg-[#f6f3ec] p-5">
            <p className="text-xs text-black/45">İşletme web sitesi</p>
            <div className="h-24 rounded-[var(--r-sm)] bg-gradient-to-br from-[#d9e3ea] to-[#eef2f4]" aria-hidden />
            <div className="space-y-2" aria-hidden>
              <div className="h-3 w-3/4 rounded bg-black/15" />
              <div className="h-3 w-1/2 rounded bg-black/10" />
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full bg-[#1a2030] px-3 py-1 text-xs text-white">Randevu al</span>
              <span className="rounded-full border border-black/15 px-3 py-1 text-xs text-black/60">SEO altyapısı</span>
            </div>
          </div>

          {/* management: appointment calendar */}
          <div className="bg-[#fbfaf7] p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-black/45">Yönetim paneli · Randevu takvimi</p>
              <span className="rounded-full bg-[color:var(--gold)]/20 px-2 py-0.5 text-[11px] text-black/60">Otomatik e-posta</span>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-1.5" aria-hidden>
              {DAYS.map((d, di) => (
                <div key={d} className="space-y-1.5">
                  <p className="text-center text-[11px] text-black/40">{d}</p>
                  {[0, 1, 2, 3, 4].map((slot) => (
                    <div
                      key={slot}
                      className={`h-6 rounded ${BLOCKS[di]?.includes(slot) ? 'bg-[#1a2030]/85' : 'bg-black/[0.05]'}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="border-t border-black/10 bg-white/60 px-5 py-3 text-xs text-black/50">
          Web sitesi, randevu, yönetim ve otomatik e-posta — tek çözüm yaklaşımı altında.
        </p>
      </div>
      <figcaption className="sr-only">
        Ravena’nın bir araya getirmeyi hedeflediği parçaları gösteren konsept çizim: işletme web sitesi, randevu takvimi ve yönetim paneli.
      </figcaption>
    </figure>
  );
}

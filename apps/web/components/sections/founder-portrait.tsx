import { FOUNDER_PORTRAIT } from '../../lib/verified-facts';

/**
 * The founder's portrait frame.
 *
 * Shows the photograph once one is supplied (see FOUNDER_PORTRAIT); until
 * then it draws a monogram inside the same frame, so the layout is final and
 * only the picture is missing. It never substitutes a stock photograph.
 */
export function FounderPortrait({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-[var(--r-xl)] border border-[color:var(--gold)]/35 bg-[#10131b] ${className}`}
    >
      {FOUNDER_PORTRAIT ? (
        <img src={FOUNDER_PORTRAIT} alt="Arda Sarısaç, Nexuva kurucusu" className="h-full w-full object-cover" />
      ) : (
        <div aria-hidden className="flex h-full w-full items-center justify-center bg-[radial-gradient(closest-side,rgba(201,169,110,0.22),transparent)]">
          <span className="font-heading text-[7rem] leading-none text-[color:var(--gold)]/90 sm:text-[9rem]">AS</span>
        </div>
      )}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
    </div>
  );
}

import type { ReferenceItem, SectionMeta } from '@nexuva/types';
import { t } from '../../lib/i18n';
import { REFERENCE_LOGOS, logoKey } from '../../lib/reference-logos';
import { Stagger, StaggerItem } from '../motion';
import { SectionHeading } from './section-heading';

/**
 * Clients as a logo wall: one even grid of equal tiles.
 *
 * A moving strip of cards made six real clients read as filler, and a list of
 * names with hover pictures asked the reader to hunt for them. A wall puts
 * every client in view at once, at the same weight, which is how a studio
 * shows who it works with.
 *
 * Each tile shows the client's mark when one exists (uploaded in the panel, or
 * supplied as a file in `public/references`) and otherwise sets the name as a
 * wordmark, so a client can be listed the day they are won and the wall never
 * shows a grey placeholder box. Marks are greyed until hovered, so a row of
 * mismatched brand colours does not compete with the page.
 */
export function References({
  meta,
  references,
  hideHeading = false,
}: {
  meta: SectionMeta;
  references: ReferenceItem[];
  hideHeading?: boolean;
}) {
  if (references.length === 0) return null;

  return (
    <section id="references" className={hideHeading ? 'py-8' : 'section'}>
      <div className="container-x">
        {!hideHeading && <SectionHeading meta={meta} basePath="referencesMeta" />}
        <Stagger
          className={`grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 ${hideHeading ? '' : 'mt-12'}`}
          gap={0.05}
        >
          {references.map((item, index) => {
            const logo = item.logoUrl || REFERENCE_LOGOS[logoKey(item.name)] || '';
            const category = t(item.category);
            const href = item.website?.trim();
            const Tile = href ? 'a' : 'div';

            return (
              <StaggerItem key={`${item.name}-${index}`}>
                <Tile
                  {...(href ? { href, target: '_blank', rel: 'noreferrer noopener' } : {})}
                  className="group flex h-full min-h-[8.5rem] flex-col items-center justify-center gap-3 rounded-2xl border border-overlay/10 bg-card px-5 py-7 text-center transition duration-300 hover:-translate-y-0.5 hover:border-overlay/25 hover:shadow-card"
                >
                  {logo ? (
                    <img
                      src={logo}
                      alt={item.name}
                      loading="lazy"
                      className="h-12 w-auto max-w-[80%] object-contain opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  ) : (
                    <span
                      className="font-heading text-xl font-semibold leading-tight text-fg sm:text-2xl"
                      data-edit={`references.${index}.name`}
                    >
                      {item.name}
                    </span>
                  )}
                  {category && (
                    <span
                      className="text-xs text-faint"
                      data-edit={`references.${index}.category`}
                    >
                      {category}
                    </span>
                  )}
                </Tile>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

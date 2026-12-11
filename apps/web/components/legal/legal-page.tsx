import type { ReactNode } from 'react';

/** A legal text: numbered sections in a readable measure, with the date it was last revised. */
export function LegalSections({
  updated,
  sections,
}: {
  updated: string;
  sections: { title: string; body: ReactNode }[];
}) {
  return (
    <section className="section pt-0">
      <div className="container-x">
        <div className="prose-measure space-y-10 text-base leading-relaxed">
          <p className="text-sm text-muted">Son güncelleme: {updated}</p>
          {sections.map((s, i) => (
            <div key={s.title} className="space-y-3">
              <h2 className="display-3 text-fg">
                {i + 1}. {s.title}
              </h2>
              <div className="space-y-3 text-muted">{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

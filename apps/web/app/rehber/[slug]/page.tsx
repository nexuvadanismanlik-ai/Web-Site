import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMetadata, serializeJsonLd } from '../../../lib/seo';
import { absoluteUrl } from '../../../lib/origin';
import { GUIDES, guideBySlug, guidePath } from '../../../lib/guides';
import { PageHero } from '../../../components/sections/page-hero';

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const guide = guideBySlug(params.slug);
  if (!guide) return {};
  return pageMetadata({
    path: guidePath(guide.slug),
    title: guide.title,
    description: guide.description,
  });
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = guideBySlug(params.slug);
  if (!guide) notFound();

  const url = absoluteUrl(guidePath(guide.slug));
  const home = absoluteUrl('/');
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        inLanguage: 'tr-TR',
        ...(url ? { mainEntityOfPage: url, url } : {}),
        author: { '@id': `${home}#organization` },
        publisher: { '@id': `${home}#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: home },
          { '@type': 'ListItem', position: 2, name: 'Rehber', item: absoluteUrl('/rehber') },
          { '@type': 'ListItem', position: 3, name: guide.title, ...(url ? { item: url } : {}) },
        ],
      },
    ],
  };

  const related = (guide.related ?? []).map(guideBySlug).filter((g) => g !== undefined);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }} />
      <PageHero
        breadcrumbs={[
          { label: 'Rehber', href: '/rehber' },
          { label: guide.title, href: guidePath(guide.slug) },
        ]}
        badge="Rehber"
        title={guide.title}
      />
      <article className="section pt-0">
        <div className="container-x">
          <div className="prose-measure space-y-8 text-base">
            <p className="text-fg text-lg">{guide.answer}</p>
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="display-3 text-fg">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-muted">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="text-muted list-disc space-y-1 pl-5">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="border-overlay/10 bg-card rounded-[var(--r-md)] border p-6">
              {guide.cta === 'logiops' ? (
                <p className="text-fg">
                  LogiOps hakkında daha fazlası için{' '}
                  <Link href="/logiops" className="underline underline-offset-2">
                    LogiOps sayfasına
                  </Link>{' '}
                  göz atabilir veya{' '}
                  <Link href="/contact" className="underline underline-offset-2">
                    bize yazabilirsiniz
                  </Link>
                  .
                </p>
              ) : (
                <p className="text-fg">
                  İşletmenizin web sitesi, reklam ve ölçüm çalışmaları için{' '}
                  <Link href="/contact" className="underline underline-offset-2">
                    bizimle iletişime geçin
                  </Link>
                  .
                </p>
              )}
            </div>

            {related.length > 0 && (
              <div>
                <h2 className="display-3 text-fg">İlgili rehberler</h2>
                <ul className="mt-3 space-y-2">
                  {related.map((g) => (
                    <li key={g.slug}>
                      <Link href={guidePath(g.slug)} className="text-muted underline underline-offset-2">
                        {g.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
}

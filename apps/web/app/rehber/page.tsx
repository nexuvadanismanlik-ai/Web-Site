import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '../../lib/seo';
import { GUIDES, guidePath } from '../../lib/guides';
import { PageHero } from '../../components/sections/page-hero';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: '/rehber',
    title: 'Rehber: AWB, CMR, BL ve Lojistik Yazılımı',
    description:
      'AWB, CMR, BL, freight forwarder ve lojistik yazılımı seçimi üzerine kısa ve açık rehberler. Nexuva LogiOps ekibinden.',
  });
}

export default function GuideIndex() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Rehber', href: '/rehber' }]}
        badge="Rehber"
        title="Dış ticaret ve dijital büyüme rehberi"
        subtitle="Sık sorulan terimler ve kararlar için kısa, açık açıklamalar."
      />
      <section className="section pt-0">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-2">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={guidePath(guide.slug)}
                  className="border-overlay/10 bg-card block h-full rounded-[var(--r-md)] border p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <h2 className="text-fg text-lg font-semibold">{guide.title}</h2>
                  <p className="text-muted mt-2 text-sm">{guide.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

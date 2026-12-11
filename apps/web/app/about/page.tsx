import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getSiteContent } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';
import { PageHero } from '../../components/sections/page-hero';
import { Process } from '../../components/sections/process';
import { FounderTeaser } from '../../components/sections/founder-teaser';
import { Cta } from '../../components/sections/cta';
import { Reveal, Stagger, StaggerItem } from '../../components/motion';

/**
 * Hakkımızda: what Nexuva is, what it builds and what it does not.
 *
 * Nexuva is a technology and business-solutions company with two products of
 * its own. It does not manage advertising (no Google Ads, no Meta ads). The
 * corporate website, landing page and SEO work is part of Ravena — it is
 * stated that way here so that readers and search engines get the same
 * picture the rest of the site gives.
 */
export const metadata: Metadata = pageMetadata({
  path: '/about',
  title: 'Hakkımızda',
  description:
    'Nexuva, 2022’den beri faaliyet gösteren, kendi teknoloji ürünlerini geliştiren bir teknoloji ve iş çözümleri şirketidir. Ürünleri LogiOps ve Ravena’dır.',
});

const PRODUCTS = [
  {
    name: 'LogiOps',
    status: 'Kullanımda',
    href: '/logiops',
    cta: 'LogiOps’u inceleyin',
    text: 'Lojistik ve dış ticaret operasyonlarını, belgeleri ve finansal süreçleri tek operasyon dosyasında yöneten SaaS platformu.',
  },
  {
    name: 'Ravena',
    status: 'Geliştirme aşamasında',
    href: '/#ravena',
    cta: 'Ravena’yı inceleyin',
    text: 'Kurumsal web sitesi, landing page, SEO optimizasyonu, yönetim paneli ve otomasyonu tek çözümde toplamayı hedefleyen ürün. İlk aşamada diş klinikleri ve randevu odaklı işletmeler için.',
  },
] as const;

const PRINCIPLES = [
  { title: 'Önce süreç', text: 'Bir işletmenin işini nasıl yürüttüğünü anlamadan çözüm kurmayız.' },
  { title: 'Kendi ürünümüz', text: 'Hizmet satmak yerine, uzun vadeli kullanılacak ürünler geliştiririz.' },
  { title: 'Net kapsam', text: 'Yapmadığımız işi yapıyormuş gibi göstermeyiz. Reklam yönetimi yapmıyoruz.' },
] as const;

export default async function AboutPage() {
  const content = await getSiteContent();
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Hakkımızda', href: '/about' }]}
        badge="Nexuva"
        title="Kendi teknolojisini geliştiren bir şirket."
        subtitle="Nexuva, 2022’den beri faaliyet gösteren; kendi teknoloji ürünlerini geliştiren ve işletmelere yönelik teknoloji ve iş çözümleri sunan bir şirkettir."
      />

      <section className="section pt-0">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {PRODUCTS.map((p) => (
            <Reveal key={p.name}>
              <article className="card-surface flex h-full flex-col rounded-[var(--r-xl)] p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="display-3 text-fg">{p.name}</h2>
                  <span className="rounded-full border border-[color:var(--gold)]/60 px-3 py-1 text-xs text-fg">{p.status}</span>
                </div>
                <p className="mt-4 flex-1 text-base leading-relaxed text-muted">{p.text}</p>
                <Link
                  href={p.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75"
                >
                  {p.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x">
          <Stagger className="grid gap-10 border-t border-overlay/10 pt-12 md:grid-cols-3 md:gap-8" gap={0.1}>
            {PRINCIPLES.map((p) => (
              <StaggerItem key={p.title}>
                <div className="rule-gold w-12" aria-hidden />
                <h3 className="mt-5 font-heading text-xl text-fg">{p.title}</h3>
                <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-muted">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Process meta={content.processMeta} steps={content.process} />
      <FounderTeaser />
      <Cta cta={content.cta} />
    </>
  );
}

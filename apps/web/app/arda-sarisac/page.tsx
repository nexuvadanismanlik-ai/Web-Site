import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata, serializeJsonLd } from '../../lib/seo';
import { absoluteUrl } from '../../lib/origin';
import { FOUNDER_LINKEDIN_URL as LINKEDIN_URL } from '../../lib/verified-facts';
import { PageHero } from '../../components/sections/page-hero';
import { Reveal, Stagger, StaggerItem } from '../../components/motion';
import { Cta } from '../../components/sections/cta';
import { getSiteContent } from '../../lib/content';

/**
 * The founder's page.
 *
 * Only what has been confirmed is written here: that he founded Nexuva, the
 * fields he works in, and what Nexuva builds. No schooling, titles, awards,
 * client names or years of experience appear, because none has been verified,
 * and a biography with an invented line is worse than a short one. Add a fact
 * here only after the owner confirms it.
 *
 * The portrait is a monogram until a photograph is supplied.
 */
const TITLE = 'Arda Sarısaç | Nexuva Kurucusu';
const DESCRIPTION =
  'Arda Sarısaç, Nexuva’nın kurucusudur. Teknoloji ve iş geliştirme alanında; SaaS ve ERP çözümleri, ' +
  'lojistik ve dış ticaret teknolojileri ile dijital dönüşüm üzerine çalışır.';
const POSITIONING = 'Founder at Nexuva | Technology & Business Development | SaaS & ERP Solutions';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ path: '/arda-sarisac', title: TITLE, absoluteTitle: true, description: DESCRIPTION });
}

const AREAS = [
  { title: 'SaaS ve ERP çözümleri', text: 'İş süreçlerini tek platformda toplayan yazılımlar.' },
  { title: 'Lojistik ve dış ticaret teknolojisi', text: 'Operasyon, belge ve finans süreçlerini birleştiren LogiOps.' },
  { title: 'Dijital dönüşüm', text: 'Dağınık çalışan işletmelerin süreçlerini dijitale taşımak.' },
  { title: 'Web platformu ve otomasyon', text: 'Sektöre özel web siteleri, otomatik e-postalar ve yapay zekâ destekli süreç otomasyonu: Ravena.' },
] as const;

export default async function FounderPage() {
  const content = await getSiteContent();
  const url = absoluteUrl('/arda-sarisac');
  const home = absoluteUrl('/');
  const email = 'arda@nexuva.tr';

  const person = {
    '@type': 'Person',
    '@id': `${url}#person`,
    name: 'Arda Sarısaç',
    jobTitle: 'Kurucu',
    description: DESCRIPTION,
    url,
    email,
    worksFor: { '@id': `${home}#organization` },
    knowsAbout: ['SaaS', 'ERP', 'Lojistik teknolojisi', 'Dijital dönüşüm', 'Web platformları', 'İş süreçleri otomasyonu'],
    ...(LINKEDIN_URL ? { sameAs: [LINKEDIN_URL] } : {}),
  };

  const schema = url
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfilePage',
            '@id': `${url}#profile`,
            url,
            name: TITLE,
            inLanguage: 'tr-TR',
            isPartOf: { '@id': `${home}#website` },
            mainEntity: { '@id': `${url}#person` },
          },
          person,
        ],
      }
    : null;

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Arda Sarısaç', href: '/arda-sarisac' }]}
        badge="Nexuva kurucusu"
        title="Arda Sarısaç"
        subtitle={POSITIONING}
      />

      <section className="pb-8">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <Reveal>
            <aside className="card-surface rounded-[var(--r-xl)] p-8 lg:sticky lg:top-28 lg:self-start">
              <div
                aria-hidden
                className="flex aspect-[4/5] items-center justify-center rounded-[var(--r-lg)] border border-[color:var(--gold)]/40 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--gold)_14%,transparent),transparent)] font-heading text-7xl text-[color:var(--gold)]"
              >
                AS
              </div>
              <p className="mt-6 font-heading text-xl text-fg">Arda Sarısaç</p>
              <p className="mt-1 text-sm text-muted">Kurucu, Nexuva</p>
              <div className="rule-gold mt-6 w-16" />
              <ul className="mt-6 space-y-3 text-sm">
                {LINKEDIN_URL && (
                  <li>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer me"
                      data-cta="founder-linkedin"
                      className="inline-flex items-center gap-2 font-medium text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75"
                    >
                      LinkedIn profili
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={`mailto:${email}`}
                    data-cta="founder-mail"
                    className="font-medium text-fg underline decoration-[color:var(--gold)] underline-offset-[6px] hover:opacity-75"
                  >
                    {email}
                  </a>
                </li>
                <li>
                  <Link href="/" className="text-muted underline-offset-[6px] hover:underline">
                    nexuva.tr
                  </Link>
                </li>
              </ul>
            </aside>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="display-2 text-fg">Nexuva’nın kurucusu.</h2>
            </Reveal>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <Reveal delay={0.05}>
                <p>
                  Arda Sarısaç, 2022’den beri faaliyet gösteren{' '}
                  <Link href="/" className="text-fg underline decoration-[color:var(--gold)] underline-offset-4">
                    Nexuva
                  </Link>
                  ’nın kurucusudur. Teknoloji ve iş geliştirme alanında çalışır; odağında iş süreçlerini daha
                  verimli hâle getiren SaaS ve ERP çözümleri vardır.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Lojistik ve dış ticaret süreçlerine yönelik teknoloji geliştirir. Bu çalışmanın ürünü,
                  Nexuva’nın geliştirdiği{' '}
                  <Link href="/logiops" className="text-fg underline decoration-[color:var(--gold)] underline-offset-4">
                    LogiOps
                  </Link>{' '}
                  platformudur: operasyon, belge, mail ve fatura süreçlerini tek operasyon dosyasında birleştirir.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  Nexuva çatısı altında{' '}
                  <Link href="/#urunler" className="text-fg underline decoration-[color:var(--gold)] underline-offset-4">
                    Ravena
                  </Link>{' '}
                  platformu da geliştirilir: belirli sektörler için web siteleri üretir ve yönetir, otomatik
                  e-postalar gönderir. Yapay zekâ destekli süreç otomasyonu ve dijital dönüşüm danışmanlığı da
                  çalışma alanlarındandır. Ortak yaklaşım aynıdır: dağınık çalışan bir işi, ölçülebilir ve
                  yönetilebilir bir sürece çevirmek.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <h2 className="font-heading mt-14 text-2xl text-fg sm:text-3xl">Çalışma alanları</h2>
            </Reveal>
            <Stagger className="mt-6 grid gap-4 sm:grid-cols-2" gap={0.08}>
              {AREAS.map((area) => (
                <StaggerItem key={area.title}>
                  <div className="card-surface h-full rounded-[var(--r-lg)] p-6">
                    <h3 className="font-heading text-lg text-fg">{area.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{area.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1}>
              <h2 className="font-heading mt-14 text-2xl text-fg sm:text-3xl">Nexuva ürünleri</h2>
              <ul className="mt-5 space-y-3 text-base text-muted">
                <li>
                  <Link href="/logiops" className="font-medium text-fg underline decoration-[color:var(--gold)] underline-offset-4">
                    LogiOps
                  </Link>{' '}
                  — lojistik ve dış ticaret operasyon yönetimi SaaS platformu.
                </li>
                <li>
                  <Link href="/#urunler" className="font-medium text-fg underline decoration-[color:var(--gold)] underline-offset-4">
                    Ravena
                  </Link>{' '}
                  — belirli sektörler için web siteleri üreten, yöneten ve otomatik e-posta gönderen platform.
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <Cta cta={content.cta} />

      {schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      )}
    </>
  );
}

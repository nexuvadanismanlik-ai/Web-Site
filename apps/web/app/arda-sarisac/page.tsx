import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata, serializeJsonLd } from '../../lib/seo';
import { absoluteUrl } from '../../lib/origin';
import { FOUNDER_LINKEDIN_URL as LINKEDIN_URL } from '../../lib/verified-facts';
import { PageHero } from '../../components/sections/page-hero';
import { Reveal, Stagger, StaggerItem } from '../../components/motion';
import { Cta } from '../../components/sections/cta';
import { FounderPortrait } from '../../components/sections/founder-portrait';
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
const TITLE = 'Arda Sarısaç | Girişimci, Nexuva Kurucusu';
const DESCRIPTION =
  'Arda Sarısaç, girişimci ve Nexuva’nın kurucusudur. Kendi teknoloji ürünlerini geliştirir; ' +
  'lojistik ve dış ticaret teknolojileri, SaaS ve ERP çözümleri ile dijital dönüşüm üzerine çalışır; reklamcılık ve lojistik sektörlerinde deneyim sahibidir.';
const POSITIONING = 'Founder at Nexuva | Entrepreneur | Technology & Business Development | SaaS & ERP Solutions';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ path: '/arda-sarisac', title: TITLE, absoluteTitle: true, description: DESCRIPTION });
}

const EXPERIENCE = [
  { title: 'Girişimcilik', text: 'Daha önce farklı girişimlerde bulundu; fikirleri hayata geçirmenin pratik tarafını bu girişimlerde öğrendi.' },
  { title: 'Reklamcılık', text: 'Daha önce reklamcılık alanında hizmet verdi; Arvens gibi markalarla çalıştı.' },
  { title: 'Lojistik', text: 'Lojistik sektöründe Uğur Lojistik ve Scorpius Global Lojistik gibi firmalarda çalıştı; sektörün günlük operasyonunu içeriden gördü.' },
  { title: 'Gümrük', text: 'Kızılkaya Gümrük Müşavirliği’nde staj yaptı; dış ticaret ve gümrük süreçlerini yakından tanıdı.' },
] as const;

const AREAS = [
  { title: 'Girişimcilik', text: 'Bir fikri ürüne, ürünü sürdürülebilir bir iş modeline dönüştürmeye odaklanır.' },
  { title: 'Ürün geliştirme ve yeni iş modelleri', text: 'Farklı sektörlerdeki iş modellerini inceler; bunlardan kendi ürünlerini çıkarır.' },
  { title: 'Lojistik ve dış ticaret', text: 'Sektörün operasyonel ihtiyaçlarını yakından tanır; LogiOps bu bilgiyle geliştirilmektedir.' },
  { title: 'Fikirden uygulanabilir çözüme', text: 'Teknolojiyi, işletmenin günlük işleyişinde karşılığı olan çözümlere çevirmeyi hedefler.' },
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
    jobTitle: 'Girişimci, Nexuva Kurucusu',
    description: DESCRIPTION,
    url,
    email,
    worksFor: { '@id': `${home}#organization` },
    knowsAbout: ['SaaS', 'ERP', 'Lojistik teknolojisi', 'Dijital dönüşüm', 'Lojistik ve dış ticaret', 'Gümrük süreçleri', 'Girişimcilik', 'Ürün geliştirme', 'İş süreçleri otomasyonu'],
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
        badge="Girişimci · Nexuva kurucusu"
        title="Arda Sarısaç"
        subtitle={POSITIONING}
      />

      <section className="pb-8">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <Reveal>
            <aside className="card-surface rounded-[var(--r-xl)] p-8 lg:sticky lg:top-28 lg:self-start">
              <FounderPortrait />
              <p className="mt-6 font-heading text-xl text-fg">Arda Sarısaç</p>
              <p className="mt-1 text-sm text-muted">Girişimci, Nexuva kurucusu</p>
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
              <h2 className="display-2 text-fg">Fikirleri ürüne dönüştüren bir girişimci.</h2>
            </Reveal>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <Reveal delay={0.05}>
                <p>
                  Arda Sarısaç bir girişimci. 2022’den beri faaliyet gösteren{' '}
                  <Link href="/" className="text-fg underline decoration-[color:var(--gold)] underline-offset-4">Nexuva</Link>
                  ’yı kurdu; teknoloji ve iş geliştirme perspektifiyle kendi ürünlerini geliştiriyor ve farklı sektörlerdeki iş modellerini inceliyor.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Lojistik ve dış ticaret sektörünün operasyonel ihtiyaçlarını yakından tanıyor. Bu bilgi,{' '}
                  <Link href="/logiops" className="text-fg underline decoration-[color:var(--gold)] underline-offset-4">LogiOps</Link>
                  ’un temelini oluşturuyor: operasyon, belge ve finans süreçlerini tek operasyon dosyasında birleştiren bir platform.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  İkinci ürünü{' '}
                  <Link href="/#ravena" className="text-fg underline decoration-[color:var(--gold)] underline-offset-4">Ravena</Link>
                  , işletmelerin dijital ihtiyaçlarını tek çözüm yaklaşımı altında bir araya getirmeyi hedefliyor ve şu anda geliştirme aşamasında. Ortak çizgi aynı: bir fikri, işletmenin gerçekten kullanabileceği bir çözüme çevirmek.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <h2 className="font-heading mt-14 text-2xl text-fg sm:text-3xl">Yaklaşımı</h2>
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
              <h2 className="font-heading mt-14 text-2xl text-fg sm:text-3xl">Deneyim</h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">
                Nexuva’dan önce de farklı alanlarda çalıştı; bugünkü ürünlerin arkasındaki birikim bu yoldan geliyor.
              </p>
            </Reveal>
            <Stagger className="mt-6 grid gap-4 sm:grid-cols-2" gap={0.08}>
              {EXPERIENCE.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="card-surface h-full rounded-[var(--r-lg)] p-6">
                    <h3 className="font-heading text-lg text-fg">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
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
                  <Link href="/#ravena" className="font-medium text-fg underline decoration-[color:var(--gold)] underline-offset-4">
                    Ravena
                  </Link>{' '}
                  — kurumsal web sitesi, landing page ve SEO optimizasyonunu içinde barındıran, geliştirme aşamasındaki ürün.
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

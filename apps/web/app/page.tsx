import { publicContact } from '../lib/verified-facts';
import { LEAD_BUDGET_BANDS } from '@nexuva/shared';
import type { Metadata } from 'next';
import { pageMetadata } from '../lib/seo';
import { absoluteUrl } from '../lib/origin';
import { HOME_FAQ } from '../lib/home-faq';
import { Faq } from '../components/faq';
import { getSiteContent } from '../lib/content';
import { getUi } from '../lib/i18n';
import { Hero } from '../components/sections/hero';
import { LogosMarquee } from '../components/sections/logos';
import { Process } from '../components/sections/process';
import { Contact } from '../components/sections/contact';
import { Statement } from '../components/sections/statement';
import { Products } from '../components/sections/products';
import { Solutions } from '../components/sections/solutions';
import { References } from '../components/sections/references';
import { FounderTeaser } from '../components/sections/founder-teaser';

/**
 * What the home page says in search results.
 *
 * Set here rather than read from the panel: the panel still held the old
 * "Google Ads ve SEO Ajansı" title, which is what Google showed. Nexuva is a
 * software company with a product (LogiOps) and a marketing practice, in that
 * order of weight, and the title says so.
 */
const HOME_TITLE = 'Nexuva | Teknoloji ve İş Çözümleri Şirketi: LogiOps ve Ravena';
const HOME_DESCRIPTION =
  'Nexuva, kendi teknoloji ürünlerini geliştiren bir teknoloji ve iş çözümleri şirketidir. ' +
  'Lojistik ve dış ticaret için LogiOps’u geliştirir; Ravena geliştirme aşamasındadır.';

/**
 * The line under the headline. The panel's copy still describes an ad agency;
 * this is the company as it is described everywhere else on the site.
 */
const HERO_SUBTITLE =
  'LogiOps ve Ravena platformlarını geliştiriyoruz; yazılım, otomasyon ve dijital dönüşüm ' +
  'danışmanlığıyla işletmelerin süreçlerini daha verimli hâle getiriyoruz.';

/** The home page's own metadata; the canonical is the deployment's origin. */
export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const seo = content.seo;
  return pageMetadata({
    path: '/',
    absoluteTitle: true,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    socialTitle: HOME_TITLE,
    image: seo?.ogImage?.trim() || undefined,
  });
}

export default async function HomePage() {
  const content = await getSiteContent();
  const ui = getUi(content.uiText);

  return (
    <>
      <Hero hero={{ ...content.hero, subtitle: { ...content.hero.subtitle, tr: HERO_SUBTITLE } }} />
      {content.logos.length > 0 && <LogosMarquee logos={content.logos} label={ui.trustedBy} />}
      <Statement />
      <Products />
      <Solutions />
      <Process meta={content.processMeta} steps={content.process} />
      <References
        meta={{
          badge: { tr: 'Referanslar', en: 'References' },
          title: { tr: 'Birlikte çalıştığımız firmalar', en: 'Companies we work with' },
          subtitle: { tr: '', en: '' },
        }}
        references={content.references}
      />
      <FounderTeaser />
      <Faq items={HOME_FAQ} pageUrl={absoluteUrl('/') || undefined} />
      <Contact
        contact={publicContact(content.contact)}
        services={['LogiOps', 'Ravena', 'Yazılım ve otomasyon', 'Danışmanlık', 'Diğer']}
        budgets={[...LEAD_BUDGET_BANDS]}
        uiText={content.uiText}
        integrations={content.integrations}
      />
    </>
  );
}

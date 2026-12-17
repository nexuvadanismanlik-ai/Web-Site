import type { SiteContent } from '@nexuva/types';
import { BRAND_DEFINITION } from './brand-identity';
import type { ProcessStep } from '@nexuva/types';
import { COMPANY, SOCIAL } from './verified-facts';

/**
 * What the site will not repeat from the panel, whatever the panel holds.
 *
 * The content database still carries seeded claims that were never verified
 * ("120+ brands", "8+ years", "Türkiye's leading brands", an example phone
 * number, a Levent address). The database is not edited from the website, so
 * the claims are removed here, on the server, before any page, footer, JSON-LD
 * block or llms.txt sees them. When the panel is corrected these rules simply
 * stop matching.
 */
export const UNVERIFIED_CLAIMS: readonly RegExp[] = [
  /\b120\s*\+/,
  /120['’]?\s*den fazla/i,
  /\b8\s*\+\s*(yıl|years?)/i,
  /öncü marka/i,
  /leading brands/i,
  /555\s?0100/,
  /Levent/i,
  /34330/,
  /holding/i,
];

type Localized = { tr?: string; en?: string } | undefined;

function hasClaim(value: Localized | string): boolean {
  if (!value) return false;
  const texts = typeof value === 'string' ? [value] : [value.tr ?? '', value.en ?? ''];
  return texts.some((text) => UNVERIFIED_CLAIMS.some((re) => re.test(text)));
}

const ADDRESS = { tr: COMPANY.address, en: 'Beylikdüzü, Istanbul' };
const DEFINITION = { tr: BRAND_DEFINITION, en: BRAND_DEFINITION };

const L = (tr: string) => ({ tr, en: tr });

/**
 * Nexuva is a technology and business-solutions company that builds its own
 * products (owner brief, 11.12.2026). The panel still describes an ad agency:
 * its services list carries Google Ads, Meta Ads, SEO, landing pages and
 * brand consultancy, none of which is offered as a separate service any more.
 * They are removed here rather than edited in the database, and the panel's
 * references and testimonials are withheld until each one is confirmed as real
 * and cleared for publication.
 */
const CONFIRMED_REFERENCES = new Set(['scorpius global lojistik']);

const FOUR_STEPS: ProcessStep[] = [
  { id: 'step-discover', icon: 'search', title: L('Keşif ve ihtiyaç analizi'), description: L('İşin gerçek ihtiyacını ve mevcut süreci birlikte netleştiririz.') },
  { id: 'step-design', icon: 'compass', title: L('Çözüm ve strateji tasarımı'), description: L('Kapsamı, mimariyi ve yol haritasını belirleriz.') },
  { id: 'step-build', icon: 'code', title: L('Geliştirme ve test'), description: L('Çözümü geliştirir, canlıya çıkmadan önce test ederiz.') },
  { id: 'step-launch', icon: 'rocket', title: L('Yayına alma ve sürekli iyileştirme'), description: L('Yayına alır, kullanımdan öğrendiklerimizle geliştirmeyi sürdürürüz.') },
];

export function applyContentPolicy(content: SiteContent): SiteContent {
  const about = content.about;
  const sinceHighlight = {
    icon: 'map-pin',
    title: { tr: COMPANY.since, en: 'Since 2022' },
    text: { tr: `${COMPANY.foundingYear}’den beri İstanbul ${COMPANY.locality}’nde çalışıyoruz.`, en: 'Working from Beylikdüzü, Istanbul since 2022.' },
  };

  const referencesMeta = content.referencesMeta;

  return {
    ...content,
    services: [],
    servicesMeta: { badge: L('Çözümler'), title: L('İşletmenize özel çözümler'), subtitle: L('') },
    // Only references the owner has confirmed (17.12.2026: Scorpius Global
    // Lojistik). Others stay withheld until each one is confirmed.
    references: (content.references ?? []).filter((r) => CONFIRMED_REFERENCES.has(r.name.trim().toLowerCase())),
    testimonials: [],
    process: FOUR_STEPS,
    processMeta: { badge: L('Çalışma yöntemimiz'), title: L('Fikirden ürüne dört adım.'), subtitle: L('') },
    nav: [
      { label: L('Anasayfa'), href: '/' },
      { label: L('LogiOps'), href: '/logiops' },
      { label: L('Ravena'), href: '/#ravena' },
      { label: L('Hakkımızda'), href: '/about' },
      { label: L('Kurucu'), href: '/arda-sarisac' },
      { label: L('İletişim'), href: '/contact' },
    ],
    hero: {
      ...content.hero,
      badge: L('Teknoloji ve İş Çözümleri Şirketi'),
      titleLead: L('Fikri ürüne, ürünü'),
      titleHighlight: L('iş çözümüne dönüştürüyoruz.'),
      subtitle: L('Nexuva, kendi teknoloji ürünlerini geliştirir. Lojistik ve dış ticaret için LogiOps’u, işletmelerin dijital ihtiyaçlarını bir araya getirmeyi hedefleyen Ravena’yı geliştiriyoruz.'),
      primaryCta: { label: L('Ürünlerimizi keşfedin'), href: '/#urunler' },
      secondaryCta: { label: L('İletişime geçin'), href: '/contact' },
      metrics: [],
    },
    cta: { title: L('Bir ihtiyacınız ya da fikriniz mi var?'), subtitle: L('Kısaca yazın, birlikte değerlendirelim.'), button: { label: L('İletişime geçin'), href: '/contact' } },
    brand: { ...content.brand, phone: COMPANY.phone, email: COMPANY.email, address: ADDRESS, social: SOCIAL },
    contact: {
      ...content.contact,
      badge: L('İletişim'),
      title: L('Bizimle iletişime geçin'),
      description: L('Ürünlerimiz ya da ihtiyacınız hakkında yazın, size dönüş yapalım. Doğrudan info@nexuva.tr adresine de yazabilirsiniz.'),
      phone: COMPANY.phone, email: COMPANY.email, address: ADDRESS },
    footer: {
      ...content.footer,
      about: DEFINITION,
      columns: [
        { title: L('Ürünler'), links: [{ label: L('LogiOps'), href: '/logiops' }, { label: L('Ravena'), href: '/#ravena' }] },
        { title: L('Nexuva'), links: [{ label: L('Hakkımızda'), href: '/about' }, { label: L('Kurucu'), href: '/arda-sarisac' }, { label: L('İletişim'), href: '/contact' }] },
      ],
      cta: { label: L('İletişime geçin'), href: '/contact' },
    },
    stats: [],
    about: about
      ? {
          ...about,
          badge: L('Nexuva'),
          title: L('Kendi teknolojisini geliştiren bir şirket.'),
          highlights: [
            { icon: 'layers', title: L('Kendi ürünlerimiz'), text: L('LogiOps ve Ravena’yı kendi ekibimizle, kendi vizyonumuzla geliştiriyoruz.') },
            { icon: 'puzzle', title: L('İşletmeye özel çözümler'), text: L('Hazır kalıplar yerine işletmenin gerçek sürecine uyan çözümler kurarız.') },
            { icon: 'workflow', title: L('Süreç odağı'), text: L('Önce işin nasıl yürüdüğünü anlar, sonra dijitalleştirir ve otomatikleştiririz.') },
            sinceHighlight,
          ],
          paragraphs: [DEFINITION],
        }
      : about,
    referencesMeta: referencesMeta
      ? {
          ...referencesMeta,
          title: hasClaim(referencesMeta.title)
            ? { tr: 'Birlikte çalıştığımız markalar', en: 'Brands we work with' }
            : referencesMeta.title,
          subtitle: hasClaim(referencesMeta.subtitle) ? { tr: '', en: '' } : referencesMeta.subtitle,
        }
      : referencesMeta,
  };
}

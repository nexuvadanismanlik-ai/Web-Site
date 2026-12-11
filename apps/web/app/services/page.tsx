import type { Metadata } from 'next';
import { getSiteContent } from '../../lib/content';
import { t } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';
import { PageHero } from '../../components/sections/page-hero';
import { Solutions } from '../../components/sections/solutions';
import { Process } from '../../components/sections/process';
import { Cta } from '../../components/sections/cta';

/**
 * "Çözümler": how Nexuva works with a business.
 *
 * Replaces the old services listing. Nexuva no longer sells advertising or
 * stand-alone marketing services, so this page presents one integrated
 * approach and links to the two products. The slug URLs that used to hang
 * under /services/ redirect here (next.config.mjs).
 */
export const metadata: Metadata = pageMetadata({
  path: '/services',
  title: 'Çözümler: Özel Yazılım, Otomasyon ve Dijital Dönüşüm',
  description:
    'Nexuva, işletmelerin sürecine göre özel yazılım ve dijital platformlar, süreç otomasyonu, dijital dönüşüm danışmanlığı ve ürünleştirme çözümleri sunar.',
});

export default async function ServicesPage() {
  const content = await getSiteContent();
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Çözümler', href: '/services' }]}
        badge={t(content.servicesMeta.badge)}
        title="İşletmenize özel teknoloji ve iş çözümleri."
        subtitle="Tek tek hizmet satmıyoruz; ihtiyacı bir bütün olarak ele alıp çözümü işletmenin sürecine göre kurarız."
      />
      <Solutions heading={false} />
      <Process meta={content.processMeta} steps={content.process} />
      <Cta cta={content.cta} />
    </>
  );
}

import { publicContact } from '../../lib/verified-facts';
import { LEAD_BUDGET_BANDS } from '@nexuva/shared';
import type { Metadata } from 'next';
import { getSiteContent } from '../../lib/content';
import { t } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';
import { PageHero } from '../../components/sections/page-hero';
import { Contact } from '../../components/sections/contact';
import { Reveal, Stagger, StaggerItem } from '../../components/motion';

const TOPICS = [
  { title: 'LogiOps demosu', text: 'Operasyonunuzda nasıl çalıştığını birlikte görelim.' },
  { title: 'Ravena hakkında bilgi', text: 'Geliştirme sürecini ve ilk hedef sektörleri öğrenin.' },
  { title: 'Çözüm ve iş birliği', text: 'Özel yazılım, otomasyon veya dijital dönüşüm ihtiyacınızı anlatın.' },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: '/contact',
    title: 'İletişim',
    description:
      'Nexuva ile iletişime geçin: LogiOps demosu, Ravena hakkında bilgi, yazılım ve otomasyon çözümleri veya iş birliği için formu doldurun ya da info@nexuva.tr adresine yazın.',
  });
}

export default async function ContactPage() {
  const content = await getSiteContent();
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'İletişim', href: '/contact' }]}
        badge={t(content.contact.badge)}
        title={t(content.contact.title)}
        subtitle={t(content.contact.description)}
      />
      <section className="pb-4">
        <div className="container-x">
          <Stagger className="grid gap-6 border-b border-overlay/10 pb-10 md:grid-cols-3" gap={0.08}>
            {TOPICS.map((tp) => (
              <StaggerItem key={tp.title}>
                <div className="rule-gold w-10" aria-hidden />
                <h2 className="mt-4 font-heading text-lg text-fg">{tp.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{tp.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <p className="mt-6 text-sm text-muted">Yanıt vermeye çalışırız; yoğunluğa göre süre değişebilir.</p>
          </Reveal>
        </div>
      </section>
      <Contact
        contact={publicContact(content.contact)}
        services={['LogiOps', 'Ravena', 'Yazılım ve otomasyon', 'Danışmanlık', 'Diğer']}
        budgets={[...LEAD_BUDGET_BANDS]}
        uiText={content.uiText}
        integrations={content.integrations}
        hideHeading
      />
    </>
  );
}

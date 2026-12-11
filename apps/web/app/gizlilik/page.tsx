import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '../../lib/seo';
import { PageHero } from '../../components/sections/page-hero';
import { LegalSections } from '../../components/legal/legal-page';
import { CookieSettingsButton } from '../../components/cookie-consent';

/**
 * Gizlilik ve Çerez Politikası.
 *
 * Written against what the site does: first-party, cookie-less visit
 * measurement; a session-scoped storage entry for the campaign of the visit;
 * a local entry for the cookie choice; and optional third-party analytics or
 * advertising tags that load only after the visitor accepts (components/
 * cookie-consent.tsx). Noindex, like the KVKK notice.
 */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: '/gizlilik',
    title: 'Gizlilik ve Çerez Politikası',
    description: 'Nexuva internet sitesinde kişisel verilerin korunması, çerezlerin ve ölçüm araçlarının nasıl kullanıldığı.',
    noIndex: true,
  });
}

const MAIL = 'info@nexuva.tr';

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Gizlilik ve Çerez Politikası', href: '/gizlilik' }]}
        badge="Gizlilik"
        title="Gizlilik ve Çerez Politikası"
        subtitle="Bu sitede hangi verilerin, hangi amaçla ve hangi koşullarda işlendiğini; çerezleri nasıl kullandığımızı açıklıyoruz."
      />
      <LegalSections
        updated="11 Aralık 2026"
        sections={[
          {
            title: 'Genel',
            body: (
              <p>
                nexuva.tr, Nexuva tarafından işletilir. Bu politika, siteyi ziyaret ettiğinizde ve formları kullandığınızda
                verilerinizin nasıl ele alındığını anlatır. Formlar aracılığıyla paylaştığınız kişisel verilerin
                işlenmesine ilişkin ayrıntılar{' '}
                <Link className="underline underline-offset-2" href="/kvkk/">
                  KVKK Aydınlatma Metni
                </Link>
                ’ndedir.
              </p>
            ),
          },
          {
            title: 'Çerez nedir?',
            body: (
              <p>
                Çerezler, bir siteyi ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Benzer amaçlarla
                tarayıcının yerel depolama alanı da kullanılabilir; bu politikada ikisi birlikte “çerez” olarak anılır.
              </p>
            ),
          },
          {
            title: 'Kullandığımız çerezler',
            body: (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-overlay/15 text-fg">
                      <th className="py-2 pr-4 font-medium">Tür</th>
                      <th className="py-2 pr-4 font-medium">Amaç</th>
                      <th className="py-2 font-medium">Onay</th>
                    </tr>
                  </thead>
                  <tbody className="align-top">
                    <tr className="border-b border-overlay/10">
                      <td className="py-3 pr-4 text-fg">Zorunlu</td>
                      <td className="py-3 pr-4">
                        Çerez tercihinizin hatırlanması; formu gönderdiğiniz ziyaretin hangi sayfadan veya kampanyadan
                        başladığının, ziyaret süresince tarayıcı oturumunda tutulması.
                      </td>
                      <td className="py-3">Gerekmez</td>
                    </tr>
                    <tr className="border-b border-overlay/10">
                      <td className="py-3 pr-4 text-fg">Ölçüm (kendi sistemimiz)</td>
                      <td className="py-3 pr-4">
                        Sayfa görüntüleme sayıları. Çerez veya kalıcı kimlik kullanmaz; ziyaretçiler günlük olarak
                        silinen bir özetle sayılır ve veri yalnızca Nexuva’nın kendi altyapısına gider.
                      </td>
                      <td className="py-3">Gerekmez</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-fg">Analiz ve pazarlama (üçüncü taraf)</td>
                      <td className="py-3 pr-4">
                        Google Analytics, Google Tag Manager veya benzeri araçlar etkinleştirilirse bu araçların kendi
                        çerezleri kullanılır. Şu an varsayılan olarak kapalıdır.
                      </td>
                      <td className="py-3">Yalnızca onayınızla yüklenir</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ),
          },
          {
            title: 'Onayınız ve tercihinizi değiştirme',
            body: (
              <>
                <p>
                  Siteye ilk girişinizde çerez tercihinizi soran bir bildirim görürsünüz. “Yalnızca gerekli olanlar”ı
                  seçerseniz isteğe bağlı çerezler yüklenmez. Tercihinizi istediğiniz zaman değiştirebilirsiniz:
                </p>
                <p>
                  <CookieSettingsButton className="rounded-full border border-overlay/25 px-5 py-2 text-sm font-medium text-fg transition-colors hover:bg-overlay/5" />
                </p>
                <p>
                  Çerezleri ayrıca tarayıcı ayarlarınızdan silebilir veya engelleyebilirsiniz. Bu durumda tercihiniz
                  hatırlanmaz ve bildirim yeniden görünür.
                </p>
              </>
            ),
          },
          {
            title: 'Formlarda paylaştığınız bilgiler',
            body: (
              <p>
                İletişim ve başvuru formlarına yazdığınız bilgiler talebinizi yanıtlamak için kullanılır; üçüncü kişilere
                satılmaz veya pazarlama amacıyla paylaşılmaz.
              </p>
            ),
          },
          {
            title: 'Üçüncü taraf bağlantıları',
            body: (
              <p>
                Sitede LinkedIn, Instagram ve WhatsApp gibi dış hizmetlere bağlantılar bulunur. Bu hizmetlerin gizlilik
                uygulamaları kendi politikalarına tabidir; bu bağlantılara tıklayana kadar o hizmetlere veri gönderilmez.
              </p>
            ),
          },
          {
            title: 'İletişim',
            body: (
              <p>
                Gizlilikle ilgili soru ve talepleriniz için{' '}
                <a className="underline underline-offset-2" href={`mailto:${MAIL}`}>
                  {MAIL}
                </a>{' '}
                adresine yazabilirsiniz.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}

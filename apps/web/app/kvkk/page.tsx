import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '../../lib/seo';
import { PageHero } from '../../components/sections/page-hero';
import { LegalSections } from '../../components/legal/legal-page';

/**
 * KVKK Aydınlatma Metni (6698 sayılı Kanun, madde 10).
 *
 * Describes what the contact and application forms actually collect. Noindex,
 * like the privacy page: it is a notice to people using the forms, not a page
 * meant to rank. The controller is named as the brand and its place of
 * business; the commercial title and tax details are not stated here because
 * they are not recorded anywhere this site can verify.
 */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: '/kvkk',
    title: 'KVKK Aydınlatma Metni',
    description:
      'Nexuva internet sitesindeki iletişim ve başvuru formları aracılığıyla işlenen kişisel veriler hakkında aydınlatma metni.',
    noIndex: true,
  });
}

const MAIL = 'info@nexuva.tr';
const mail = (
  <a className="underline underline-offset-2" href={`mailto:${MAIL}`}>
    {MAIL}
  </a>
);

export default function KvkkPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'KVKK Aydınlatma Metni', href: '/kvkk' }]}
        badge="Kişisel veriler"
        title="KVKK Aydınlatma Metni"
        subtitle="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, kişisel verilerinizin nasıl işlendiğine dair bilgilendirme."
      />
      <LegalSections
        updated="11 Aralık 2026"
        sections={[
          {
            title: 'Veri sorumlusu',
            body: (
              <p>
                Kişisel verileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca veri sorumlusu
                sıfatıyla Nexuva (Beylikdüzü, İstanbul) tarafından işlenmektedir. İletişim: {mail}.
              </p>
            ),
          },
          {
            title: 'İşlenen kişisel veriler',
            body: (
              <>
                <p>Web sitesindeki iletişim ve başvuru formlarını doldurduğunuzda şu veriler işlenir:</p>
                <ul className="list-disc space-y-1 pl-6">
                  <li>Kimlik ve iletişim bilgileri: ad soyad, e-posta adresi, telefon numarası</li>
                  <li>Firma bilgileri: firma adı, ilgilendiğiniz ürün veya konu, bütçe aralığı</li>
                  <li>Talep içeriği: mesajınızda paylaştığınız bilgiler</li>
                  <li>
                    İşlem güvenliği ve kaynak bilgisi: formun gönderildiği sayfa ve varsa kampanya (UTM) parametreleri
                  </li>
                </ul>
                <p>Bunların dışında, formlarda özel nitelikli kişisel veri talep edilmez; mesajınıza bu türden bilgi yazmamanızı rica ederiz.</p>
              </>
            ),
          },
          {
            title: 'İşleme amaçları',
            body: (
              <ul className="list-disc space-y-1 pl-6">
                <li>Talebinizi değerlendirmek ve size geri dönüş yapmak</li>
                <li>LogiOps için demo ve başvuru süreçlerini yürütmek</li>
                <li>Ravena ve diğer çözümlerimiz hakkında bilgi vermek (talebiniz doğrultusunda)</li>
                <li>Hukuki yükümlülüklerimizi yerine getirmek ve olası uyuşmazlıklarda hakkımızı korumak</li>
              </ul>
            ),
          },
          {
            title: 'Hukuki sebepler',
            body: (
              <p>
                Verileriniz KVKK madde 5/2 kapsamında; bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması,
                hukuki yükümlülüğün yerine getirilmesi, bir hakkın tesisi, kullanılması veya korunması ve ilgili kişinin
                temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaatlerimiz için gerekli olması
                sebeplerine dayanılarak işlenir. Pazarlama amaçlı ayrıca iletişim kurulması, yalnızca açık rızanız
                bulunduğunda yapılır.
              </p>
            ),
          },
          {
            title: 'Verilerin aktarılması',
            body: (
              <p>
                Verileriniz üçüncü kişilere satılmaz veya pazarlama amacıyla paylaşılmaz. Formlardan gelen veriler,
                barındırma, veritabanı ve e-posta altyapısı sağlayan hizmet sağlayıcılarımız tarafından, yalnızca bu
                hizmetlerin sunulması için gerekli ölçüde işlenebilir. Bu sağlayıcıların bir kısmı yurt dışında
                bulunabilir; aktarım KVKK madde 9 çerçevesinde yürütülür. Kanunen yetkili kamu kurumlarının talebi
                hâlinde yasal sınırlar içinde bilgi verilebilir.
              </p>
            ),
          },
          {
            title: 'Saklama süresi',
            body: (
              <p>
                Verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen saklama süreleri boyunca
                saklanır; sürenin dolmasının ardından silinir, yok edilir veya anonim hâle getirilir.
              </p>
            ),
          },
          {
            title: 'Haklarınız',
            body: (
              <>
                <p>KVKK madde 11 uyarınca şu haklara sahipsiniz:</p>
                <ul className="list-disc space-y-1 pl-6">
                  <li>Verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse bilgi talep etme</li>
                  <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
                  <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</li>
                  <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
                  <li>Kanunda öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme</li>
                  <li>Bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme</li>
                  <li>Otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme</li>
                  <li>Kanuna aykırı işlenmesi nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
                </ul>
              </>
            ),
          },
          {
            title: 'Başvuru',
            body: (
              <p>
                Haklarınıza ilişkin taleplerinizi {mail} adresine iletebilirsiniz. Başvurunuz, niteliğine göre en geç
                otuz gün içinde yanıtlanır. Çerezlere ilişkin bilgi için{' '}
                <Link className="underline underline-offset-2" href="/gizlilik/">
                  Gizlilik ve Çerez Politikası
                </Link>
                ’nı inceleyebilirsiniz.
              </p>
            ),
          },
        ]}
      />
    </>
  );
}

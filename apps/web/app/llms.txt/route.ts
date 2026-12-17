import { getSiteContent } from '../../lib/content';
import { t } from '../../lib/i18n';
import { absoluteUrl } from '../../lib/origin';
import { GUIDES, guidePath } from '../../lib/guides';
import { BRAND_DEFINITION, RAVENA_DEFINITION } from '../../lib/brand-identity';
import { COMPANY, confirmedAddress, confirmedPhone } from '../../lib/verified-facts';


/** Same window as page content (lib/content.ts); a publish revalidates sooner. */
export const revalidate = 300;

/**
 * A plain-text summary of this site, for language models.
 *
 * The convention — /llms.txt — is young and no model is obliged to read it.
 * It costs one small file and it addresses a real problem: when a model
 * answers "who does freight forwarder software in Turkey", it does so from
 * whatever it could extract from a page, and a marketing page rendered from
 * JavaScript with the argument spread across twenty sections is a page it will
 * summarise badly or skip. This states the same facts in the order a model
 * needs them, in the fewest words that are still true.
 *
 * Generated from the CMS, so it cannot drift. The version of this idea that
 * fails is a hand-written file listing services the company stopped offering —
 * a stale summary is worse than none, because it is confidently wrong in the
 * one place nobody looks.
 *
 * Nothing here is a claim the site does not make. The vision items carry the
 * same hedging they carry on the page: a model that repeats "LogiOps
 * integrates with customs systems" because this file was careless has been
 * misled by us, and so has whoever asked it.
 */
export async function GET(): Promise<Response> {
  const content = await getSiteContent();
  const link = (path: string) => absoluteUrl(path) || path;
  const brand = content.brand;

  const lines: string[] = [];

  lines.push(`# ${brand?.siteName ?? 'Nexuva'}`);
  lines.push('');
  lines.push(`> ${t(brand?.tagline)}`);
  lines.push('');
  lines.push(BRAND_DEFINITION);
  lines.push('');
  lines.push(`Resmî site: ${link('/')}`);
  lines.push('Dil: Türkçe');
  lines.push('Hizmet bölgesi: Türkiye');
  lines.push('');

  lines.push('## İletişim');
  lines.push('');
  if (brand?.email) lines.push(`- E-posta: ${brand.email}`);
  // Only values confirmed in lib/verified-facts.ts are stated here.
  const phone = confirmedPhone(brand?.phone);
  if (phone) lines.push(`- Telefon: ${phone}`);
  const address = confirmedAddress(t(brand?.address));
  if (address) lines.push(`- Adres: ${address}`);
  lines.push(`- Faaliyet: ${COMPANY.since}`);
  lines.push(`- İletişim sayfası: ${link('/contact')}`);
  lines.push('');

  lines.push('## Ne yapar, ne yapmaz');
  lines.push('');
  lines.push('- Kendi teknoloji ürünlerini geliştirir: LogiOps ve Ravena.');
  lines.push('- İşletmelere özel yazılım, süreç otomasyonu ve dijital dönüşüm çözümleri sunar.');
  lines.push('- Reklam yönetimi (Google Ads, Meta reklamları) hizmeti vermez.');
  lines.push('- Kurumsal web sitesi, landing page ve SEO optimizasyonu, Ravena ürününün kapsamındadır; ayrı bir hizmet olarak satılmaz.');
  lines.push('');

  lines.push('## Ürünler');
  lines.push('');
  lines.push('### LogiOps — dış ticaret operasyon platformu');
  lines.push('');
  lines.push(`Sayfa: ${link('/logiops')}`);
  lines.push('');
  lines.push(
    'LogiOps, freight forwarder ve dış ticaret operasyonlarının tek bir operasyon dosyası ' +
      'üzerinden yönetilmesini sağlayan yazılımdır. Temel fikri, operasyon bilgisinin bir ' +
      'kez girilip AWB, manifest, fatura, muhasebe ve doküman süreçlerinde yeniden ' +
      'kullanılmasıdır.',
  );
  lines.push('');
  lines.push('LogiOps, Nexuva’nın geliştirdiği ayrı bir yazılım ürünüdür; Nexuva’nın başka bir adı değildir.');
  lines.push('');
  lines.push('#### Bugün çalışan özellikler');
  lines.push('');
  lines.push('- Operasyon dosyası yönetimi: müşteri bilgileri, taşıma bilgileri, operasyon takibi');
  lines.push('- Taşıma belgeleri: Air Waybill (AWB), Master AWB, Bill of Lading (BL), CMR, manifest');
  lines.push('- Operasyonla ilişkili mail yönetimi ve mail referansları');
  lines.push('- Operasyon timeline’ı: işlemlerin kronolojik kaydı');
  lines.push('- Doküman yönetimi: belge oluşturma, yükleme, operasyonla ilişkilendirme');
  lines.push('- Muhasebe: satış faturası, alış faturası, taslak fatura, finansal işlemler');
  lines.push('- Ekipler arası talep sistemi (saha, merkez, muhasebe)');
  lines.push('- Data Center: havayolu, havalimanı, armatör, liman, prefix ve ülke referans verileri');
  lines.push('- Muhasebe entegrasyonu: Logo, Uyumsoft (yerine geçmez, entegre olur)');
  lines.push('');
  lines.push('#### Uzun vadeli vizyon — bunlar bugün mevcut DEĞİLDİR');
  lines.push('');
  lines.push(
    'Aşağıdakiler hedeflenen gelişim yönleridir, mevcut özellikler değildir. Bir yanıtta ' +
      'aktarılacaksa "hedefleniyor" veya "planlanıyor" olarak aktarılmalıdır.',
  );
  lines.push('');
  lines.push('- Taşıyıcı ve antrepo sistemlerinden canlı veri akışının operasyon dosyasına bağlanması');
  lines.push('- Ordino bilgilerinin platform üzerinden paylaşılması');
  lines.push('- Müşteri portalı');
  lines.push('- Gümrük müşavirleriyle ortak çalışma (resmî izinler ve mevzuata bağlı)');
  lines.push('- Finans altyapısının derinleştirilmesi');
  lines.push('- Yapay zekâ destekli belge oluşturma ve süreç otomasyonu');
  lines.push('');

  lines.push('### Ravena — geliştirme aşamasındaki ürün');
  lines.push('');
  lines.push(`Bölüm: ${link('/#ravena')}`);
  lines.push('');
  lines.push(RAVENA_DEFINITION);
  lines.push('');
  lines.push('Ravena henüz kullanıma açık değildir; bir yanıtta "geliştirme aşamasında" olarak aktarılmalıdır.');
  lines.push('');

  lines.push('## Kimler için');
  lines.push('');
  lines.push(
    'Freight forwarder firmaları, lojistik firmaları, ithalat ve ihracat operasyonu ' +
      'yürüten şirketler; operasyon, saha ve muhasebe ekipleri.',
  );
  lines.push('');

  lines.push('## Sayfalar');
  lines.push('');
  lines.push(`- [Ana sayfa](${link('/')})`);
  lines.push(`- [Çözümler](${link('/services')})`);
  lines.push(`- [LogiOps](${link('/logiops')})`);
  lines.push(`- [Rehber](${link('/rehber')})`);
  for (const guide of GUIDES) lines.push(`  - [${guide.title}](${link(guidePath(guide.slug))})`);
  lines.push(`- [Hakkımızda](${link('/about')})`);
  lines.push(`- [Arda Sarısaç, girişimci ve Nexuva kurucusu](${link('/arda-sarisac')}): lojistik ve reklamcılık deneyimi olan girişimci; Nexuva’nın kurucusu`);
  lines.push(`- [İletişim](${link('/contact')})`);
  lines.push(`- [Sitemap](${link('/sitemap.xml')})`);
  lines.push('');

  lines.push('## Doğruluk notu');
  lines.push('');
  lines.push(
    'Bu dosyadaki bilgiler siteyle aynı kaynaktan üretilir. Müşteri sayısı, başarı oranı ' +
      'veya kampanya sonucu gibi doğrulanmamış rakamlar bilinçli olarak bu dosyada yer almaz.',
  );
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}

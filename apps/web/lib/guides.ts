/**
 * Guides: plain explanations of the terms the people who buy LogiOps — and the
 * people who hire Nexuva — search for.
 *
 * Written as general reference, not as claims about the company. Each guide
 * states what the document or practice is; the only statements about Nexuva or
 * LogiOps are the ones the product page already makes. A guide that promised
 * more than the product does would earn a click and lose the customer.
 */
export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** Short answer first: what a reader and a search result both want. */
  answer: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  related?: string[];
  /** Where the guide leads: product or contact. */
  cta: 'logiops' | 'contact';
};

export const GUIDES: Guide[] = [
  {
    slug: 'awb-nedir',
    title: 'AWB (Air Waybill) nedir? Hava konşimentosu rehberi',
    description:
      'AWB, havayolu taşımasında düzenlenen taşıma belgesidir. Numarası nasıl okunur, MAWB ile HAWB arasındaki fark nedir, kimler düzenler: kısa rehber.',
    answer:
      'AWB (Air Waybill, hava konşimentosu), havayolu ile eşya taşımasında taşıma sözleşmesinin delili ve eşyanın taşıyıcı tarafından teslim alındığını gösteren belgedir. Devredilebilir bir kıymetli evrak değildir.',
    sections: [
      {
        heading: 'AWB ne işe yarar?',
        paragraphs: [
          'AWB, gönderici ile havayolu taşıyıcısı arasındaki taşıma sözleşmesinin yazılı delilidir. Eşyanın cinsi, adedi, ağırlığı, çıkış ve varış noktaları ile navlun bilgileri bu belgede yer alır.',
          'Deniz taşımasındaki konşimentodan farklı olarak AWB eşya üzerinde hak temsil etmez. Eşya, belgede alıcı olarak yazılı kişiye teslim edilir.',
        ],
      },
      {
        heading: 'AWB numarası nasıl okunur?',
        paragraphs: [
          'AWB numarası 11 hanelidir. İlk üç hane havayolunun IATA ön ekidir, sonraki yedi hane seri numarası, son hane kontrol hanesidir. Kontrol hanesi, seri numarasının 7’ye bölümünden kalana eşittir; bu yüzden hatalı yazılmış bir numara çoğu zaman girişte yakalanabilir.',
        ],
      },
      {
        heading: 'MAWB ve HAWB arasındaki fark',
        paragraphs: [
          'Master AWB (MAWB), taşıyıcı ile konsolidasyonu yapan taraf (genellikle freight forwarder) arasında düzenlenir. House AWB (HAWB) ise forwarder ile gerçek gönderici arasında düzenlenir. Tek bir MAWB altında birden fazla HAWB bulunabilir.',
        ],
      },
      {
        heading: 'AWB düzenlerken sık yapılan hatalar',
        paragraphs: ['Gecikme ve ek maliyet çoğunlukla belge bilgilerinin tutarsızlığından doğar.'],
        list: [
          'Fatura, çeki listesi ve AWB üzerindeki ağırlık ve adet bilgilerinin birbirini tutmaması',
          'Alıcı veya gönderici unvanının eksik ya da farklı yazılması',
          'Yanlış IATA ön eki veya hatalı kontrol hanesi',
          'Navlun ödeme koşulunun (peşin veya varışta) belirtilmemesi',
        ],
      },
    ],
    related: ['bl-konsimento-nedir', 'freight-forwarder-nedir'],
    cta: 'logiops',
  },
  {
    slug: 'cmr-belgesi-nedir',
    title: 'CMR belgesi nedir? Karayolu taşıma senedi rehberi',
    description:
      'CMR, uluslararası karayolu eşya taşımacılığında kullanılan taşıma senedidir. Ne işe yarar, kaç nüsha düzenlenir ve nelere dikkat edilir: kısa rehber.',
    answer:
      'CMR belgesi, uluslararası karayolu eşya taşımalarında CMR Konvansiyonu kapsamında düzenlenen taşıma senedidir. Taşıma sözleşmesinin yapıldığını ve eşyanın taşıyıcı tarafından teslim alındığını gösterir.',
    sections: [
      {
        heading: 'CMR ne zaman kullanılır?',
        paragraphs: [
          'Eşyanın teslim alındığı ve teslim edileceği yerler farklı ülkelerdeyse ve bu ülkelerden en az biri Konvansiyon’a taraf ise karayolu taşıması CMR kapsamındadır. Konvansiyon, taşıyıcının sorumluluğunu ve belgenin içeriğini düzenler.',
        ],
      },
      {
        heading: 'Kaç nüsha düzenlenir?',
        paragraphs: [
          'CMR üç asıl nüsha olarak düzenlenir: biri gönderene, biri eşya ile birlikte seyreder ve alıcıya ulaşır, biri taşıyıcıda kalır. Uygulamada ek kopyalar da kullanılır.',
        ],
      },
      {
        heading: 'Belgede neler yer alır?',
        paragraphs: ['Taşımanın kimliğini oluşturan temel bilgiler belgede bulunmalıdır.'],
        list: [
          'Gönderen, alıcı ve taşıyıcı bilgileri',
          'Eşyanın alındığı ve teslim edileceği yer',
          'Eşyanın cinsi, adedi, ambalajı ve ağırlığı',
          'Navlun ve ödeme koşulları',
          'Gönderenin talimatları ve varsa rezervler',
        ],
      },
      {
        heading: 'Dikkat edilmesi gerekenler',
        paragraphs: [
          'Eşya tesliminde yapılan rezerv ve notlar, ileride bir hasar veya eksiklik tartışmasında önem taşır. Belgedeki bilgilerin fatura ve diğer evraklarla tutarlı olması, sınır ve gümrük süreçlerinde gecikmeyi azaltır.',
        ],
      },
    ],
    related: ['freight-forwarder-nedir', 'lojistik-yazilimi-nasil-secilir'],
    cta: 'logiops',
  },
  {
    slug: 'bl-konsimento-nedir',
    title: 'BL (Bill of Lading, konşimento) nedir?',
    description:
      'Konşimento (Bill of Lading), deniz taşımasında düzenlenen belgedir. Üç temel işlevi, Master BL ile House BL farkı ve sık kullanılan türleri açıklıyoruz.',
    answer:
      'Konşimento (Bill of Lading, BL), deniz taşımasında düzenlenen ve aynı anda taşıma sözleşmesinin delili, eşyanın teslim alındığına dair makbuz ve eşya üzerinde hak temsil eden bir belge olan evraktır.',
    sections: [
      {
        heading: 'BL’nin üç işlevi',
        paragraphs: ['Konşimento birden fazla görevi birlikte yerine getirir.'],
        list: [
          'Taşıma sözleşmesinin delilidir.',
          'Eşyanın taşıyıcı tarafından yüklenmek üzere teslim alındığını gösterir.',
          'Orijinal nüshası ile eşyanın teslimini talep etme hakkını temsil eder.',
        ],
      },
      {
        heading: 'Master BL ve House BL',
        paragraphs: [
          'Master BL, armatör veya taşıyıcı tarafından forwarder’a; House BL ise forwarder tarafından gerçek göndericiye düzenlenir. Konsolide yüklerde bir Master BL altında birden fazla House BL bulunabilir.',
        ],
      },
      {
        heading: 'Orijinal BL, Seaway Bill ve telex release',
        paragraphs: [
          'Orijinal BL ibraz edilmeden eşya teslim edilmez. Hız istenen hatlarda orijinal belge yerine Seaway Bill veya telex release uygulaması tercih edilebilir; bu durumda eşya üzerindeki hakkın belgeyle devri söz konusu olmaz. Hangi yöntemin uygun olduğu ticari anlaşmaya ve ödeme şekline bağlıdır.',
        ],
      },
    ],
    related: ['awb-nedir', 'freight-forwarder-nedir'],
    cta: 'logiops',
  },
  {
    slug: 'freight-forwarder-nedir',
    title: 'Freight forwarder nedir? Ne iş yapar?',
    description:
      'Freight forwarder (taşıma işleri organizatörü), ihracat ve ithalat taşımalarını kendi adına organize eden firmadır. Görevleri ve çalışma şekli.',
    answer:
      'Freight forwarder, yani taşıma işleri organizatörü, bir yükün çıkış noktasından varış noktasına ulaşması için gereken taşıma, evrak ve operasyon adımlarını organize eden firmadır. Taşıyıcının kendisi olması gerekmez.',
    sections: [
      {
        heading: 'Neler yapar?',
        paragraphs: ['Müşterisi adına taşıma sürecinin birçok adımını yönetir.'],
        list: [
          'Hava, deniz ve karayolu taşıması için taşıyıcı seçimi ve rezervasyon',
          'AWB, BL ve CMR gibi taşıma belgelerinin düzenlenmesi',
          'Gümrük, sigorta ve ilgili evrak süreçlerinde koordinasyon',
          'Konsolidasyon, yani birden fazla göndericinin yükünü birleştirme',
          'Müşteriye sevkiyat bilgilendirmesi ve faturalandırma',
        ],
      },
      {
        heading: 'Operasyon neden karmaşıktır?',
        paragraphs: [
          'Aynı sevkiyat birçok kişiyi ve belgeyi içerir: müşteri talebi, taşıyıcı, gümrük, saha ekibi ve muhasebe. Bilgi mail, tablo ve ayrı programlarda dağılırsa bir sevkiyatın durumunu bir bakışta görmek zorlaşır. Forwarder yazılımları bu dağınıklığı tek kayıtta toplamayı amaçlar.',
        ],
      },
    ],
    related: ['lojistik-yazilimi-nasil-secilir', 'awb-nedir'],
    cta: 'logiops',
  },
  {
    slug: 'lojistik-yazilimi-nasil-secilir',
    title: 'Lojistik ve freight forwarder yazılımı nasıl seçilir?',
    description:
      'Lojistik operasyon yazılımı seçerken bakılacak kriterler: tek operasyon dosyası, belge üretimi, entegrasyon, yetki ve veri güvenliği.',
    answer:
      'Lojistik yazılımı seçerken en önemli ölçüt, bir sevkiyatın tüm bilgisinin, belgesinin ve maliyetinin tek kayıtta toplanıp toplanmadığıdır. Fiyat listesi ve özellik sayısı bunun ardından gelir.',
    sections: [
      {
        heading: 'Karar vermeden önce sorulacak sorular',
        paragraphs: ['Demo izlerken şu başlıklara somut yanıt isteyin.'],
        list: [
          'Operasyon, belge, mail ve finans aynı dosyada mı yoksa ayrı ekranlarda mı?',
          'AWB, BL ve CMR gibi belgeler yazılımdan mı üretiliyor?',
          'Muhasebe sistemiyle bağlantı var mı, nasıl çalışıyor?',
          'Ekip üyelerinin yetkileri (operasyon, saha, muhasebe) ayrı tanımlanabiliyor mu?',
          'Verilerinizi istediğinizde dışarı alabiliyor musunuz?',
          'Kurulum ve ekibin öğrenme süresi ne kadar?',
        ],
      },
      {
        heading: 'Hazır paket mi, ihtiyaca göre uyarlama mı?',
        paragraphs: [
          'Küçük ve orta ölçekli firmalarda genelde süreci kendi alışkanlıklarına yakın bir yapıya oturtabilen yazılım daha hızlı benimsenir. Hazır ve katı bir paket bazen ekibi yazılıma uydurmaya zorlar.',
        ],
      },
      {
        heading: 'LogiOps nasıl bir yaklaşım sunuyor?',
        paragraphs: [
          'Nexuva’nın geliştirdiği LogiOps; operasyon, AWB, BL, CMR, doküman, mail, saha ve finans süreçlerini tek operasyon dosyasında birleştirmeyi hedefleyen bir dış ticaret operasyon platformudur. Mevcut özellikler ve gelişim yönü ürün sayfasında ayrı ayrı açıklanmıştır.',
        ],
      },
    ],
    related: ['freight-forwarder-nedir', 'awb-nedir'],
    cta: 'logiops',
  },
  {
    slug: 'kobi-google-ads-seo-nereden-baslamali',
    title: 'Küçük işletmeler için Google Ads ve SEO: nereden başlanır?',
    description:
      'Google Ads ve SEO arasındaki fark, hangisinden başlanmalı ve ölçüm nasıl kurulur. Yeni web sitesi olan işletmeler için sade bir yol haritası.',
    answer:
      'Google Ads para karşılığında hemen görünürlük sağlar, SEO ise zamanla birikir. Yeni bir web sitesi için sağlıklı yol; önce ölçümü kurmak, sonra hem hedefli reklamla veri toplamak hem de sayfaları arama niyetine göre geliştirmektir.',
    sections: [
      {
        heading: 'Google Ads ve SEO arasındaki fark',
        paragraphs: [
          'Reklam yayında olduğu sürece görünürsünüz ve bütçeyi kapattığınızda görünürlük biter. SEO yatırımı ise içerik ve teknik düzenin zamanla birikmesine dayanır; sonuç haftalar ve aylar içinde gelir, reklam gibi hemen gelmez.',
        ],
      },
      {
        heading: 'Önce ölçüm',
        paragraphs: [
          'Hangi kaynaktan kaç ziyaretçi geldiğini ve kaçının form doldurduğunu veya aradığını bilmeden yapılan reklam ve SEO çalışması yönsüz kalır. Telefon, WhatsApp ve form gibi tıklamaların takibi ilk kurulması gereken şeydir.',
        ],
      },
      {
        heading: 'Yerel görünürlük',
        paragraphs: [
          'Belirli bir bölgede hizmet veren işletmeler için Google İşletme Profili, tutarlı adres ve telefon bilgisi ve müşteri yorumları arama sonuçlarında belirleyici olabilir.',
        ],
      },
      {
        heading: 'Gerçekçi beklenti',
        paragraphs: [
          'Yeni bir alan adı ve az sayıda sayfa ile rekabetli aramalarda üst sıralara çıkmak zaman alır. İlk dönemde hedef, markanın adıyla aranınca doğru sonuç vermek ve hedefli aramalarda ilk verileri toplamaktır.',
        ],
      },
    ],
    related: [],
    cta: 'contact',
  },
];

export const guideBySlug = (slug: string): Guide | undefined => GUIDES.find((g) => g.slug === slug);
export const guidePath = (slug: string): string => `/rehber/${slug}`;

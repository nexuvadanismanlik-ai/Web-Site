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
    slug: 'operasyon-dosyasi-nedir',
    title: 'Lojistikte operasyon dosyası nedir? Tek dosya yaklaşımı',
    description:
      'Operasyon dosyası, bir sevkiyatın müşteri, taşıma, belge, mail ve finans bilgisinin tek kayıtta toplandığı dosyadır. Neden önemli, neleri içerir: kısa rehber.',
    answer:
      'Operasyon dosyası, tek bir sevkiyatla ilgili tüm bilginin (müşteri, taşıma, belgeler, yazışmalar ve maliyetler) tek kayıtta toplandığı iş dosyasıdır. Her sevkiyatın kendine ait bir dosya numarası olur ve süreç boyunca bu dosya üzerinden yürür.',
    sections: [
      {
        heading: 'Operasyon dosyası neleri içerir?',
        paragraphs: ['Firmadan firmaya değişse de bir operasyon dosyasında genellikle şunlar bulunur.'],
        list: [
          'Dosya numarası, müşteri ve sevkiyatın türü (hava, deniz, kara; ithalat veya ihracat)',
          'Taşıma bilgileri: çıkış ve varış noktası, taşıyıcı, tahmini ve gerçekleşen tarihler',
          'Belgeler: AWB, konşimento (BL), CMR, manifest, fatura, çeki listesi',
          'Sevkiyatla ilgili yazışmalar ve notlar',
          'Maliyet ve gelir kalemleri: satış ve alış faturaları',
          'İşlem geçmişi: kim, ne zaman, ne yaptı',
        ],
      },
      {
        heading: 'Bilgi dağınık olunca ne olur?',
        paragraphs: [
          'Aynı sevkiyatın bilgisi e-posta kutularında, Excel tablolarında ve ayrı programlarda durduğunda aynı veri birkaç kez girilir. Her giriş hata riski taşır: bir belgedeki ağırlık ile diğerindeki farklı olabilir. Bir sevkiyatın durumunu öğrenmek için birkaç kişiye sormak gerekir.',
        ],
      },
      {
        heading: 'Tek dosya yaklaşımının mantığı',
        paragraphs: [
          'Yaklaşımın temel fikri, bilginin bir kez girilmesi ve sonraki adımlarda yeniden kullanılmasıdır. Belge hazırlayan kişi, faturayı kesen kişi ve operasyonu takip eden kişi aynı kayda bakar. Bu, hem yeniden yazım hatalarını hem de “son durum nedir” sorusuna harcanan zamanı azaltmayı hedefler.',
          'LogiOps, bu yaklaşımı temel alan bir operasyon platformudur: operasyon dosyası üzerinden belgeler, mailler, timeline ve finansal işlemler aynı yerde tutulur.',
        ],
      },
    ],
    related: ['freight-forwarder-nedir', 'lojistik-yazilimi-nasil-secilir'],
    cta: 'logiops',
  },
  {
    slug: 'hava-ihracat-operasyonu-adimlari',
    title: 'Hava yolu ihracat operasyonu adım adım nasıl yürür?',
    description:
      'Hava kargo ihracatının genel akışı: sipariş, belgeler, gümrük işlemleri, rezervasyon, teslim, AWB ve takip. Freight forwarder gözüyle genel bir rehber.',
    answer:
      'Hava yolu ihracat operasyonu genel olarak şu sırayı izler: sevkiyat talebinin alınması, belgelerin hazırlanması, gümrük işlemleri, taşıyıcıda yer ayrılması, eşyanın teslimi, AWB düzenlenmesi, uçuş sonrası takip ve faturalama. Ayrıntılar ürüne, ülkeye ve mevzuata göre değişir.',
    sections: [
      {
        heading: 'Genel akış',
        paragraphs: ['Aşağıdaki sıra bir çerçeve sunar; her sevkiyatın koşulu farklı olabilir.'],
        list: [
          'Talep ve teklif: eşyanın cinsi, ağırlığı, ölçüleri, çıkış ve varış noktası netleştirilir.',
          'Belgeler: ticari fatura, çeki listesi ve gerekiyorsa menşe veya diğer belgeler hazırlanır.',
          'Gümrük işlemleri: ihracat beyannamesi gümrük müşaviri aracılığıyla hazırlanır ve gümrükte işleme alınır.',
          'Rezervasyon: taşıyıcı veya GSA nezdinde uçuşta yer ayrılır.',
          'Teslim: eşya havalimanındaki ilgili terminal veya antrepoya teslim edilir.',
          'AWB: taşıma belgesi düzenlenir; bilgiler diğer belgelerle tutarlı olmalıdır.',
          'Takip ve bilgilendirme: uçuş ve varış durumu müşteriye iletilir.',
          'Faturalama: navlun ve yan masraflar faturalandırılır.',
        ],
      },
      {
        heading: 'Hata nerede çıkar?',
        paragraphs: [
          'En sık sorun, belgeler arasındaki tutarsızlıktır: fatura, çeki listesi ve AWB’de farklı adet veya ağırlık yazılması gibi. Bu yüzden bilginin bir kez girilip tüm belgelerde aynı kaynaktan kullanılması işleri kolaylaştırır.',
        ],
      },
    ],
    related: ['awb-nedir', 'ticari-fatura-nedir', 'ceki-listesi-nedir'],
    cta: 'logiops',
  },
  {
    slug: 'hava-ithalat-operasyonu-adimlari',
    title: 'Hava yolu ithalat operasyonu adım adım nasıl yürür?',
    description:
      'Hava kargo ithalatının genel akışı: uçuş bilgisi, manifest, ordino, gümrük işlemleri, teslim ve faturalama. Freight forwarder gözüyle genel rehber.',
    answer:
      'Hava yolu ithalat operasyonu genel olarak şöyle ilerler: sevkiyatın ön bildirimi, uçağın varışı ve manifestin gümrüğe verilmesi, ordino ve belgelerin hazırlanması, ithalat beyannamesi ve gümrük işlemleri, eşyanın teslimi ve masrafların faturalanması. Ayrıntılar mevzuata göre değişebilir.',
    sections: [
      {
        heading: 'Genel akış',
        paragraphs: ['Her sevkiyatın koşulu farklı olsa da genel sıra şöyledir.'],
        list: [
          'Ön bildirim: gönderici veya acenteden AWB, fatura ve çeki listesi alınır.',
          'Varış: uçak iner, taşıyıcı manifesti gümrük sistemine bildirir.',
          'Ordino: eşyanın alıcıya teslimi için ilgili terminal veya antrepoya teslim talimatı verilir.',
          'Gümrük işlemleri: gümrük müşaviri ithalat beyannamesini hazırlar; vergi ve harçlar ödenir.',
          'Teslim: eşya antrepodan çıkarılarak alıcıya teslim edilir.',
          'Faturalama: navlun, terminal ve gümrük masrafları operasyona bağlı olarak faturalandırılır.',
        ],
      },
      {
        heading: 'Takip neden zordur?',
        paragraphs: [
          'Bir ithalat sevkiyatında taşıyıcı, antrepo, gümrük müşavirliği, alıcı ve muhasebe aynı anda devrededir. Her birinin bilgisi farklı bir kanaldan geldiği için “şu an neredeyiz” sorusu çoğu zaman birkaç kaynağın birleştirilmesiyle yanıtlanır.',
        ],
      },
    ],
    related: ['manifest-nedir', 'ordino-nedir', 'awb-nedir'],
    cta: 'logiops',
  },
  {
    slug: 'manifest-nedir',
    title: 'Manifest nedir? Kargo manifestosu rehberi',
    description:
      'Manifest, bir taşıt veya sefer ile taşınan eşyanın toplu listesidir. Ne işe yarar, kim hazırlar ve gümrükle ilişkisi nedir: kısa rehber.',
    answer:
      'Manifest, belirli bir uçuş, sefer veya taşıt ile taşınan tüm eşyanın taşıyıcı tarafından hazırlanan toplu listesidir. Eşyanın cinsi, adedi, ağırlığı ve konşimento veya AWB referansları gibi bilgileri içerir ve gümrük kontrolünde dayanak olarak kullanılır.',
    sections: [
      {
        heading: 'Manifest ne işe yarar?',
        paragraphs: [
          'Taşıyıcı, bir seferde taşıdığı sevkiyatları tek bir listede toplar ve ilgili gümrük idaresine bildirir. Böylece sınırdan giren veya çıkan eşyanın hangi taşıma belgelerine dayandığı kayıt altına alınır.',
        ],
      },
      {
        heading: 'Manifest ile taşıma belgesi aynı şey mi?',
        paragraphs: [
          'Hayır. AWB, BL veya CMR tek bir sevkiyatın taşıma belgesidir. Manifest ise bir seferdeki sevkiyatların listesidir. Manifestteki satırlar, taşıma belgelerine referans verir; bu yüzden iki kayıt arasındaki bilgilerin birbirini tutması gerekir.',
        ],
      },
      {
        heading: 'Forwarder tarafında manifest',
        paragraphs: [
          'Konsolidasyon yapan freight forwarder’lar, kendi house belgelerini ve master belgeleri ile ilişkili bir manifest hazırlayabilir. Bilgi bir kez girildiğinde manifestin de aynı veriyle üretilmesi, tekrar yazım hatalarını azaltır.',
        ],
      },
    ],
    related: ['awb-nedir', 'hava-ithalat-operasyonu-adimlari'],
    cta: 'logiops',
  },
  {
    slug: 'ordino-nedir',
    title: 'Ordino nedir? Teslim talimatı rehberi',
    description:
      'Ordino, ithal eşyanın alıcıya teslimi için terminal veya antrepoya verilen teslim talimatıdır. Ne işe yarar, kim düzenler: kısa rehber.',
    answer:
      'Ordino, ithal edilen eşyanın alıcıya veya yetkili temsilcisine teslim edilmesi için taşıyıcı ya da acente tarafından terminal veya antrepoya verilen teslim talimatıdır. Uygulama taşıma türüne ve firmaya göre farklılık gösterebilir.',
    sections: [
      {
        heading: 'Ordino ne zaman gerekir?',
        paragraphs: [
          'Eşya varış noktasına ulaştığında antrepo veya terminal, kime teslim edeceğini bilmek ister. Ordino bu yetkiyi verir; alıcı, ilgili masraflar ve belgeler tamamlandıktan sonra eşyayı çekebilir.',
        ],
      },
      {
        heading: 'Neden takip edilmesi gerekir?',
        paragraphs: [
          'Ordinonun gecikmesi eşyanın antrepoda beklemesine ve ek masrafa yol açabilir. Operasyon ekibi hangi sevkiyatın ordinosunun verildiğini, hangisinin beklediğini kolayca görebilmelidir.',
        ],
      },
    ],
    related: ['hava-ithalat-operasyonu-adimlari', 'manifest-nedir'],
    cta: 'logiops',
  },
  {
    slug: 'ticari-fatura-nedir',
    title: 'Ticari fatura (commercial invoice) nedir?',
    description:
      'Ticari fatura, uluslararası satışta satıcının alıcıya düzenlediği belgedir. İçeriği, gümrükteki rolü ve sık yapılan hatalar: kısa rehber.',
    answer:
      'Ticari fatura (commercial invoice), uluslararası bir satışta satıcının alıcıya düzenlediği; eşyanın cinsini, miktarını, birim ve toplam bedelini ve teslim koşulunu gösteren belgedir. Gümrük işlemlerinde eşyanın değerinin dayanağıdır.',
    sections: [
      {
        heading: 'Ticari faturada neler bulunur?',
        paragraphs: ['Ülkeye ve alıcıya göre değişse de genellikle şu bilgiler yer alır.'],
        list: [
          'Satıcı ve alıcının unvanı ve adresi',
          'Fatura numarası ve tarihi',
          'Eşyanın tanımı, miktarı, birim fiyatı ve toplam bedeli',
          'Para birimi ve teslim koşulu (örneğin Incoterms)',
          'Gerekiyorsa GTİP veya HS kodu',
        ],
      },
      {
        heading: 'Neden önemlidir?',
        paragraphs: [
          'Gümrük vergileri eşyanın değeri üzerinden hesaplanır; fatura bu değerin belgesidir. Fatura ile taşıma belgesi veya çeki listesi arasında adet ve ağırlık farkı olması gümrükte sorun çıkarabilir.',
        ],
      },
    ],
    related: ['ceki-listesi-nedir', 'incoterms-nedir', 'gtip-nedir'],
    cta: 'contact',
  },
  {
    slug: 'ceki-listesi-nedir',
    title: 'Çeki listesi (packing list) nedir?',
    description:
      'Çeki listesi, bir sevkiyattaki kolilerin içeriğini, adedini ve ağırlığını gösteren belgedir. Neden gerekir, neleri içerir: kısa rehber.',
    answer:
      'Çeki listesi (packing list), bir sevkiyattaki kolilerin veya paletlerin içeriğini, adedini, brüt ve net ağırlığını ve ölçülerini gösteren belgedir. Fiyat içermez; eşyanın fiziksel olarak nasıl paketlendiğini anlatır.',
    sections: [
      {
        heading: 'Çeki listesi ne işe yarar?',
        paragraphs: [
          'Taşıyıcı, terminal ve gümrük, sevkiyatın fiziksel kontrolünü bu belgeye göre yapar. Ağırlık ve ölçüler navlun hesabında da kullanılır.',
        ],
      },
      {
        heading: 'Ticari fatura ile farkı',
        paragraphs: [
          'Ticari fatura eşyanın bedelini, çeki listesi ise paketleme bilgisini gösterir. İkisinde de aynı eşya aynı adet ve ağırlıkla yer almalıdır; farklar kontrol sırasında ek soruya yol açabilir.',
        ],
      },
    ],
    related: ['ticari-fatura-nedir', 'hacimsel-agirlik-nasil-hesaplanir'],
    cta: 'contact',
  },
  {
    slug: 'gtip-nedir',
    title: 'GTİP nedir? Gümrük Tarife İstatistik Pozisyonu',
    description:
      'GTİP, eşyanın gümrük tarifesindeki sınıflandırma kodudur. Nasıl oluşur, neden önemlidir, HS koduyla ilişkisi nedir: kısa rehber.',
    answer:
      'GTİP (Gümrük Tarife İstatistik Pozisyonu), bir eşyanın gümrük tarifesindeki sınıflandırma kodudur. Uluslararası Harmonize Sistem (HS) kodunun ilk altı hanesine ülkeye özgü ek haneler eklenerek oluşur ve vergi oranlarının belirlenmesinde kullanılır.',
    sections: [
      {
        heading: 'GTİP neden önemlidir?',
        paragraphs: [
          'Gümrük vergisi, ek mali yükümlülükler ve bazı kısıtlamalar eşyanın GTİP’ine bağlıdır. Yanlış sınıflandırma yanlış vergi ve cezalı işlemlere yol açabilir.',
        ],
      },
      {
        heading: 'HS kodu ile ilişkisi',
        paragraphs: [
          'HS kodu dünya genelinde kullanılan ortak sınıflandırmadır ve ilk altı haneyi oluşturur. Ülkeler kendi ihtiyaçlarına göre ek haneler tanımlar; Türkiye’de bu 12 haneli GTİP olarak kullanılır.',
          'Sınıflandırma uzmanlık ister. Kesin bir ürün için güncel tarife cetveline bakılmalı veya gümrük müşavirine danışılmalıdır.',
        ],
      },
    ],
    related: ['gumruk-musaviri-nedir', 'ticari-fatura-nedir'],
    cta: 'contact',
  },
  {
    slug: 'incoterms-nedir',
    title: 'Incoterms nedir? Teslim şekilleri rehberi',
    description:
      'Incoterms, uluslararası satışta alıcı ve satıcı arasında masraf, risk ve sorumluluk dağılımını belirleyen teslim şekilleridir. EXW, FOB, CIF, DAP, DDP kısaca.',
    answer:
      'Incoterms (International Commercial Terms), uluslararası ticarette satıcı ile alıcının hangi masrafı kimin üstleneceğini, riskin hangi noktada geçeceğini ve taşıma ile gümrük yükümlülüklerini kimin yerine getireceğini belirleyen standart teslim şekilleridir. Uluslararası Ticaret Odası (ICC) yayımlar; güncel sürüm Incoterms 2020’dir.',
    sections: [
      {
        heading: 'En çok karşılaşılan teslim şekilleri',
        paragraphs: ['Aşağıdaki kısa açıklamalar genel çerçevedir; sözleşmede hangi sürümün esas alındığı belirtilmelidir.'],
        list: [
          'EXW: Satıcı eşyayı kendi tesisinde hazır eder; taşıma ve ihracat dahil sonraki masraf ve riskler alıcıya aittir.',
          'FCA: Satıcı eşyayı belirlenen noktada taşıyıcıya teslim eder ve ihracat işlemlerini yapar.',
          'FOB: Deniz taşımasında eşya gemiye yüklendiği anda risk alıcıya geçer.',
          'CIF: Satıcı deniz navlunu ve sigortayı öder; risk gemiye yükleme anında alıcıya geçer.',
          'CPT ve CIP: Satıcı belirlenen varış noktasına kadar taşıma masrafını öder; CIP’te sigorta da dahildir.',
          'DAP: Satıcı eşyayı varış yerinde, boşaltılmaya hazır halde teslim eder; ithalat işlemleri alıcıdadır.',
          'DDP: Satıcı ithalat işlemleri ve vergileri dahil tüm masrafı üstlenir.',
        ],
      },
      {
        heading: 'Forwarder için neden önemli?',
        paragraphs: [
          'Teslim şekli, faturayı kimin keseceğini ve hangi masrafın kime yansıtılacağını belirler. Operasyon dosyasında bu bilginin doğru kaydedilmesi, masrafların doğru tarafa yansıtılmasını kolaylaştırır.',
        ],
      },
    ],
    related: ['ticari-fatura-nedir', 'freight-forwarder-nedir'],
    cta: 'contact',
  },
  {
    slug: 'gumruk-musaviri-nedir',
    title: 'Gümrük müşaviri nedir? Görevleri ve forwarder ile ilişkisi',
    description:
      'Gümrük müşaviri, ithalat ve ihracat beyannamelerini hazırlayan ve gümrük işlemlerini yürüten yetkili meslek mensubudur. Freight forwarder’dan farkı nedir: kısa rehber.',
    answer:
      'Gümrük müşaviri, ithalat ve ihracat gümrük beyannamelerini hazırlayıp gümrük idaresi nezdinde işlemleri yürütmeye yetkili, mevzuat uyarınca belge sahibi meslek mensubudur. Freight forwarder taşımayı organize ederken gümrük müşaviri gümrük işlemlerini yürütür.',
    sections: [
      {
        heading: 'Ne iş yapar?',
        paragraphs: [
          'Gümrük müşaviri; eşyanın sınıflandırılmasında, beyannamenin hazırlanmasında, gerekli belgelerin kontrolünde ve gümrük işlemlerinin takibinde müşterisini temsil eder.',
        ],
      },
      {
        heading: 'Freight forwarder’dan farkı',
        paragraphs: [
          'Freight forwarder, sevkiyatın taşınmasını planlar ve yönetir: taşıyıcı seçimi, rezervasyon, belge akışı. Gümrük işlemleri ise yetkili gümrük müşavirliği tarafından yapılır. İki taraf aynı sevkiyat üzerinde birlikte çalıştığı için bilgi akışı önemlidir.',
          'Gümrük müşavirliği yetkisi mevzuata bağlıdır; bir yazılım firması bu yetkiyi tek başına üstlenemez.',
        ],
      },
    ],
    related: ['freight-forwarder-nedir', 'gtip-nedir'],
    cta: 'contact',
  },
  {
    slug: 'hacimsel-agirlik-nasil-hesaplanir',
    title: 'Hacimsel ağırlık nedir, nasıl hesaplanır? (hava kargo)',
    description:
      'Hava kargoda ücretlendirilebilir ağırlık, gerçek ve hacimsel ağırlıktan büyük olanıdır. Hacimsel ağırlık formülü ve örnek hesap.',
    answer:
      'Hava kargoda navlun, gerçek (brüt) ağırlık ile hacimsel ağırlıktan büyük olana göre hesaplanır. Yaygın uygulamada hacimsel ağırlık, koli boyutlarının (en × boy × yükseklik, cm) çarpımının 6000’e bölünmesiyle kilogram olarak bulunur; taşıyıcıya göre farklı bir katsayı uygulanabilir.',
    sections: [
      {
        heading: 'Formül',
        paragraphs: [
          'Hacimsel ağırlık (kg) = en (cm) × boy (cm) × yükseklik (cm) × koli adedi ÷ 6000. Bu katsayı hava kargoda yaygın olarak kullanılır; taşıyıcının veya anlaşmanın koşulunu mutlaka kontrol edin.',
        ],
      },
      {
        heading: 'Örnek hesap',
        paragraphs: [
          '60 × 50 × 40 cm ölçülerinde 2 koli olduğunu varsayalım. Bir kolinin hacmi 120.000 cm³’tür; ikisi 240.000 cm³ eder. 240.000 ÷ 6000 = 40 kg hacimsel ağırlık. Kolilerin gerçek ağırlığı toplam 30 kg ise ücretlendirilebilir ağırlık 40 kg olur.',
        ],
      },
      {
        heading: 'Neden önemli?',
        paragraphs: [
          'Hafif ama büyük hacimli eşyada ücretlendirme hacme göre yapılır. Çeki listesindeki ölçüler bu yüzden doğru ve AWB ile tutarlı olmalıdır.',
        ],
      },
    ],
    related: ['ceki-listesi-nedir', 'awb-nedir'],
    cta: 'contact',
  },
];

export const guideBySlug = (slug: string): Guide | undefined => GUIDES.find((g) => g.slug === slug);
export const guidePath = (slug: string): string => `/rehber/${slug}`;

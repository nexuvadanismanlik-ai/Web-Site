import type { Metadata } from 'next';
import Link from 'next/link';
import { PHOTOS, photoSrcSet, photoUrl } from '../../lib/imagery';
import { ModesMerge } from '../../components/logiops/modes-merge';
import { ArrowUpRight } from 'lucide-react';
import { getSiteContent } from '../../lib/content';
import { t } from '../../lib/i18n';
import { absoluteUrl } from '../../lib/origin';
import { pageMetadata } from '../../lib/seo';
import { Breadcrumbs } from '../../components/breadcrumbs';
import { Faq } from '../../components/faq';
import { LOGIOPS_FAQ } from '../../components/logiops/faq-data';
import { Reveal, Stagger, StaggerItem } from '../../components/motion';
import {
  ScatteredVsFile,
} from '../../components/logiops/diagrams';
import { OperationFileUi } from '../../components/logiops/operation-file-ui';
import { TickFlow } from '../../components/logiops/tick-flow';
import { LogiOpsScrollDemo } from '../../components/logiops/logiops-scroll-demo';
import { LogiOpsSchema } from '../../components/logiops/schema';
import { LogiOpsAccess, LogiOpsAccessInline } from '../../components/logiops/access';
import { LOGIOPS_SIGNUP_URL, siteLinks } from '../../lib/links';
import { GUIDES, guidePath } from '../../lib/guides';
import { References } from '../../components/sections/references';

/**
 * LogiOps — the product page.
 *
 * Structured as an argument, not a feature list: the problem in the reader's
 * own week, then the single idea the product is built on, then what it does
 * today, then where it is going. Somebody scrolling should be able to answer
 * three questions — what am I buying, what does it save me, what happens next —
 * and the third must never be dressed up as the first.
 *
 * That separation is enforced visually and not only in the words. Everything
 * under "Bugün Hazır" exists; everything under "Uzun Vadeli Vizyon" is marked,
 * on a different ground, and written in the language of intent. A customer who
 * buys a promised feature and does not find it has been misled by the page,
 * whatever anybody meant by it.
 *
 * The copy lives here rather than in the CMS, unlike every other page on this
 * site, and that is a deliberate exception: this text is a set of careful
 * claims about what software does and does not do today, and the line between
 * the two is not something to leave to whoever edits a field next. The
 * headline, the calls to action and the closing words still come from the
 * panel — see the `logiops` section.
 */

const TITLE = 'LogiOps by Nexuva | Lojistik Operasyon Yazılımı (SaaS)';
const DESCRIPTION =
  'LogiOps, Nexuva’nın geliştirdiği lojistik ve dış ticaret SaaS platformudur. Operasyon, AWB, ' +
  'BL, CMR, doküman, mail, saha ve finans süreçlerini tek operasyon dosyasında birleştirir.';

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...pageMetadata({ path: '/logiops', title: TITLE, absoluteTitle: true, description: DESCRIPTION }),
    // Named the way the people who buy it search for it. Google ignores this
    // tag; it is kept as a record of the queries this page targets.
    keywords: [
      'lojistik yazılımı',
      'dış ticaret yazılımı',
      'freight forwarder yazılımı',
      'freight forwarding software',
      'lojistik operasyon yönetimi',
      'AWB yazılımı',
      'IATA acente yazılımı',
      'hava kargo operasyon yazılımı',
    ],
  };
}

/** A section heading with the house eyebrow and rule. */
function Heading({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={`display-2 text-fg ${eyebrow ? 'mt-5' : ''}`}>{title}</h2>
      {lede && <p className="prose-measure mt-5 text-base sm:text-lg">{lede}</p>}
    </div>
  );
}

/** What exists today. Plain cards on the page's own ground. */
const MVP = [
  {
    title: 'Operasyon Yönetimi',
    body: 'Operasyon dosyaları, müşteri ve taşıma bilgileri, operasyon süreçleri ve takibi.',
  },
  {
    title: 'Mail Yönetimi',
    body: 'Operasyonla ilişkili mail yönetimi ve mail referansları — yazışma dosyanın içinde kalır.',
  },
  {
    title: 'Timeline',
    body: 'Operasyonda gerçekleşen işlemlerin kronolojik olarak izlenmesi.',
  },
  {
    title: 'Doküman Yönetimi',
    body: 'Operasyonla ilişkili belgelerin oluşturulması, yüklenmesi ve yönetilmesi.',
  },
  {
    title: 'Taşıma Belgeleri',
    body: 'Air Waybill, Master Air Waybill, Bill of Lading, CMR ve manifest belgelerinin sistem içinde oluşturulması.',
  },
  {
    title: 'Muhasebe',
    body: 'Operasyon dosyasından satış faturası, alış faturası, taslak fatura ve finansal işlemler.',
  },
  {
    title: 'Talep Sistemi',
    body: 'Ekipler operasyon içinde birbirinden talep oluşturabilir; talepler operasyonla birlikte izlenir.',
  },
  {
    title: 'Data Center',
    body: 'Havayolları, havalimanları, armatörler, limanlar ve prefixler gibi referans verilerinin merkezî yönetimi.',
  },
];

/** Where the platform is going. Marked, and written as intent. */
const VISION = [
  {
    title: 'Canlı Entegrasyon',
    body:
      'Dış sistemlerden gelen bilginin doğrudan ilgili operasyon dosyasına bağlanması ' +
      'hedefleniyor — uçuş durumu, varış bilgisi, ordino durumu gibi.',
  },
  {
    title: 'Ordino Bilgileri',
    body:
      'Havayolu ve taşıyıcı tarafındaki güncel ücret, hesap ve servis bilgilerinin ' +
      'platform üzerinden paylaşılabilmesi planlanıyor.',
  },
  {
    title: 'Antrepo Entegrasyonu',
    body:
      'Antrepo ve benzeri operasyon noktalarından gelen ölçüm ve tartım verilerinin ' +
      'ilgili dosyaya otomatik işlenmesi hedefleniyor.',
  },
  {
    title: 'Müşteri Portalı',
    body:
      'Lojistik firmasının müşterilerinin operasyonlarını takip edebileceği, talep ' +
      'oluşturabileceği ayrı bir portal planlanıyor.',
  },
  {
    title: 'Gümrük',
    body:
      'Lojistik firmaları ile gümrük müşavirlerinin aynı platformda çalışabilmesi; resmî ' +
      'izinler ve mevzuat doğrultusunda entegrasyonlar hedefleniyor.',
  },
  {
    title: 'Genişleyen Finans',
    body:
      'Bugün Logo ve Uyumsoft gibi sistemlerle entegrasyon var. İleride mevzuat ve gerekli ' +
      'izinler doğrultusunda finans altyapısının derinleştirilmesi hedefleniyor.',
  },
];

export default async function LogiOpsPage() {
  const content = await getSiteContent();
  const logiops = content.logiops ?? ({} as NonNullable<typeof content.logiops>);
  const links = siteLinks(content);

  // Panel-managed where it should be: the promise at the top, the words at the
  // bottom, and both calls to action.
  const lead = t(logiops.titleLead) || 'Dış ticaret operasyonlarınızı';
  const highlight = t(logiops.titleHighlight) || 'tek dosyada yönetin';
  const subtitle =
    t(logiops.subtitle) ||
    'LogiOps; operasyon, doküman, iletişim, saha ve finans süreçlerini aynı operasyon ' +
      'dosyası üzerinde birleştiren dış ticaret operasyon platformudur.';

  return (
    <>
      <LogiOpsSchema title={TITLE} description={DESCRIPTION} />

      {/* ── 01 · Hero ──────────────────────────────────────────────────── */}
      <section
        data-dark-hero
        className="on-photo relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#0d1420] pt-36 pb-20 text-white sm:pb-24"
      >
        {/* A container port from above: the world this product works in. */}
        <img
          src={photoUrl(PHOTOS.port, 2400)}
          srcSet={photoSrcSet(PHOTOS.port)}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(8,12,20,0.9)_0%,rgba(8,12,20,0.65)_50%,rgba(8,12,20,0.25)_100%)]"
        />
        <div className="container-x grid items-end gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
            <Breadcrumbs items={[{ label: 'LogiOps', href: '/logiops' }]} className="mb-8" />
            <Reveal>
              <span className="eyebrow" data-edit="logiops.badge">
                {t(logiops.badge) || 'Nexuva Ürünü'}
              </span>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="display-1 mt-7 text-fg">
                <span data-edit="logiops.titleLead">{lead}</span>{' '}
                <span
                  className="italic"
                  style={{ color: 'var(--gold)' }}
                  data-edit="logiops.titleHighlight"
                >
                  {highlight}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="prose-measure mt-7 text-base sm:text-lg" data-edit="logiops.subtitle">
                {subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={LOGIOPS_SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  data-cta="logiops-talk"
                  data-edit="logiops.primaryCta.label"
                >
                  {t(logiops.primaryCta?.label) || 'LogiOps’u Konuşalım'}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link href="#bugun" className="btn-ghost" data-cta="logiops-explore">
                  Bugün neler hazır?
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </Link>
                {/* The sign-in, for somebody who came here to get to work
                    rather than to be persuaded. Third in the row and quieter
                    than the other two: most people arriving on this page are
                    not customers yet, and a login as the loudest control on a
                    product page tells the majority they are in the wrong
                    place. Renders nothing until an address is set. */}
                <LogiOpsAccessInline links={links} />
              </div>
            </Reveal>
          </div>

          {/* The product, drawn: one file holding documents, mail and timeline. */}
          <OperationFileUi className="hidden sm:block lg:mb-2" />
        </div>
      </section>


      {/* ── Air, sea, road → one file ───────────────────────────────── */}
      <LogiOpsScrollDemo />

      <section className="section">
        <div className="container-x">
          <Reveal>
            <Heading
              eyebrow="Hava, deniz, kara"
              title="Üç taşıma şekli, tek dosya."
              lede="Uçakla, gemiyle ya da tırla giden her yükün bilgisi aynı operasyon dosyasında toplanır; belgeler ve faturalar bu dosyadan üretilir."
            />
          </Reveal>
          <div className="mt-12">
            <ModesMerge />
          </div>
          {logiops.image && (
            <Reveal delay={0.2}>
              <div className="mt-16 overflow-hidden rounded-[var(--r-lg)] border border-overlay/15 bg-card shadow-[var(--shadow-float)]">
                <img
                  src={logiops.image}
                  alt={logiops.imageAlt ?? 'LogiOps operasyon ekranı'}
                  className="block h-auto w-full"
                  width={1600}
                  height={900}
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>


      {/* ── 02 · Problem ───────────────────────────────────────────────── */}
      <section className="section border-t border-overlay/8">
        <div className="container-x">
          <Reveal>
            <Heading
              eyebrow="Problem"
              title="Operasyon neden hâlâ dağınık?"
              lede="Bir dosya yedi ayrı yerde yaşıyor. Hiçbiri yanlış çalışmıyor — sadece hiçbiri diğerini bilmiyor."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 rounded-[var(--r-lg)] border border-overlay/10 bg-card p-6 sm:p-10">
              <ScatteredVsFile />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 04 · How it works ──────────────────────────────────────────── */}
      <section className="section border-t border-overlay/8">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <Heading
                eyebrow="Nasıl çalışır"
                title="Beş adım, tek dosya."
                lede="Her adımda girilen bilgi bir sonrakinde hazır bekler. Aynı veriyi ikinci kez yazmazsınız."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <TickFlow
                steps={[
                  { title: 'Operasyonu oluştur', body: 'Müşteri ve taşıma bilgileri bir kez girilir.' },
                  { title: 'Süreci yönet', body: 'Operasyon, saha ve muhasebe aynı dosya üzerinde çalışır.' },
                  { title: 'Belgeleri oluştur', body: 'AWB, Master AWB, BL, CMR ve manifest — dosyadaki veriyle.' },
                  { title: 'Finansal süreci yönet', body: 'Satış ve alış faturaları, taslak fatura, finansal işlemler.' },
                  { title: 'Operasyonu takip et', body: 'Timeline üzerinden tüm sürecin geçmişi.' },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* An early, quiet call to action: somebody convinced by the first two
          screens should not have to reach the bottom to act. */}
      <section className="pb-4">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[var(--r-lg)] border border-overlay/10 bg-card px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <p className="font-heading text-lg text-fg">Kendi operasyonunuzda nasıl çalıştığını görün.</p>
            <a
              href={LOGIOPS_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
              data-cta="logiops-demo-mid"
            >
              Demo Talep Et
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>


      <section id="bugun" className="section border-t border-overlay/8">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl">
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em]"
                style={{
                  border: '1px solid var(--gold)',
                  color: 'var(--gold)',
                }}
              >
                Bugün hazır
              </span>
              <h2 className="display-2 mt-6 text-fg">Bugün ne alıyorsunuz?</h2>
              <p className="prose-measure mt-5 text-base sm:text-lg">
                Aşağıdakiler bugün çalışan LogiOps kapsamındadır. Bu listenin altında kalan
                her şey gelecek vizyonudur ve öyle işaretlenmiştir.
              </p>
            </div>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.05}>
            {MVP.map((item) => (
              <StaggerItem key={item.title}>
                <div className="service-card h-full p-6">
                  <span
                    aria-hidden
                    className="block h-px w-8"
                    style={{ background: 'var(--gold)' }}
                  />
                  <h3 className="mt-4 font-heading text-base text-fg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-10 grid gap-6 border-t border-overlay/10 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-heading text-base text-fg">Merkezî referans verisi</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Havayolları, havalimanları, armatörler, limanlar, prefixler ve ülkeler tek yerden yönetilir.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-base text-fg">Mevcut muhasebe sisteminizle çalışır</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Logo ve Uyumsoft ile entegrasyon kurulabilir; LogiOps onların yerine geçmez, onlarla konuşur.
              </p>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted">
            Bugün freight forwarder, lojistik, ithalat ve ihracat firmalarının operasyon, saha ve muhasebe ekipleriyle çalışıyoruz.
          </p>
        </div>
      </section>


      {/* ── Vision: short, marked, on a different ground ───────────────── */}
      <section className="vision-band section">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white/70">
                Uzun vadeli vizyon
              </span>
              <h2 className="display-2 mt-6 text-white">Ve bu sadece başlangıç.</h2>
              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-white/65 sm:text-lg">
                Aşağıdakilerin hiçbiri bugün mevcut bir özellik değildir; hedeflenen ve planlanan yönlerdir.
              </p>
            </div>
          </Reveal>
          <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
            {VISION.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-[var(--r-lg)] border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-heading text-base text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>


      {/* ── 20 / 43 · Access ───────────────────────────────────────────── */}
      {/* Placed after the argument and before the close: by here the reader
          knows what the product is, so a sign-in and an application are the two
          things they can actually want. Above this point they would be a
          question asked too early. */}
      <LogiOpsAccess links={links} />

      {/* ── 21 / 43 · Close ────────────────────────────────────────────── */}
      <References
        meta={{
          badge: { tr: 'Referanslar', en: 'References' },
          title: { tr: 'Lojistik sektöründen firmalar', en: 'Companies from the logistics sector' },
          subtitle: { tr: '', en: '' },
        }}
        references={content.references.filter((r) => /scorpius|uğur 79/i.test(r.name))}
      />

      <section className="section" aria-labelledby="rehber-baslik">
        <div className="container-x">
          <Reveal>
            <h2 id="rehber-baslik" className="display-3 text-fg">
              Dış ticaret operasyonu rehberi
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-muted">
              AWB, CMR, manifest, Incoterms ve operasyon süreçlerine dair kısa ve açık anlatımlar.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-x-10 gap-y-2 sm:grid-cols-2" gap={0.04}>
            {GUIDES.map((g) => (
              <StaggerItem key={g.slug}>
                <Link href={guidePath(g.slug)} className="block border-b border-overlay/10 py-3 text-base text-fg transition-colors hover:text-[color:var(--gold)]">
                  {g.title}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Faq
        title="LogiOps hakkında sık sorulan sorular"
        items={LOGIOPS_FAQ}
        pageUrl={absoluteUrl('/logiops') || undefined}
      />

      <section className="section border-t border-overlay/8">
        <div className="container-x">
          <Reveal>
            <div className="cta-band relative overflow-hidden rounded-[var(--r-xl)] px-6 py-16 sm:px-16 sm:py-20">
              <div className="rule-gold absolute inset-x-16 top-0" aria-hidden />
              <h2 className="display-2 max-w-3xl text-white" data-edit="logiops.closingTitle">
                {t(logiops.closingTitle) ||
                  'Bugün işinizi yönetin. Yarın platformunuz sizinle büyüsün.'}
              </h2>
              <p
                className="mt-5 max-w-[62ch] text-base leading-relaxed text-white/70 sm:text-lg"
                data-edit="logiops.closingBody"
              >
                {t(logiops.closingBody) ||
                  'LogiOps, dış ticaret operasyonlarını bugünden dijitalleştirirken geleceğin daha bağlantılı dış ticaret altyapısına doğru gelişmek üzere tasarlanıyor.'}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={LOGIOPS_SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="logiops-demo-final"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-ink-950 shadow-[var(--shadow-float)] transition-transform duration-[--t-fast] hover:-translate-y-0.5"
                >
                  Demo Talep Et
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="#bugun"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-white/40"
                >
                  Bugün Hazır Olanları Gör
                </Link>
              </div>
              <p className="mt-6 text-sm text-white/45">
                Bugün çalışan çözümü keşfedin. Gelecekte gelişecek platformun bir parçası olun.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

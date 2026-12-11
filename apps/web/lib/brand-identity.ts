/**
 * How Nexuva describes itself to machines — one sentence, one source.
 *
 * Search engines and language models build an entity from whatever the site
 * says about itself, and when the home page, the footer, JSON-LD and llms.txt
 * each phrase it differently, the entity comes out blurred: an "agency" here, a
 * "software company" there, LogiOps sometimes a product and sometimes another
 * name for the company. Every machine-facing description reads from here.
 *
 * Status: APPROVED by the owner (21.11.2026); re-written on 11.12.2026 when the owner repositioned Nexuva as a technology and business-solutions company that builds its own products. Nexuva is the parent
 * brand; LogiOps is a product brand. Change it here and every machine-facing
 * surface follows.
 */
export const BRAND_DEFINITION =
  'Nexuva, kendi teknoloji ürünlerini geliştiren ve işletmelere yönelik teknoloji ve iş ' +
  'çözümleri sunan bir şirkettir. Ürünleri LogiOps ve Ravena’dır.';

/**
 * Ravena: the second Nexuva product, still in development. Described only as
 * far as the owner has described it (11.12.2026) — no feature list, no claim
 * that it can be used today.
 */
export const RAVENA_DEFINITION =
  'Ravena, Nexuva’nın geliştirmekte olduğu bir üründür: işletmelerin kurumsal web sitesi, landing page, dijital ' +
  'varlık, SEO altyapısı, yönetim ve otomasyon ihtiyaçlarını tek çözüm yaklaşımı altında ' +
  'bir araya getirmeyi hedefler. İlk aşamada diş klinikleri ve randevu odaklı işletmelere ' +
  'yöneliktir.';

/**
 * LogiOps: a product brand under Nexuva, never another name for it and never
 * the basis of Nexuva's identity.
 */
export const LOGIOPS_DEFINITION =
  'LogiOps, Nexuva tarafından geliştirilen ayrı bir lojistik ve dış ticaret yazılım ' +
  'ürünüdür. Operasyon bilgisi bir kez girilir ve AWB, manifest, fatura, muhasebe ve ' +
  'doküman süreçlerinde yeniden kullanılır.';

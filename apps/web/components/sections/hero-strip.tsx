import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

/**
 * Four things Nexuva does, as a glass strip at the foot of the hero.
 *
 * Every entry is a real product or service line and links to where it is
 * explained. There is deliberately no row of statistics here: none of the
 * figures a strip like this usually carries (clients, projects, years of
 * experience) has been verified, and a number on a company's front page is
 * read as a claim.
 *
 * Static markup — no script — so it is present with JavaScript off, and the
 * only motion is the hero's own CSS rise.
 */
const ITEMS = [
  {
    name: 'LogiOps',
    text: 'Lojistik ve dış ticaret operasyonları için SaaS platformu.',
    href: '/logiops',
  },
  {
    name: 'Ravena',
    text: 'Sektöre özel web siteleri üreten, yöneten ve otomatik e-posta gönderen platform.',
    href: '/#urunler',
  },
  {
    name: 'Yazılım ve otomasyon',
    text: 'İş süreçleri için yazılım çözümleri ve yapay zekâ destekli otomasyon.',
    href: '/services',
  },
  {
    name: 'Danışmanlık',
    text: 'İş geliştirme ve dijital dönüşüm danışmanlığı.',
    href: '/services',
  },
] as const;

export function HeroStrip() {
  return (
    <nav
      aria-label="Nexuva ürün ve hizmetleri"
      className="hero-rise mt-14 grid overflow-hidden rounded-[var(--r-lg)] border border-white/15 bg-white/[0.07] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4"
      style={{ animationDelay: '0.85s' }}
    >
      {ITEMS.map((item, i) => (
        <Link
          key={item.name}
          href={item.href}
          data-cta={`hero-strip-${i}`}
          className="group relative flex flex-col gap-2 border-white/10 p-5 transition-colors hover:bg-white/[0.08] sm:p-6 [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-t-0 lg:[&:not(:first-child)]:border-l"
        >
          <span className="flex items-center justify-between gap-3 font-heading text-lg text-white">
            {item.name}
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[color:var(--gold)] opacity-70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </span>
          <span className="text-sm leading-relaxed text-white/65">{item.text}</span>
          <span
            aria-hidden
            className="absolute inset-x-5 bottom-0 h-px origin-left scale-x-0 bg-[color:var(--gold)] transition-transform duration-500 group-hover:scale-x-100 sm:inset-x-6"
          />
        </Link>
      ))}
    </nav>
  );
}

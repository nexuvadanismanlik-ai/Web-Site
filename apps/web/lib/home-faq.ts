import type { FaqItem } from '../components/faq';
import { BRAND_DEFINITION, LOGIOPS_DEFINITION } from './brand-identity';

/**
 * Questions answered on the home page, and in its FAQ markup.
 *
 * Every answer stands on its own, because that is how it gets quoted, and
 * describes the company as it is: its own products LogiOps and Ravena. Nothing
 * here promises results or mentions services Nexuva does not offer.
 */
export const HOME_FAQ: FaqItem[] = [
  {
    question: 'Nexuva ne yapar?',
    answer: BRAND_DEFINITION,
  },
  {
    question: 'Nexuva’nın ürünleri nelerdir?',
    answer:
      'LogiOps, lojistik ve dış ticaret operasyonlarını tek dosyada yöneten bir platformdur. Ravena, işletmelerin dijital ihtiyaçlarını bir araya getirmeyi hedefleyen, şu anda geliştirme aşamasındaki ikinci üründür.',
  },
  {
    question: 'Ravena kullanıma açık mı?',
    answer:
      'Hayır. Ravena geliştirme aşamasındadır; ilk aşamada diş klinikleri ve randevu odaklı işletmelere yöneliktir. Bilgi almak için iletişim formunu kullanabilirsiniz.',
  },
  {
    question: 'LogiOps nedir?',
    answer: LOGIOPS_DEFINITION,
  },
  {
    question: 'Nexuva ile çalışmaya nasıl başlanır?',
    answer:
      'İletişim formu veya info@nexuva.tr adresi üzerinden yazılır. İlk görüşmede ihtiyaç konuşulur, ardından kapsam ve yol haritası paylaşılır.',
  },
];

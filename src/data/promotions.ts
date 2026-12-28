export interface PromotionItem {
  id: string;
  active: boolean;
  /** ISO date string YYYY-MM-DD — expired promotions automatically hide on build */
  validUntil: string;
  featuredOnBanner?: boolean;
  badge: { en: string; es: string };
  title: { en: string; es: string };
  subtitle: { en: string; es: string };
  promoPrice: string;
  regularPrice?: string;
  savingsTag: { en: string; es: string };
  mentionCode: string;
  includes: { en: string[]; es: string[] };
}

/**
 * SOUTHERN GRACE WELLNESS — SEASONAL PROMOTIONS & PACKAGES
 * --------------------------------------------------------------------------
 * Update monthly! Flip `active: false` or let `validUntil` pass to hide
 * expired offers automatically.
 */
export const promotions: PromotionItem[] = [
  {
    id: 'hydrafacial-redlight-pairing',
    active: true,
    validUntil: '2027-03-31',
    featuredOnBanner: true,
    badge: { en: 'Studio Favorite', es: 'Favorito del Estudio' },
    title: {
      en: 'Extended HydraFacial + Red Light Finishing',
      es: 'HydraFacial Extendido + Luz Roja',
    },
    subtitle: {
      en: 'Unwind for up to two full hours with our signature HydraFacial paired with calming red light therapy and complimentary custom tea.',
      es: 'Relájate hasta por dos horas con nuestro HydraFacial signature combinado con terapia de luz roja y té artesanal de cortesía.',
    },
    promoPrice: '$280',
    regularPrice: '$315',
    savingsTag: { en: 'Complimentary Red Light Add-On', es: 'Luz Roja Incluida' },
    mentionCode: 'GRACEGLOW',
    includes: {
      en: [
        'Unhurried 1 to 2 hour Signature HydraFacial',
        'Soothing Red Light LED finishing session',
        'Cozy waiting lounge with custom-blended tea',
      ],
      es: [
        'HydraFacial Signature sin prisas (1 a 2 horas)',
        'Sesión calmante de cierre con luz LED roja',
        'Sala acogedora con té artesanal de cortesía',
      ],
    },
  },
  {
    id: 'redlight-intro-bundle',
    active: true,
    validUntil: '2027-03-31',
    badge: { en: 'Wellness Pack', es: 'Paquete Bienestar' },
    title: {
      en: 'Red Light Reset — 3-Session Intro Pack',
      es: 'Reinicio con Luz Roja — Paquete de 3 Sesiones',
    },
    subtitle: {
      en: 'New to red light therapy? Try three calm recovery sessions to experience how consistent light therapy supports comfort and glow.',
      es: '¿Primera vez con terapia de luz roja? Prueba tres sesiones relajantes para sentir los beneficios de la constancia.',
    },
    promoPrice: '$110',
    regularPrice: '$135',
    savingsTag: { en: 'Save $25', es: 'Ahorra $25' },
    mentionCode: 'REDLIGHT3',
    includes: {
      en: [
        '3 targeted or full-body red light sessions',
        'Personalized session guidance on your first visit',
        '10% off any Pure Encapsulations® or Earth Fed Muscle® tub',
      ],
      es: [
        '3 sesiones de terapia de luz roja',
        'Orientación personalizada en tu primera visita',
        '10% de descuento en Pure Encapsulations® o Earth Fed Muscle®',
      ],
    },
  },
  {
    id: 'shelf-wellness-bundle',
    active: true,
    validUntil: '2027-04-30',
    badge: { en: 'Retail Special', es: 'Especial en Tienda' },
    title: {
      en: 'Daily Wellness Shelf Bundle (Protein + Supplement)',
      es: 'Paquete Diario de Tienda (Proteína + Suplemento)',
    },
    subtitle: {
      en: 'Pair any Earth Fed Muscle® protein tub with a Pure Encapsulations® daily supplement and save on in-studio pickup.',
      es: 'Combina cualquier bote de proteína Earth Fed Muscle® con un suplemento Pure Encapsulations® y ahorra al recoger en clínica.',
    },
    promoPrice: '10% Off',
    savingsTag: { en: 'In-Studio Bundle', es: 'Paquete en Clínica' },
    mentionCode: 'WELLNESS10',
    includes: {
      en: [
        'Any stocked Earth Fed Muscle® protein or collagen tub',
        'Any Pure Encapsulations® vitamin or mineral formula',
        'Quick front-desk pickup in Harlingen',
      ],
      es: [
        'Cualquier bote de proteína o colágeno Earth Fed Muscle®',
        'Cualquier fórmula de vitaminas Pure Encapsulations®',
        'Recolección rápida en recepción en Harlingen',
      ],
    },
  },
];

export function getActivePromotions(referenceDate = new Date()): PromotionItem[] {
  const todayIso = referenceDate.toISOString().slice(0, 10);
  return promotions.filter((promo) => promo.active && promo.validUntil >= todayIso);
}

export function formatPromoDate(isoDate: string, lang: 'en' | 'es'): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-US' : 'en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

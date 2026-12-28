export type ServiceCategory = 'hydrafacial' | 'red-light' | 'consultations';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: { en: string; es: string };
  description: { en: string; es: string };
  price: string;
  priceUnit?: { en: string; es: string };
  duration: string;
  popular?: boolean;
  requiresConsultation?: boolean;
}

export const serviceCategories: Record<
  ServiceCategory,
  { en: string; es: string }
> = {
  hydrafacial: { en: 'HydraFacial', es: 'HydraFacial' },
  'red-light': { en: 'Red Light Therapy', es: 'Terapia de Luz Roja' },
  consultations: { en: 'Wellness & Consults', es: 'Bienestar y Consultas' },
};

/**
 * SOUTHERN GRACE WELLNESS — SERVICES & TRANSPARENT PRICING
 * --------------------------------------------------------------------------
 * Update exact prices/durations anytime as the owner confirms her final menu.
 */
export const services: ServiceItem[] = [
  {
    id: 'signature-extended-hydrafacial',
    category: 'hydrafacial',
    name: {
      en: 'Signature Extended HydraFacial',
      es: 'HydraFacial Signature Extendido',
    },
    description: {
      en: 'Our unhurried, deeply restorative full-experience HydraFacial—deep pore cleansing, gentle resurfacing, painless extractions, customized serum infusion, and calming finishing care in a cozy private room.',
      es: 'Nuestro HydraFacial completo y sin prisas: limpieza profunda de poros, exfoliación suave, extracciones sin dolor, infusión personalizada de sueros y cuidado calmante en cabina privada.',
    },
    price: '$280',
    priceUnit: { en: 'full session', es: 'sesión completa' },
    duration: '60 – 120 min',
    popular: true,
  },
  {
    id: 'hydrafacial-led-upgrade',
    category: 'hydrafacial',
    name: {
      en: 'HydraFacial + Red Light Finishing',
      es: 'HydraFacial + Cierre con Luz Roja',
    },
    description: {
      en: 'Pair our restorative HydraFacial with soothing red and near-infrared LED light therapy to calm redness, support collagen, and leave skin visibly refreshed.',
      es: 'Combina nuestro HydraFacial restaurador con terapia de luz LED roja para calmar la piel, apoyar el colágeno y lograr luminosidad inmediata.',
    },
    price: '$315',
    priceUnit: { en: 'combined session', es: 'sesión combinada' },
    duration: '90 – 120 min',
    popular: true,
  },
  {
    id: 'red-light-single',
    category: 'red-light',
    name: {
      en: 'Red Light Therapy Session',
      es: 'Sesión de Terapia de Luz Roja',
    },
    description: {
      en: 'Relaxing, non-invasive red and near-infrared light session designed to support natural recovery, joint comfort, inflammation relief, and healthy skin vitality.',
      es: 'Sesión relajante no invasiva de luz roja e infrarroja cercana diseñada para apoyar recuperación natural, alivio de inflamación y vitalidad de la piel.',
    },
    price: '$45',
    priceUnit: { en: 'per session · ask to confirm', es: 'por sesión · confirmar' },
    duration: '20 – 30 min',
    popular: true,
  },
  {
    id: 'red-light-package',
    category: 'red-light',
    name: {
      en: 'Red Light Therapy — 5-Session Pack',
      es: 'Terapia de Luz Roja — Paquete de 5 Sesiones',
    },
    description: {
      en: 'Consistency is where red light therapy shines. Save with a multi-session wellness pack for ongoing recovery, energy, and skin support.',
      es: 'La constancia potencia la terapia de luz roja. Ahorra con un paquete de sesiones para bienestar continuo, recuperación y cuidado de la piel.',
    },
    price: '$195',
    priceUnit: { en: '5 sessions · ask to confirm', es: '5 sesiones · confirmar' },
    duration: '20 – 30 min each',
    popular: true,
  },
  {
    id: 'supplement-walkthrough',
    category: 'consultations',
    name: {
      en: 'Supplement & Wellness Shelf Walkthrough',
      es: 'Orientación de Suplementos y Bienestar',
    },
    description: {
      en: 'Not sure which Pure Encapsulations® vitamin or Earth Fed Muscle® protein fits your daily routine? Stop in, enjoy a cup of tea, and talk through our stocked essentials one-on-one.',
      es: '¿No sabes qué suplemento Pure Encapsulations® o proteína Earth Fed Muscle® se adapta mejor a tu rutina? Pasa por un té y revisamos juntos nuestras opciones disponibles.',
    },
    price: 'Complimentary',
    duration: '15 – 20 min',
  },
];

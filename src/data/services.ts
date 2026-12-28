export type ServiceCategory =
  | 'hydrafacial'
  | 'injectables'
  | 'red-light'
  | 'consultations';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: { en: string; es: string };
  description: { en: string; es: string };
  price: string;
  priceUnit?: { en: string; es: string };
  duration: string;
  providerNote?: { en: string; es: string };
  popular?: boolean;
}

export const serviceCategories: Record<
  ServiceCategory,
  { en: string; es: string; intro: { en: string; es: string } }
> = {
  hydrafacial: {
    en: 'HydraFacial Treatments',
    es: 'Tratamientos HydraFacial',
    intro: {
      en: 'Unhurried, restorative facials in a calm private room.',
      es: 'Faciales restauradores y sin prisas en cabina privada.',
    },
  },
  injectables: {
    en: 'Injectables & Medical Aesthetics',
    es: 'Inyectables y Estética Médica',
    intro: {
      en: 'Scheduled by appointment with our visiting Texas-licensed Nurse Practitioners.',
      es: 'Agendados con cita previa junto a nuestras Enfermeras Practicantes (NP) con licencia en Texas.',
    },
  },
  'red-light': {
    en: 'Red Light Therapy',
    es: 'Terapia de Luz Roja',
    intro: {
      en: 'Gentle, non-invasive sessions supporting comfort, recovery, and skin vitality.',
      es: 'Sesiones suaves no invasivas para comodidad, recuperación y vitalidad de la piel.',
    },
  },
  consultations: {
    en: 'Wellness & Supplement Consultations',
    es: 'Consultas de Bienestar y Suplementos',
    intro: {
      en: 'One-on-one guidance for Pure Encapsulations® vitamins and Earth Fed Muscle® proteins.',
      es: 'Orientación personal sobre vitaminas Pure Encapsulations® y proteínas Earth Fed Muscle®.',
    },
  },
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
      en: 'Our unhurried, deeply restorative full-experience HydraFacial—deep pore cleansing, gentle resurfacing, painless extractions, customized serum infusion, and calming finishing care.',
      es: 'Nuestro HydraFacial completo y sin prisas: limpieza profunda de poros, exfoliación suave, extracciones sin dolor, infusión personalizada de sueros y cuidado calmante.',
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
    id: 'dermal-fillers',
    category: 'injectables',
    name: {
      en: 'Dermal Fillers (Lips, Cheeks & Facial Balancing)',
      es: 'Rellenos Dérmicos (Labios, Mejillas y Armonización)',
    },
    description: {
      en: 'Natural-looking hydration, gentle volume restoration, and balanced facial contouring customized during an in-person clinical consultation.',
      es: 'Hidratación de aspecto natural, restauración suave de volumen y contorno facial equilibrado tras consulta clínica en persona.',
    },
    price: 'Ask for Quote',
    priceUnit: { en: 'per syringe · consult included', es: 'por jeringa · incluye consulta' },
    duration: '45 – 60 min',
    providerNote: {
      en: 'By Appointment · Licensed Nurse Practitioner',
      es: 'Con Cita Previa · Enfermera Practicante (NP)',
    },
    popular: true,
  },
  {
    id: 'neurotoxins',
    category: 'injectables',
    name: {
      en: 'Wrinkle Relaxers (Neurotoxins)',
      es: 'Relajantes de Líneas de Expresión (Neurotoxinas)',
    },
    description: {
      en: 'Soften forehead lines, frown lines, and crow’s feet while keeping natural, rested facial expression.',
      es: 'Suaviza líneas de frente, entrecejo y patas de gallo conservando una expresión fresca y natural.',
    },
    price: 'Ask for Rate',
    priceUnit: { en: 'per unit · NP appointment', es: 'por unidad · cita con NP' },
    duration: '30 min',
    providerNote: {
      en: 'By Appointment · Licensed Nurse Practitioner',
      es: 'Con Cita Previa · Enfermera Practicante (NP)',
    },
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

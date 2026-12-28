export interface SuitePartner {
  id: string;
  specialty: { en: string; es: string };
  title: { en: string; es: string };
  description: { en: string; es: string };
  bookingNote: { en: string; es: string };
  /** Optional direct contact/Instagram/booking URL when ready */
  contactUrl?: string;
}

/**
 * INDEPENDENT STUDIO SUITE PARTNERS
 * --------------------------------------------------------------------------
 * These specialists lease private suites inside Southern Grace Wellness
 * independently (no profit split, separate scheduling and operations).
 * Update with each specialist's name, Instagram, or booking link anytime!
 */
export const suitePartners: SuitePartner[] = [
  {
    id: 'sonography-suite',
    specialty: {
      en: 'Independent Suite · Diagnostic & Wellness Ultrasound',
      es: 'Cabina Independiente · Ultrasonido y Sonografía',
    },
    title: {
      en: 'In-House Sonographer',
      es: 'Sonografista en Estudio',
    },
    description: {
      en: 'Dedicated private ultrasound and sonography suite located right inside Southern Grace Wellness for a calm, comfortable local experience.',
      es: 'Cabina privada dedicada a servicios de ultrasonido y sonografía ubicada dentro de Southern Grace Wellness para una experiencia tranquila y cómoda.',
    },
    bookingNote: {
      en: 'Operates independently · Ask us for direct scheduling contact',
      es: 'Opera de forma independiente · Pídenos su contacto directo para citas',
    },
  },
  {
    id: 'lash-suite',
    specialty: {
      en: 'Independent Suite · Custom Lash Artistry',
      es: 'Cabina Independiente · Extensiones y Diseño de Pestañas',
    },
    title: {
      en: 'In-House Lash Artist',
      es: 'Especialista en Pestañas',
    },
    description: {
      en: 'Private lash studio offering custom sets, refills, and natural lash enhancements under the same cozy roof on Bell Street.',
      es: 'Estudio privado de pestañas con sets personalizados, retoques y realce natural bajo el mismo techo acogedor en Bell Street.',
    },
    bookingNote: {
      en: 'Operates independently · Ask us for direct scheduling contact',
      es: 'Opera de forma independiente · Pídenos su contacto directo para citas',
    },
  },
];

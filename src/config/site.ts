export type Locale = 'en' | 'es';

export type BookingMode = 'direct' | 'vagaro';

/**
 * SOUTHERN GRACE WELLNESS — CENTRAL SITE CONFIGURATION
 * --------------------------------------------------------------------------
 * Real business details verified from Google Business Profile (Harlingen, TX).
 * Flip `booking.mode` from `'direct'` to `'vagaro'` anytime when ready.
 */
export const siteConfig = {
  name: 'Southern Grace Wellness',
  shortName: 'Southern Grace',
  subtitle: 'Wellness in Harlingen',
  siteUrl: 'https://southerngracewellness.com', // Update once final domain is registered
  tagline: {
    en: 'HydraFacial, Injectables, Red Light Therapy & Supplements in Harlingen, TX',
    es: 'HydraFacial, Inyectables, Terapia de Luz Roja y Suplementos en Harlingen, TX',
  },

  contact: {
    phoneDisplay: '(956) 368-0836',
    phoneE164: '+19563680836',
    email: 'hello@southerngracewellness.com', // TODO: Confirm owner's business email
    instagramHandle: '@southerngracewellness', // TODO: Confirm exact Instagram handle
    instagramUrl: 'https://www.instagram.com/',
    facebookUrl: 'https://www.facebook.com/',
  },

  location: {
    building: 'The Bell Professional Center',
    street: '1901 Bell St, Ste A',
    city: 'Harlingen',
    state: 'TX',
    zip: '78550',
    country: 'US',
    region: 'Rio Grande Valley',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Southern+Grace+Wellness+1901+Bell+St+Ste+A+Harlingen+TX+78550',
    // TODO: Replace with exact Google "Ask for Reviews" short link (g.page/r/.../review)
    googleReviewUrl:
      'https://www.google.com/maps/search/?api=1&query=Southern+Grace+Wellness+1901+Bell+St+Ste+A+Harlingen+TX+78550',
    coordinates: {
      latitude: 26.1748529,
      longitude: -97.675895,
    },
    serviceAreas: [
      'Harlingen',
      'San Benito',
      'Brownsville',
      'Los Fresnos',
      'La Feria',
      'Mercedes',
      'Weslaco',
      'South Padre Island',
    ],
  },

  hours: [
    {
      days: { en: 'Tuesday – Friday', es: 'Martes – Viernes' },
      time: '9:00 AM – 5:00 PM',
      schemaDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
    {
      days: { en: 'Saturday', es: 'Sábado' },
      time: '9:00 AM – 12:00 PM',
      schemaDays: ['Saturday'],
      opens: '09:00',
      closes: '12:00',
    },
    {
      days: { en: 'Sunday – Monday', es: 'Domingo – Lunes' },
      time: { en: 'Closed', es: 'Cerrado' },
      schemaDays: [],
      opens: '',
      closes: '',
    },
  ],

  /**
   * BOOKING STRATEGY TOGGLE
   * - 'direct': Primary CTAs open SMS / Call to schedule directly with the owner.
   * - 'vagaro': Primary CTAs route directly to the Vagaro booking page.
   */
  booking: {
    mode: 'direct' as BookingMode,
    vagaroUrl: 'https://www.vagaro.com/',
    showSecondaryVagaroLink: false,
  },

  reviews: {
    rating: '5.0',
    count: 4,
    highlights: [
      {
        author: 'Sue C.',
        quote: {
          en: 'From the great services they offer, beautiful and welcoming environment to the amazing customer service, they are second to none. Stop by for red light therapy and check out the supplements they have in stock!',
          es: 'Desde los excelentes servicios y el ambiente acogedor hasta la atención al cliente insuperable. Pasa por terapia de luz roja y conoce los suplementos que tienen disponibles.',
        },
      },
      {
        author: 'Christina L.',
        quote: {
          en: 'Brought my mom here to get more information on red light therapy. We ended up leaving feeling truly informed on natural ways to support pain and inflammation. Definitely recommend.',
          es: 'Traje a mi mamá para conocer la terapia de luz roja y salimos súper bien informadas sobre opciones naturales para aliviar dolor e inflamación. Totalmente recomendado.',
        },
      },
      {
        author: 'Treston B.',
        quote: {
          en: 'The team at Southern Grace Wellness makes you feel like family. Super hospitable and cozy, comforting vibes as soon as you enter—with an amazing selection of supplements and vitamins.',
          es: 'El equipo de Southern Grace Wellness te hace sentir como en familia. Un ambiente súper acogedor desde que entras y una excelente selección de suplementos y vitaminas.',
        },
      },
    ],
  },

  /**
   * COMPLIANCE & TRANSPARENCY NOTICES
   * Covers studio facials/red light, by-appointment Nurse Practitioner
   * injectables (Texas Medical Board delegation), retail supplements (FDA DSHEA),
   * and independent studio suite partners.
   * TODO: Add supervising physician's exact name/credentials in `medicalDirector`
   * once confirmed with the owner before final public ad launch.
   */
  compliance: {
    medicalDirector: '', // e.g. 'Dr. Jane Smith, MD' — automatically displayed when filled in
    wellnessStatement: {
      en: 'Southern Grace Wellness offers HydraFacials, Red Light Therapy, curated retail supplements, and by-appointment injectable aesthetics in Harlingen, Texas.',
      es: 'Southern Grace Wellness ofrece HydraFaciales, Terapia de Luz Roja, suplementos seleccionados y estética inyectable con cita previa en Harlingen, Texas.',
    },
    npSupervisionStatement: {
      en: 'Injectable treatments (such as neurotoxins and dermal fillers) are scheduled by appointment only and performed by Texas-licensed Nurse Practitioners operating under physician delegation and medical supervision.',
      es: 'Los tratamientos inyectables (como neurotoxinas y rellenos dérmicos) se agendan únicamente con cita previa y son realizados por Enfermeras Practicantes (NP) con licencia en Texas bajo supervisión médica.',
    },
    fdaSupplementDisclaimer: {
      en: 'Statements regarding dietary supplements (including Pure Encapsulations® and Earth Fed Muscle®) have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.',
      es: 'Las declaraciones sobre suplementos alimenticios (incluyendo Pure Encapsulations® y Earth Fed Muscle®) no han sido evaluadas por la FDA y no tienen como fin diagnosticar, tratar, curar ni prevenir enfermedades.',
    },
    resultsDisclaimer: {
      en: 'Individual results vary. Pricing shown is transparent and updated regularly; medical treatments require an in-person clinical evaluation to confirm eligibility.',
      es: 'Los resultados individuales varían. Los precios mostrados son transparentes y se actualizan regularmente; los tratamientos médicos requieren evaluación clínica en persona.',
    },
    independentPartnersNotice: {
      en: 'Independent specialists operating inside Southern Grace Wellness lease private studio suites and manage their own scheduling, pricing, and client care separately.',
      es: 'Los especialistas independientes dentro de Southern Grace Wellness rentan cabinas privadas y administran sus propias citas, precios y atención por separado.',
    },
  },
} as const;

export function getTelHref(): string {
  return `tel:${siteConfig.contact.phoneE164}`;
}

export function getSmsHref(message: string): string {
  return `sms:${siteConfig.contact.phoneE164}?&body=${encodeURIComponent(message)}`;
}

export function getBookingCta(lang: Locale, topic?: string) {
  if (siteConfig.booking.mode === 'vagaro') {
    return {
      href: siteConfig.booking.vagaroUrl,
      external: true,
      label: lang === 'es' ? 'Reservar en Vagaro' : 'Book on Vagaro',
    };
  }

  const defaultMsg =
    lang === 'es'
      ? topic
        ? `Hola ${siteConfig.name}, me gustaría agendar una cita o preguntar sobre: ${topic}.`
        : `Hola ${siteConfig.name}, me gustaría agendar una cita.`
      : topic
        ? `Hi ${siteConfig.name}, I'd like to schedule an appointment or ask about: ${topic}.`
        : `Hi ${siteConfig.name}, I'd like to schedule an appointment.`;

  return {
    href: getSmsHref(defaultMsg),
    external: false,
    label: lang === 'es' ? 'Agendar por mensaje' : 'Text to book',
  };
}

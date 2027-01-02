import type { Locale } from '@/config/site';

export const routeMap = {
  home: { en: '/', es: '/es/' },
  services: { en: '/services', es: '/es/servicios' },
  products: { en: '/products', es: '/es/productos' },
  promotions: { en: '/promotions', es: '/es/promociones' },
  about: { en: '/about', es: '/es/nosotros' },
  contact: { en: '/contact', es: '/es/contacto' },
  legal: { en: '/legal', es: '/es/legal' },
} as const;

export type RouteKey = keyof typeof routeMap;

export const ui = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      products: 'Supplements',
      promotions: 'Specials',
      about: 'Studio',
      contact: 'Contact',
      callNow: 'Call Us',
      switchLang: 'Español',
    },
    banner: {
      viewAll: 'View Specials',
    },
    home: {
      eyebrow: '1901 Bell St, Ste A · Harlingen, TX',
      heroTitle: 'Cozy care that feels like home.',
      heroSubtitle:
        'Slow down with unhurried HydraFacials, Red Light Therapy, by-appointment Nurse Practitioner injectables, and our stocked Pure Encapsulations and Earth Fed Muscle shelf—right in a cozy Harlingen studio.',
      primaryCta: 'Text to book',
      secondaryCta: 'See services & pricing',
      promosHeading: 'This season’s specials',
      promosSub: 'Seasonal studio offers available now at our Bell Street location in Harlingen.',
      viewAllPromos: 'All Specials',
      servicesHeading: 'Treatments & Pricing',
      servicesSub:
        'Clear, upfront pricing with zero rush. Every visit is scheduled personally with our owner by text or phone.',
      viewAllServices: 'Full Services Menu',
      productsHeading: 'Supplements & Protein Shelf',
      productsSub:
        'Practitioner-grade Pure Encapsulations vitamins and clean Earth Fed Muscle grass-fed protein tubs stocked right here in Harlingen.',
      viewAllProducts: 'Browse All Stocked Products',
      whyHeading: 'A Studio That Feels Like Home',
      whyBody:
        'Step inside Southern Grace Wellness on Bell Street and the rush stays outside. From complimentary custom-blended teas in our cozy waiting area to unhurried one-to-two-hour HydraFacials and relaxing red light therapy, every visit is personal, warm, and comfortable.',
      partnersHeading: 'Inside Our Studio',
      partnersSub:
        'Alongside our facial and wellness care, we host independent specialists who lease private suites under our roof.',
      reviewsEyebrow: '5.0 Rated on Google · Harlingen, TX',
      reviewsHeading: 'Words From Our Guests',
      leaveReviewCta: 'Leave a Google Review',
      faqHeading: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'How do I book an appointment?',
          a: 'Booking is simple and personal—tap "Text to Book" or call (956) 368-0836. Our owner schedules directly with you to find the best time and answer any questions beforehand.',
        },
        {
          q: 'How long is your Signature HydraFacial?',
          a: 'We never rush a facial. Our Signature Extended HydraFacial lasts one to two full hours ($280) so your skin receives thorough, calm, restorative attention from start to finish.',
        },
        {
          q: 'How do injectable appointments (fillers & neurotoxins) work?',
          a: 'Our Texas-licensed Nurse Practitioners come into the studio specifically for scheduled client bookings. Text or call (956) 368-0836 so we can coordinate a convenient appointment time and clinical consultation.',
        },
        {
          q: 'Can I stop by just to buy Pure Encapsulations or Earth Fed Muscle?',
          a: 'Yes! You do not need an appointment to shop our supplement and protein shelf. Text us ahead if you want us to verify a flavor or hold a bottle or tub at the front desk.',
        },
      ],
      ctaBannerTitle: 'Come Visit Us on Bell Street',
      ctaBannerBody:
        'Text or call us directly to schedule a HydraFacial, try Red Light Therapy, or reserve supplements for pickup. Hablamos Español.',
    },
    servicesPage: {
      title: 'Services & Transparent Pricing',
      subtitle:
        'Unhurried HydraFacials, by-appointment Nurse Practitioner injectables, and relaxing Red Light Therapy in Harlingen, TX. Scroll to view everything openly—no hidden menus.',
      allCategories: 'All Services',
      popularBadge: 'Popular',
      inquireBtn: 'Text to book',
      pricingNote:
        'All prices are listed in USD. Package savings and current studio specials may apply—check our Specials page before texting.',
    },
    productsPage: {
      title: 'Supplements & Protein Shelf',
      subtitle:
        'We stock trusted Pure Encapsulations® vitamins and clean Earth Fed Muscle® grass-fed protein tubs right in our Harlingen studio. Text us to check inventory or hold items for quick pickup.',
      allCategories: 'All Products',
      pickupBadge: 'In-Studio Pickup',
      reserveBtn: 'Text to reserve',
      notOnlineNote:
        'All supplements and protein tubs are purchased directly in-studio in Harlingen so we can guarantee authentic storage and help you choose the right fit.',
    },
    promotionsPage: {
      title: 'Specials & Studio Packages',
      subtitle:
        'Seasonal pairings and savings on HydraFacials, Red Light Therapy packs, and in-studio supplement bundles. Mention the code when texting or calling.',
      claimBtn: 'Text to claim',
      validThrough: 'Valid through',
      codeLabel: 'Mention',
      emptyState:
        'No active specials are posted right now—text us at (956) 368-0836 to ask about upcoming studio offers.',
      termsHeading: 'Offer Notes & Transparency',
      termsBody:
        'Specials cannot be combined with other discounts unless noted. Individual results vary. Please text or call to confirm current availability.',
    },
    aboutPage: {
      title: 'About Southern Grace Wellness',
      subtitle:
        'Comfortable, unhurried skincare and wellness hospitality in Harlingen, Texas.',
      storyHeading: 'Southern Hospitality Meets Restorative Care',
      storyP1:
        'Southern Grace Wellness was built to feel different from rushed clinics. Located at The Bell Professional Center on Bell Street in Harlingen, our studio welcomes you with warm lighting, cozy seating, custom-blended teas, and unhurried one-on-one care.',
      storyP2:
        'Whether you are spending up to two peaceful hours in our HydraFacial room, recharging with Red Light Therapy, or picking up Pure Encapsulations supplements and Earth Fed Muscle protein tubs, our goal is simple: make you feel like family.',
      standardsHeading: 'What Sets Our Studio Apart',
      standards: [
        'Unhurried 1–2 hour HydraFacial sessions focused on comfort and real skin care',
        'Relaxing Red Light Therapy sessions and affordable multi-session packs',
        'Carefully vetted Pure Encapsulations® and Earth Fed Muscle® retail shelf',
        'Direct, personal scheduling with our owner—no confusing booking portals',
      ],
    },
    contactPage: {
      title: 'Contact & Direct Scheduling',
      subtitle:
        'Call or text us directly to schedule a HydraFacial, try Red Light Therapy, or reserve supplements for pickup in Harlingen.',
      callCardTitle: 'Call the Studio',
      textCardTitle: 'Text to Book (Fastest)',
      textCardDesc: 'Send a quick message with the service, special, or product you are interested in.',
      privacyReminder:
        'Privacy Note: Please avoid sending sensitive personal health records via standard text message. We are happy to discuss general questions in person during your visit.',
      hoursTitle: 'Studio Hours',
      locationTitle: 'Visit Us in Harlingen',
      directionsBtn: 'Open in Google Maps',
      reviewCardTitle: 'Visited Us Recently?',
      reviewCardDesc:
        'Your feedback helps our small Harlingen studio grow. If you loved your visit, we would be grateful for a quick Google review.',
      vagaroCardTitle: 'Prefer Online Booking?',
      vagaroCardDesc: 'You can also browse select services through our Vagaro page.',
    },
    legalPage: {
      title: 'Privacy, Supplement & Studio Notices',
      subtitle:
        'Clear, straightforward policies for how Southern Grace Wellness operates online and in-studio.',
    },
    footer: {
      quickLinks: 'Explore',
      contactHeading: 'Harlingen Studio',
      complianceHeading: 'Policies & Notices',
      legalLink: 'Privacy & Wellness Notices',
      servingAreas: 'Serving',
      rights: 'All rights reserved.',
    },
    mobileBar: {
      call: 'Call',
      text: 'Text to book',
      book: 'Book now',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      products: 'Suplementos',
      promotions: 'Promociones',
      about: 'Estudio',
      contact: 'Contacto',
      callNow: 'Llamar',
      switchLang: 'English',
    },
    banner: {
      viewAll: 'Ver Promociones',
    },
    home: {
      eyebrow: '1901 Bell St, Ste A · Harlingen, TX',
      heroTitle: 'Un espacio cálido que se siente como casa.',
      heroSubtitle:
        'Relájate con HydraFaciales sin prisas, Terapia de Luz Roja, inyectables con cita junto a nuestras NP, y nuestra estantería de Pure Encapsulations y Earth Fed Muscle en un estudio acogedor en Harlingen.',
      primaryCta: 'Agendar por mensaje',
      secondaryCta: 'Ver servicios y precios',
      promosHeading: 'Promociones de temporada',
      promosSub: 'Ofertas de temporada disponibles ahora en nuestra ubicación en Bell Street, Harlingen.',
      viewAllPromos: 'Todas las Promociones',
      servicesHeading: 'Tratamientos y Precios',
      servicesSub:
        'Precios claros desde el principio y atención sin prisas. Cada cita se coordina directamente con nuestra dueña por mensaje o llamada.',
      viewAllServices: 'Ver Menú Completo',
      productsHeading: 'Suplementos y Proteínas',
      productsSub:
        'Vitaminas Pure Encapsulations de grado profesional y proteínas limpias Earth Fed Muscle disponibles directamente en Harlingen.',
      viewAllProducts: 'Ver Todos los Productos',
      whyHeading: 'Un Estudio Que Se Siente Como Casa',
      whyBody:
        'Al entrar a Southern Grace Wellness en Bell Street, las prisas se quedan afuera. Desde tés artesanales en nuestra sala acogedora hasta sesiones de HydraFacial de una a dos horas y terapia de luz roja, cada visita es cálida, personal y cómoda.',
      partnersHeading: 'Dentro de Nuestro Estudio',
      partnersSub:
        'Además de nuestros servicios faciales y de bienestar, contamos con especialistas independientes que rentan cabinas privadas bajo nuestro mismo techo.',
      reviewsEyebrow: 'Calificación 5.0 en Google · Harlingen, TX',
      reviewsHeading: 'Opiniones de Nuestros Clientes',
      leaveReviewCta: 'Dejar Reseña en Google',
      faqHeading: 'Preguntas Frecuentes',
      faqs: [
        {
          q: '¿Cómo puedo agendar una cita?',
          a: 'Es súper sencillo y personal: toca "Agendar por Mensaje" o llama al (956) 368-0836. Coordinamos directamente contigo el horario ideal y respondemos tus dudas.',
        },
        {
          q: '¿Cuánto dura el HydraFacial Signature?',
          a: 'Nunca apresuramos un facial. Nuestro HydraFacial Signature Extendido dura de una a dos horas ($280) para que tu piel reciba cuidado profundo y relajante de principio a fin.',
        },
        {
          q: '¿Cómo funcionan las citas de inyectables (rellenos y neurotoxinas)?',
          a: 'Nuestras Enfermeras Practicantes (NP) con licencia en Texas acuden al estudio especialmente para clientes con cita agendada. Escríbenos o llama al (956) 368-0836 para coordinar tu horario y consulta clínica.',
        },
        {
          q: '¿Puedo pasar solo a comprar Pure Encapsulations o Earth Fed Muscle?',
          a: '¡Sí! No necesitas cita para comprar suplementos o proteínas. Escríbenos antes si deseas confirmar algún sabor o apartar tu producto en recepción.',
        },
      ],
      ctaBannerTitle: 'Visítanos en Bell Street',
      ctaBannerBody:
        'Escríbenos o llámanos directamente para agendar un HydraFacial, probar Terapia de Luz Roja o apartar suplementos. Hablamos Español.',
    },
    servicesPage: {
      title: 'Servicios y Precios Claros',
      subtitle:
        'HydraFaciales sin prisas, inyectables con cita previa junto a nuestras NP y Terapia de Luz Roja en Harlingen, TX. Desliza para ver todo claramente sin filtros ocultos.',
      allCategories: 'Todos los Servicios',
      popularBadge: 'Popular',
      inquireBtn: 'Agendar por mensaje',
      pricingNote:
        'Todos los precios están en USD. Pueden aplicar paquetes o promociones actuales—revisa nuestra página de Promociones.',
    },
    productsPage: {
      title: 'Suplementos y Proteínas en Tienda',
      subtitle:
        'Contamos con vitaminas Pure Encapsulations® y proteínas limpias Earth Fed Muscle® directamente en nuestro estudio en Harlingen. Escríbenos para verificar inventario o apartar.',
      allCategories: 'Todos los Productos',
      pickupBadge: 'Recoger en Estudio',
      reserveBtn: 'Apartar por mensaje',
      notOnlineNote:
        'Todos los suplementos y proteínas se adquieren directamente en nuestro estudio en Harlingen para garantizar autenticidad y orientación personalizada.',
    },
    promotionsPage: {
      title: 'Promociones y Paquetes',
      subtitle:
        'Combinaciones de temporada y ahorros en HydraFaciales, paquetes de Terapia de Luz Roja y suplementos. Menciona el código al escribir o llamar.',
      claimBtn: 'Reclamar por mensaje',
      validThrough: 'Válido hasta',
      codeLabel: 'Menciona',
      emptyState:
        'No hay promociones activas en este momento—escríbenos al (956) 368-0836 para conocer próximas ofertas.',
      termsHeading: 'Notas de Promociones y Transparencia',
      termsBody:
        'Las promociones no son acumulables salvo que se indique. Los resultados individuales varían. Escríbenos o llámanos para confirmar disponibilidad.',
    },
    aboutPage: {
      title: 'Sobre Southern Grace Wellness',
      subtitle:
        'Cuidado de la piel y bienestar acogedor y sin prisas en Harlingen, Texas.',
      storyHeading: 'Hospitalidad Cálida y Cuidado Restaurador',
      storyP1:
        'Southern Grace Wellness nació para sentirse diferente a las clínicas apresuradas. Ubicados en The Bell Professional Center en Bell Street, Harlingen, te recibimos con iluminación cálida, sala acogedora, tés artesanales y atención personalizada.',
      storyP2:
        'Ya sea disfrutando hasta dos horas de tranquilidad en nuestro HydraFacial, recargando energía con Terapia de Luz Roja o pasando por suplementos Pure Encapsulations y proteína Earth Fed Muscle, nuestra meta es que te sientas como en familia.',
      standardsHeading: 'Lo Que Hace Único a Nuestro Estudio',
      standards: [
        'Sesiones de HydraFacial de 1 a 2 horas enfocadas en comodidad y resultados',
        'Terapia de Luz Roja relajante con paquetes accesibles',
        'Selección curada de Pure Encapsulations® y Earth Fed Muscle®',
        'Citas directas y personales con nuestra dueña, sin portales complicados',
      ],
    },
    contactPage: {
      title: 'Contacto y Citas Directas',
      subtitle:
        'Llámanos o envíanos mensaje directo para agendar un HydraFacial, probar Terapia de Luz Roja o apartar suplementos en Harlingen.',
      callCardTitle: 'Llamar al Estudio',
      textCardTitle: 'Mensaje para Cita (Más Rápido)',
      textCardDesc: 'Envíanos un mensaje rápido con el servicio, promoción o producto que te interesa.',
      privacyReminder:
        'Aviso de Privacidad: Por favor evita enviar historiales médicos detallados por SMS estándar. Con gusto conversamos tus dudas generales en persona durante tu visita.',
      hoursTitle: 'Horario de Atención',
      locationTitle: 'Visítanos en Harlingen',
      directionsBtn: 'Abrir en Google Maps',
      reviewCardTitle: '¿Nos Visitaste Recientemente?',
      reviewCardDesc:
        'Tu opinión ayuda a crecer a nuestro estudio en Harlingen. Si disfrutaste tu visita, agradeceríamos muchísimo una breve reseña en Google.',
      vagaroCardTitle: '¿Prefieres Reservar en Línea?',
      vagaroCardDesc: 'También puedes explorar servicios seleccionados en nuestra página de Vagaro.',
    },
    legalPage: {
      title: 'Privacidad, Suplementos y Avisos del Estudio',
      subtitle:
        'Políticas claras y transparentes sobre cómo opera Southern Grace Wellness en línea y en estudio.',
    },
    footer: {
      quickLinks: 'Explorar',
      contactHeading: 'Estudio en Harlingen',
      complianceHeading: 'Políticas y Avisos',
      legalLink: 'Privacidad y Avisos',
      servingAreas: 'Sirviendo a',
      rights: 'Todos los derechos reservados.',
    },
    mobileBar: {
      call: 'Llamar',
      text: 'Mensaje',
      book: 'Reservar',
    },
  },
} as const;

export function getUi(lang: Locale) {
  return ui[lang];
}

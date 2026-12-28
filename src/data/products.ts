export type ProductCategory = 'pure-encapsulations' | 'earth-fed-muscle';

export interface ProductItem {
  id: string;
  category: ProductCategory;
  brand: string;
  name: { en: string; es: string };
  size: string;
  price: string;
  skinType: { en: string; es: string };
  description: { en: string; es: string };
  highlights: { en: string[]; es: string[] };
  featured?: boolean;
  inStock: boolean;
}

export const productCategories: Record<
  ProductCategory,
  { en: string; es: string }
> = {
  'pure-encapsulations': {
    en: 'Pure Encapsulations®',
    es: 'Pure Encapsulations®',
  },
  'earth-fed-muscle': {
    en: 'Earth Fed Muscle®',
    es: 'Earth Fed Muscle®',
  },
};

/**
 * SOUTHERN GRACE WELLNESS — RETAIL SUPPLEMENTS & PROTEIN SHELF
 * --------------------------------------------------------------------------
 * Stocked in-studio in Harlingen, TX. Update SKUs & exact retail prices as
 * inventory rotates!
 */
export const products: ProductItem[] = [
  {
    id: 'pure-magnesium-glycinate',
    category: 'pure-encapsulations',
    brand: 'Pure Encapsulations®',
    name: {
      en: 'Magnesium (Glycinate)',
      es: 'Magnesio (Glicinato)',
    },
    size: '90 Capsules',
    price: '$32',
    skinType: { en: 'Sleep, Relaxation & Muscle Support', es: 'Sueño, Relajación y Soporte Muscular' },
    description: {
      en: 'Highly bioavailable, gentle magnesium glycinate formulated without unnecessary binders, fillers, or common allergens.',
      es: 'Magnesio glicinato de alta absorción y suave para el estómago, formulado sin rellenos innecesarios ni alérgenos comunes.',
    },
    highlights: {
      en: ['Hypoallergenic practitioner-grade formula', 'Gentle on digestion', 'In-studio pickup in Harlingen'],
      es: ['Fórmula hipoalergénica de grado profesional', 'Suave para la digestión', 'Disponible para recoger en Harlingen'],
    },
    featured: true,
    inStock: true,
  },
  {
    id: 'pure-one-multivitamin',
    category: 'pure-encapsulations',
    brand: 'Pure Encapsulations®',
    name: {
      en: 'O.N.E.™ Multivitamin',
      es: 'Multivitamínico O.N.E.™',
    },
    size: '60 Capsules',
    price: '$48',
    skinType: { en: 'Daily Cellular & Energy Foundation', es: 'Base Diaria de Energía y Bienestar' },
    description: {
      en: 'Once-daily comprehensive multivitamin featuring methylated B vitamins, antioxidants, CoQ10, and essential minerals.',
      es: 'Multivitamínico completo de una toma diaria con vitaminas B metiladas, antioxidantes, CoQ10 y minerales esenciales.',
    },
    highlights: {
      en: ['One capsule daily convenience', 'Gluten-free & non-GMO', 'Zero artificial colors or sweeteners'],
      es: ['Práctica dosis de una cápsula diaria', 'Libre de gluten y sin OGM', 'Sin colorantes ni endulzantes artificiales'],
    },
    featured: true,
    inStock: true,
  },
  {
    id: 'pure-vitamin-d3-k2',
    category: 'pure-encapsulations',
    brand: 'Pure Encapsulations®',
    name: {
      en: 'Vitamin D3 & K2',
      es: 'Vitamina D3 y K2',
    },
    size: '60 Capsules',
    price: '$38',
    skinType: { en: 'Bone, Immune & Cardiovascular Support', es: 'Soporte Óseo, Inmune y Cardiovascular' },
    description: {
      en: 'Synergistic pairing of Vitamin D3 with bioavailable Vitamin K2 to support optimal calcium utilization and daily wellness.',
      es: 'Combinación sinérgica de Vitamina D3 y K2 biodisponible para apoyar la absorción de calcio y el bienestar diario.',
    },
    highlights: {
      en: ['Clean hypoallergenic ingredients', 'Third-party potency tested', 'Available at our Harlingen shelf'],
      es: ['Ingredientes limpios hipoalergénicos', 'Probado en potencia y pureza', 'Disponible en nuestra tienda en Harlingen'],
    },
    featured: false,
    inStock: true,
  },
  {
    id: 'efm-whey-back-vanilla',
    category: 'earth-fed-muscle',
    brand: 'Earth Fed Muscle®',
    name: {
      en: 'Whey Back Vanilla Grass-Fed Protein',
      es: 'Proteína Grass-Fed Whey Back Vanilla',
    },
    size: '2 lb Tub · ~30 Servings',
    price: '$54',
    skinType: { en: 'Clean Grass-Fed Whey Isolate', es: 'Aislado de Suero Limpio de Pastura' },
    description: {
      en: 'Truly grass-fed whey protein isolate sweetened cleanly with real vanilla—no artificial flavors, no gums, and effortless mixing.',
      es: 'Proteína de suero de vacas de libre pastoreo con vainilla real—sin sabores artificiales, sin gomas y de mezcla suave.',
    },
    highlights: {
      en: ['Clean grass-fed dairy source', 'Zero artificial sweeteners or gums', 'Text us to check stocked flavors'],
      es: ['Fuente limpia de libre pastoreo', 'Sin endulzantes artificiales ni gomas', 'Escríbenos para confirmar sabores en tienda'],
    },
    featured: true,
    inStock: true,
  },
  {
    id: 'efm-ca-ca-cocoa',
    category: 'earth-fed-muscle',
    brand: 'Earth Fed Muscle®',
    name: {
      en: 'Ca-Ca-Cocoa Grass-Fed Protein',
      es: 'Proteína Grass-Fed Ca-Ca-Cocoa',
    },
    size: '2 lb Tub · ~30 Servings',
    price: '$54',
    skinType: { en: 'Rich Cocoa Grass-Fed Whey Isolate', es: 'Proteína de Cacao Real de Pastura' },
    description: {
      en: 'Smooth chocolate protein made with organic cocoa and grass-fed whey isolate for everyday strength, satiety, and recovery.',
      es: 'Proteína sabor chocolate hecha con cacao orgánico y aislado de suero de pastura para fuerza, saciedad y recuperación.',
    },
    highlights: {
      en: ['Real organic cocoa', 'Easy on the stomach', 'Ready for quick Harlingen pickup'],
      es: ['Cacao orgánico real', 'Ligera para el estómago', 'Lista para recoger en Harlingen'],
    },
    featured: true,
    inStock: true,
  },
  {
    id: 'efm-collagen',
    category: 'earth-fed-muscle',
    brand: 'Earth Fed Muscle®',
    name: {
      en: 'Keystone Collagen Peptides',
      es: 'Péptidos de Colágeno Keystone',
    },
    size: 'Tub · Unflavored',
    price: '$42',
    skinType: { en: 'Skin, Hair, Nails & Joint Wellness', es: 'Piel, Cabello, Uñas y Articulaciones' },
    description: {
      en: 'Unflavored, grass-fed collagen peptides that dissolve effortlessly into morning coffee, tea, or smoothies to complement your skincare routine.',
      es: 'Péptidos de colágeno sin sabor que se disuelven fácil en café, té o licuados para complementar tu rutina de piel.',
    },
    highlights: {
      en: ['Pairs naturally with HydraFacial care', 'Zero flavor or clumping', 'Ask for current tub availability'],
      es: ['Complemento ideal tras HydraFacial', 'Sin sabor ni grumos', 'Consulta disponibilidad actual'],
    },
    featured: false,
    inStock: true,
  },
];

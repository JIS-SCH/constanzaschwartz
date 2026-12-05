export interface SEOData {
  title: string;
  description: string;
  ogImage: string;
  schema: 'Person' | 'CreativeWork';
}

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return 'https://constanzaschwartz.com';
};

export const BASE_URL = getBaseUrl().replace(/\/$/, '');



export const PAGE_SEO: Record<string, SEOData> = {
  home: {
    title: 'Constanza Schwartz | Artista Multidisciplinaria',
    description: 'Constanza Schwartz es una artista multidisciplinaria que explora la relación entre materia, luz y sonido, trabajando la percepción y el espacio desde prácticas contemporáneas.',
    ogImage: '/og/og-home.jpg',
    schema: 'Person',
  },
  profile: {
    title: 'Constanza Schwartz | Artista Multidisciplinaria',
    description: 'Artista multidisciplinaria contemporánea que explora la relación entre materia, percepción y espacio',
    ogImage: '/og/og-profile.jpg',
    schema: 'Person',
  },
  contact: {
    title: 'Contacto | Constanza Schwartz',
    description: 'Contacto',
    ogImage: '/og/og-contact.jpg',
    schema: 'Person',
  },
};

export const PROJECT_SEO: Record<string, SEOData> = {
  'el-tateti-irrealizable': {
    title: 'El Tatetí Irrealizable | Constanza Schwartz',
    description: 'Jugar fue lo primero que hizo el hombre en la tierra, no fue construir. Pasamos la vida tratando de realizar tatetís irrealizables, no de jugar.',
    ogImage: '/og/og-project-el-tateti-irrealizable.jpg',
    schema: 'CreativeWork',
  },
  'inocencia-indomita': {
    title: 'Inocencia Indómita | Constanza Schwartz',
    description: 'Inocencia Indómita es una intervención site-specific que desarticula la monotonía del paisaje industrial a través de superficies espejadas que desafían la percepción convencional.',
    ogImage: '/og/og-project-inocencia-indomita.jpg',
    schema: 'CreativeWork',
  },
  'mas-alla-del-infinito': {
    title: 'Más Allá Del Infinito | Constanza Schwartz',
    description: 'Muestra individual multisensorial 2024 . Ungallery',
    ogImage: '/og/og-project-mas-alla-del-infinito.jpg',
    schema: 'CreativeWork',
  },
  'eco-al-infinito': {
    title: 'Eco Al Infinito | Constanza Schwartz',
    description: 'Obra Site-Specific 2026 . Lumina Office / Estudio Mario Roberto Alvarez',
    ogImage: '/og/og-project-eco-al-infinito.jpg',
    schema: 'CreativeWork',
  },
  'design-week-mexico': {
    title: 'Design Week Mexico | Constanza Schwartz',
    description: 'Exposición de la obra “Ensayo de Espejismo” en Design Week Mexico 2025. Pabellón Inédito',
    ogImage: '/og/og-project-design-week-mexico.jpg',
    schema: 'CreativeWork',
  },
  'mutek': {
    title: 'Mutek | Constanza Schwartz',
    description: 'Sideshow 2025 en MUTEK . Artlab + Comité357',
    ogImage: '/og/og-project-mutek.jpg',
    schema: 'CreativeWork',
  },
  'silvestre-y-la-naranja-alterego': {
    title: 'Silvestre y La Naranja “Alterego” | Constanza Schwartz',
    description: 'Videoclips y Visualizers 2025 para Silvestre y La Naranja.',
    ogImage: '/og/og-project-silvestre-y-la-naranja-alterego.jpg',

    schema: 'CreativeWork',
  },
  // Alias for alterego slug if it differs
  'alterego': {
    title: 'Silvestre y La Naranja “Alterego” | Constanza Schwartz',
    description: 'Videoclips y Visualizers 2025 para Silvestre y La Naranja.',
    ogImage: '/og/og-project-silvestre-y-la-naranja-alterego.jpg',

    schema: 'CreativeWork',
  },
};

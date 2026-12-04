const root = '/projects/inocencia-indomita'

// Original client WebPs, served locally until a CDN upload is requested.
export const ASSETS = {
  hero: `${root}/portada.webp`,
  images: [
    { src: `${root}/1.webp`, width: 934, height: 1400, alt: 'Inocencia Indómita: vista completa de la escultura espejada' },
    { src: `${root}/2.webp`, width: 1176, height: 784, alt: 'Reflejos de luz junto a la base de acero' },
    { src: `${root}/3.webp`, width: 2880, height: 1920, alt: 'Montaje de las piezas verticales de acero pulido' },
    { src: `${root}/4.webp`, width: 634, height: 954, alt: 'Retrato de Constanza Schwartz entre los reflejos de la obra' },
    { src: `${root}/5.webp`, width: 952, height: 636, alt: 'Constanza Schwartz junto a la escultura' },
    { src: `${root}/6.webp`, width: 1908, height: 1272, alt: 'Detalle del montaje de los elementos espejados' },
    { src: `${root}/7.webp`, width: 934, height: 1402, alt: 'Una visitante interactúa con los reflejos de la escultura' },
    { src: `${root}/8.webp`, width: 934, height: 1402, alt: 'La escultura en su entorno arquitectónico' },
    { src: `${root}/9.webp`, width: 932, height: 1384, alt: 'Constanza Schwartz frente a Inocencia Indómita' },
    { src: `${root}/10.webp`, width: 956, height: 636, alt: 'La luz reflejada transforma el suelo y el muro' },
    { src: `${root}/11.webp`, width: 690, height: 1036, alt: 'Detalle de luz y sombra sobre el suelo' },
    { src: `${root}/12.webp`, width: 690, height: 1062, alt: 'La escultura refleja la vegetación del entorno' },
    { src: `${root}/13.webp`, width: 690, height: 1034, alt: 'Acero, arquitectura y vegetación en el espacio público' },
    { src: `${root}/14.webp`, width: 934, height: 622, alt: 'Trabajo de montaje y terminación de la escultura' },
    { src: `${root}/15.webp`, width: 934, height: 622, alt: 'Terminación de la base de acero inoxidable' },
  ],
  carousel: Array.from({ length: 5 }, (_, i) => ({
    src: `${root}/carrousel-${i + 1}.webp`,
    alt: `Proceso de montaje de Inocencia Indómita, imagen ${i + 1}`,
  })),
} as const

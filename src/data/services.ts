// Servicios del estudio: nombres y textos aprobados por Fuerza
// («WEB FUERZA | FEEDBACK CREATIVO Y AJUSTES», 11/11/2026, punto 05).

export type Service = {
  slug: string;
  name: string;
  desc: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'branding',
    name: 'Branding',
    desc: 'Creamos marcas que tienen algo para decir. Del concepto y el naming a su identidad visual, tono de comunicación y universo de marca.',
  },
  {
    slug: 'social-media',
    name: 'Social Media & Estrategia Digital',
    desc: 'Pensamos y gestionamos marcas en redes. Estrategia, creatividad, planificación, diseño, contenido y gestión de comunidades.',
  },
  {
    slug: 'influencer-marketing',
    name: 'Influencer Marketing',
    desc: 'Conectamos marcas con creadores. Estrategia, selección de perfiles, campañas con influencers, contenido UGC y gestión integral de colaboraciones.',
  },
  {
    slug: 'content-production',
    name: 'Content Production',
    desc: 'Transformamos ideas en contenido. Dirección creativa, producciones fotográficas y audiovisuales, piezas para redes y campañas.',
  },
  {
    slug: 'campanas',
    name: 'Campañas & Activaciones',
    desc: 'Creamos ideas que salen a la calle. Conceptos creativos, campañas publicitarias, lanzamientos, activaciones BTL y experiencias de marca.',
  },
  {
    slug: 'paid-media',
    name: 'Paid Media & Performance',
    desc: 'Hacemos que las ideas lleguen más lejos. Estrategia de medios, campañas digitales, gestión de pauta y optimización de resultados.',
  },
  {
    slug: 'diseno-grafico',
    name: 'Diseño Gráfico & Comunicación Visual',
    desc: 'Diseñamos para comunicar y destacar. Piezas digitales e impresas, campañas gráficas, presentaciones y aplicaciones de marca.',
  },
  {
    slug: 'eventos',
    name: 'Eventos & Experiencias',
    desc: 'Llevamos la creatividad al mundo real. Conceptualización, identidad visual, comunicación y contenido para eventos y experiencias de marca.',
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

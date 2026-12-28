export const CONTACT_CONFIG = {
  brandName: 'Alexis Temoche',
  whatsappNumber: '51918760291',
  instagramUrl: 'https://www.instagram.com/alexistemoche.dev/',
  email: 'alexistemoche0202@gmail.com',
  portfolioUrl: 'https://lokdrak.github.io/landing-page/',
};

export const DEFAULT_CONTACT_MESSAGE =
  'Hola Alexis, vengo de tu portafolio. Quiero conversar sobre una solución digital a medida para mi negocio.';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildEmailComposeUrl(subject, body) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_CONFIG.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const FEATURED_CASES = [
  {
    id: 'mardonio-cafe',
    folderLabel: '+ CASO 01 · MARDONIO',
    accentClass: 'folder--mustard',
    category: 'Gastronomía · Ecosistema Completo',
    location: 'Callao, Perú',
    title: 'Mardonio Chicharronería Café',
    summary:
      'Pedidos sin PDF directo a WhatsApp, recurrencia en navegador sin app y operación/impresión local desde tablet para atender con menos fricción.',
    image: './assets/mockup-mardonio.svg',
    imageAlt: 'Maqueta del ecosistema digital de Mardonio Chicharronería Café',
    liveUrl: 'https://lokdrak.github.io/mardonio-cafe/',
    palette: ['#2B1D12', '#C98A4B', '#1F3D32', '#FAF6F0'],
    problem:
      'Dependían de atención manual lenta en horas punta, sin un canal propio para recibir pedidos sin PDF ni herramientas para retener clientes frecuentes o agilizar la operación local.',
    solution:
      'Construí una Carta Digital PWA ultraligera (pedidos sin PDF directos a WhatsApp y recurrencia en navegador sin app), integrada con un POS Tablet Android para operación e impresión térmica local (ESC/POS por LAN) —un patrón aplicable a cualquier comercio con atención física.',
    deliverables: [
      'Carta Digital PWA',
      'Pedidos sin PDF a WhatsApp',
      'Recurrencia en navegador',
      'POS Tablet Android',
      'Impresión local ESC/POS LAN',
    ],
    tags: ['Pedidos sin PDF', 'Recurrencia web', 'Operación local'],
    whatsappMessage:
      'Hola Alexis, vi el expediente de Mardonio Chicharronería Café y quiero conversar sobre una solución similar para mi negocio.',
  },
  {
    id: 'ramos-coffee',
    folderLabel: '+ CASO 02 · RAMOS COFFEE',
    accentClass: 'folder--terracotta',
    category: 'Cafetería de Especialidad · Catálogo & Club PWA',
    location: 'Perú',
    title: 'Ramos Coffee',
    summary:
      'Catálogo móvil sin PDF con narrativa de marca, carrito directo a WhatsApp y programa de recurrencia en el navegador (Club Ramos PWA).',
    image: './assets/mockup-ramos.svg',
    imageAlt: 'Maqueta de la carta digital QR y Club Ramos PWA para Ramos Coffee',
    liveUrl: 'https://lokdrak.github.io/ramos-coffee/',
    palette: ['#1F3D32', '#B58E6B', '#161616', '#FAF9F6'],
    problem:
      'Necesitaban trasladar su identidad al celular dejando atrás los PDFs incómodos de leer, facilitando pedidos rápidos sin fricción y dando un motivo real para volver.',
    solution:
      'Diseñé un catálogo digital móvil con historia de marca, categorías claras, carrito interactivo que arma el pedido hacia WhatsApp y recurrencia directa en el navegador (Club Ramos PWA) sin obligar a instalar apps.',
    deliverables: [
      'Catálogo digital QR',
      'Pedidos sin PDF a WhatsApp',
      'Recurrencia en navegador',
      'Identidad editorial móvil',
    ],
    tags: ['Catálogo móvil', 'Pedidos sin PDF', 'Recurrencia web'],
    whatsappMessage:
      'Hola Alexis, vi el expediente de Ramos Coffee y quiero un catálogo digital o sistema de recurrencia similar para mi negocio.',
  },
];

export const SERVICES = [
  {
    colorClass: 'sticker--coral',
    iconKey: 'menu',
    title: 'Catálogos y Pedidos Directos',
    description:
      'Catálogos rápidos en el celular con carrito y pedido directo a tu WhatsApp, sin comisiones ni PDFs pesados.',
  },
  {
    colorClass: 'sticker--mustard',
    iconKey: 'web',
    title: 'Webs & Landings',
    description:
      'Páginas con personalidad pensadas para convertir visitas de Instagram en consultas reales.',
  },
  {
    colorClass: 'sticker--forest',
    iconKey: 'stamp',
    title: 'Fidelización sin App',
    description:
      'Tarjetas o programas de recurrencia directo en el navegador para que tus clientes vuelvan sin descargar apps.',
  },
  {
    colorClass: 'sticker--slate',
    iconKey: 'pos',
    title: 'Operación & Caja a Medida',
    description:
      'Herramientas operativas, control de caja, impresión local y flujos adaptados a tu equipo.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01 · Diagnóstico',
    title: 'Entendemos tu cuello de botella',
    description:
      'Una charla corta por WhatsApp o Instagram para detectar qué frena tus pedidos, presencia o recurrencia.',
  },
  {
    step: '02 · Diseño & Código',
    title: 'Construimos a medida',
    description:
      'Diseño visual con identidad propia y código ultraligero pensado para abrir al instante desde el celular.',
  },
  {
    step: '03 · En producción',
    title: 'Listo para vender hoy',
    description:
      'Publicación en tu enlace o QR con acompañamiento directo para que tu equipo lo use sin complicaciones.',
  },
];

export const DIAGNOSTIC_TOPICS = [
  {
    id: 'catalogo',
    label: 'Catálogo / Pedidos',
    message:
      'Hola Alexis, vengo de tu portafolio. Quiero un catálogo rápido con pedidos directos a WhatsApp para mi negocio.',
  },
  {
    id: 'web',
    label: 'Web / Landing',
    message:
      'Hola Alexis, vengo de tu portafolio. Necesito una web o landing pensada para convertir visitas en consultas reales.',
  },
  {
    id: 'fidelizacion',
    label: 'Fidelización',
    message:
      'Hola Alexis, vengo de tu portafolio. Me interesa un sistema de fidelización en el navegador sin app para que mis clientes vuelvan.',
  },
  {
    id: 'operacion',
    label: 'Operación / A medida',
    message:
      'Hola Alexis, vengo de tu portafolio. Busco una herramienta operativa, control de caja o solución a medida para mi equipo.',
  },
];

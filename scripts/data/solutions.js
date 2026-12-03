export const CONTACT_CONFIG = {
  brandName: 'Lokdrak',
  whatsappNumber: '51918760291',
  whatsappDisplay: '+51 918 760 291',
  email: 'nosoylokdrak@proton.me',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SOLUTION_PIECES = [
  {
    id: 'webs',
    tab: 'Mostrar y vender',
    badge: '01 · Páginas para mostrar y vender',
    title: 'Páginas web y espacios listos para vender',
    copy: 'Páginas web y espacios listos para presentar lo que ofreces y recibir pedidos o consultas sin enredos, tanto en celular como en PC.',
    prefill: 'Hola Lokdrak, quiero una página web para mostrar lo que ofrezco y recibir pedidos o consultas.',
  },
  {
    id: 'cartas',
    tab: 'Cartas y vitrinas',
    badge: '02 · Cartas y vitrinas digitales',
    title: 'Menús y catálogos rápidos y claros',
    copy: 'Menús o catálogos rápidos y claros para ver desde el teléfono y pedir sin perderse, directo a tu WhatsApp y sin comisiones.',
    prefill: 'Hola Lokdrak, necesito una carta o vitrina digital para que mis clientes pidan fácil desde el teléfono.',
  },
  {
    id: 'retorno',
    tab: 'Que vuelvan',
    badge: '03 · Que vuelvan los clientes',
    title: 'Tarjetas de puntos o recompensas en el celular',
    copy: 'Tarjeta de puntos o recompensas directa en el celular, sin que el cliente tenga que descargar nada, para darle motivos de regresar.',
    prefill: 'Hola Lokdrak, quiero una tarjeta de puntos o recompensas en el celular para que mis clientes regresen.',
  },
  {
    id: 'medida',
    tab: 'Apps y a medida',
    badge: '04 · Apps para teléfono y herramientas a medida',
    title: 'Apps, dinámicas y herramientas a medida',
    copy: 'Aplicaciones funcionales para celular, juegos o dinámicas interactivas para ventas, y herramientas a medida para ordenar contactos, ventas o cálculos diarios (e-commerce, PWA y arquitectura a medida).',
    prefill: 'Hola Lokdrak, busco una app para teléfono o herramienta a medida para mi negocio.',
  },
];

export const REAL_CASES = [
  {
    id: 'fidelizacard',
    frameClass: 'case-block--lime',
    tag: 'Clientes que vuelven · Directo en el celular',
    title: 'FidelizaCard',
    hook: 'Convierte compradores ocasionales en clientes frecuentes con sellos digitales, progreso visual y panel de gestión.',
    screens: [
      {
        src: './assets/capturas/fidelizacard-1.webp',
        label: '1. Registro rápido',
        alt: 'Pantalla de registro inicial en FidelizaCard',
      },
      {
        src: './assets/capturas/fidelizacard-2.webp',
        label: '2. Tarjeta de sellos',
        alt: 'Tarjeta digital de FidelizaCard mostrando sellos acumulados y premio',
      },
      {
        src: './assets/capturas/fidelizacard-3.webp',
        label: '3. Panel admin',
        alt: 'Panel de administración de FidelizaCard para el negocio',
      },
    ],
    whatsappMessage: 'Hola Lokdrak, vi las pantallas de FidelizaCard y quiero implementarlo en mi negocio.',
  },
  {
    id: 'carta-digital',
    frameClass: 'case-block--terra',
    tag: 'Menú y pedidos · Vitrina gastronómica',
    title: 'Carta / Web de BLAP',
    hook: 'Menú rápido con búsqueda, categorías, carrito interactivo y envío del pedido armado directo a WhatsApp.',
    screens: [
      {
        src: './assets/capturas/carta-digital-1.webp',
        label: '1. Portada y estado',
        alt: 'Portada móvil de Carta Digital BLAP Street Food',
      },
      {
        src: './assets/capturas/carta-digital-2.webp',
        label: '2. Catálogo vivo',
        alt: 'Listado de productos y precios en Carta Digital BLAP',
      },
      {
        src: './assets/capturas/carta-digital-3.webp',
        label: '3. Carrito WhatsApp',
        alt: 'Drawer del carrito con resumen listo para enviar por WhatsApp',
      },
    ],
    whatsappMessage: 'Hola Lokdrak, vi la Carta / Web de BLAP (portada, menú y carrito) y quiero una para mi negocio.',
  },
  {
    id: 'crm-prospeccion',
    frameClass: 'case-block--moss',
    tag: 'Orden de ventas y contactos · Soluciones a medida',
    title: 'CRM / Herramientas',
    hook: 'Control de prospectos, métricas de cierre y creación rápida de contactos en el teléfono o PC sin enredos.',
    screens: [
      {
        src: './assets/capturas/crm-prospeccion-1.webp',
        label: '1. Panel resumen',
        alt: 'Panel principal de CRM y herramientas comerciales',
      },
      {
        src: './assets/capturas/crm-prospeccion-2.webp',
        label: '2. Lista de contactos',
        alt: 'Listado y filtros de contactos en CRM',
      },
      {
        src: './assets/capturas/crm-prospeccion-3.webp',
        label: '3. Nuevo contacto',
        alt: 'Formulario táctil para registrar un nuevo contacto en CRM',
      },
    ],
    whatsappMessage: 'Hola Lokdrak, vi las pantallas de CRM / Herramientas y necesito una solución similar a medida.',
  },
];

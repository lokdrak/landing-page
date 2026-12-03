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
    tab: 'Webs rápidas',
    badge: '01 · Presencia que carga al instante',
    title: 'Webs enfocadas en convertir por WhatsApp',
    copy: 'Páginas ligeras pensadas para celular: cero relleno lento, mensaje directo y botones claros para que te escriban.',
    prefill: 'Hola Lokdrak, quiero una web rápida para mi negocio enfocada en captar clientes por WhatsApp.',
  },
  {
    id: 'cartas',
    tab: 'Cartas digitales',
    badge: '02 · Pedidos sin comisiones',
    title: 'Cartas y catálogos con carrito directo',
    copy: 'Tu cliente navega categorías, arma su pedido y te llega listo a WhatsApp sin pagar comisiones a terceros.',
    prefill: 'Hola Lokdrak, necesito una carta digital o catálogo web con pedidos directos a WhatsApp.',
  },
  {
    id: 'retorno',
    tab: 'Retorno de clientes',
    badge: '03 · Fidelización sin app',
    title: 'Tarjetas digitales de sellos y premios',
    copy: 'Reemplaza el cartón perdido por una tarjeta PWA en el navegador del cliente para disparar la recompra.',
    prefill: 'Hola Lokdrak, quiero un sistema de fidelización digital para que mis clientes vuelvan más seguido.',
  },
  {
    id: 'medida',
    tab: 'Sistemas a medida',
    badge: '04 · Arquitectura local-first',
    title: 'CRMs y herramientas internas rápidas',
    copy: 'Controla prospectos, ventas o procesos diarios incluso sin internet estable, sin pagar software inflado.',
    prefill: 'Hola Lokdrak, busco un sistema o CRM a medida ligero para ordenar mi negocio.',
  },
];

export const REAL_CASES = [
  {
    id: 'fidelizacard',
    frameClass: 'case-block--lime',
    tag: 'Fidelización PWA · Local-First',
    title: 'FidelizaCard',
    hook: 'Convierte compradores ocasionales en clientes frecuentes con sellos digitales, progreso visual y panel de gestión.',
    screens: [
      {
        src: './assets/capturas/fidelizacard-1.webp',
        label: '1. Tarjeta cliente',
        alt: 'Pantalla principal de tarjeta digital FidelizaCard',
      },
      {
        src: './assets/capturas/fidelizacard-2.webp',
        label: '2. Sellos y progreso',
        alt: 'Vista de progreso y beneficios en FidelizaCard',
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
    tag: 'Gastronomía & Catálogo · Caso BLAP',
    title: 'Carta Digital / Web BLAP',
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
    whatsappMessage: 'Hola Lokdrak, vi la Carta Digital de BLAP (portada, menú y carrito) y quiero una para mi negocio.',
  },
  {
    id: 'crm-prospeccion',
    frameClass: 'case-block--moss',
    tag: 'Gestión B2B · Offline-Ready',
    title: 'CRM Prospección',
    hook: 'Control de prospectos, métricas de cierre y creación rápida de leads en el teléfono sin depender de la nube.',
    screens: [
      {
        src: './assets/capturas/crm-prospeccion-1.webp',
        label: '1. Panel resumen',
        alt: 'Dashboard principal de CRM Prospección Local-First',
      },
      {
        src: './assets/capturas/crm-prospeccion-2.webp',
        label: '2. Lista de leads',
        alt: 'Listado y filtros de prospectos en CRM Prospección',
      },
      {
        src: './assets/capturas/crm-prospeccion-3.webp',
        label: '3. Nuevo prospecto',
        alt: 'Formulario táctil para registrar un nuevo prospecto en CRM BLAP',
      },
    ],
    whatsappMessage: 'Hola Lokdrak, vi las pantallas de CRM Prospección y necesito una herramienta similar a medida.',
  },
];

/* =========================================================
   PLANES APPLYNET — edita aquí los precios y zonas.
   Los precios van como número, sin puntos (ej: 17990).
   tv: precio TOTAL del plan internet + TV con 1, 2, 3 y 4 decos.
   ========================================================= */
const ZONAS = [
  {
    id: 'illapel',
    nombre: 'Illapel',
    sectores: 'Las Acacias, Condominio Aires de Illapel, El Maitén, La Colonia, Cárcamo, Quebrada de Cárcamo, Las Cocineras y Las Cocineras Altas',
    instalacion: 20000,
    planes: [
      { mb: 500, precio: 17990, tv: [27980, 30980, 33980, 36980] },
      { mb: 700, precio: 22990, tv: [32980, 35980, 38980, 41980], destacado: true },
      { mb: 900, precio: 27990, tv: [37980, 40980, 43980, 46980] }
    ]
  },
  {
    id: 'salamanca',
    nombre: 'Salamanca',
    sectores: 'Salamanca, Jorquera, Santa Rosa, Tebal, El Queñe, El Tambo, Tahuinco y Arboleda',
    instalacion: 25000,
    planes: [
      { mb: 500, precio: 17990, tv: [27980, 30980, 33980, 36980] },
      { mb: 700, precio: 25990, tv: [35980, 38980, 41980, 44980], destacado: true },
      { mb: 900, precio: 30990, tv: [40980, 43980, 46980, 49980] }
    ]
  },
  {
    id: 'huaquen',
    nombre: 'Huaquén',
    sectores: 'Huaquén y alrededores',
    instalacion: 30000,
    planes: [
      { mb: 200, precio: 19990, tv: [29980, 32470, 34960, 39940] },
      { mb: 400, precio: 25990, tv: [35980, 38470, 40960, 45940], destacado: true },
      { mb: 600, precio: 30990, tv: [40980, 43470, 45960, 50940] }
    ]
  },
  {
    id: 'valle-alto',
    nombre: 'Valle Alto',
    sectores: 'Chillepín, Punta Nueva, Coirón, Llimpo, Higuerilla y Panguesillo',
    instalacion: 25000,
    planes: [
      { mb: 200, precio: 25990, tv: [35980, 38980, 41980, 44980] },
      { mb: 400, precio: 30990, tv: [40980, 43980, 46980, 49980], destacado: true }
    ]
  }
];

const INSTALACION_TV = 'Instalación de TV desde $10.000 hasta dos decos; cada deco adicional $5.000.';

/* TELEVISIÓN (precio mensual según cantidad de decodificadores) */
const TV = {
  precios: [9990, 12990, 15990, 18990],          // 1, 2, 3 y 4 decos
  soloTvInstalacion: 'Instalación desde $25.000 hasta 2 decodificadores.',
  adicionalInstalacion: 'Instalación desde $10.000 hasta 2 decodificadores (cada deco adicional $5.000), más el proporcional del mes.',
  canales: '113 canales en total',
  destacados: ['🇨🇱 Nacionales en HD', '⚽ Deportes', '🎬 Películas y series', '🧸 Infantiles', '📰 Noticias', '🌎 Documentales y cultura', '🎵 Música', '🌐 Internacionales'],
  notaGrilla: 'Los canales los entrega el gremio que administra los derechos de transmisión, por eso la grilla puede cambiar.'
};

/* Datos de contacto y enlaces */
const EMPRESA = {
  nombreComercial: 'ApplyNet',
  razonSocial: 'Servicios e Inversiones Villasolis Limitada',
  correo: 'applynet.salamanca@gmail.com',
  telefonos: ['+56 9 6283 0811', '+56 9 5708 3645'],
  whatsapp: '56962830811',
  portalClientes: 'https://sucursal.applynetchile.cl/cliente/login',
  pagoWebpay: 'https://sucursal.applynetchile.cl/cliente/webpay',
  oficinas: [
    { ciudad: 'Salamanca', direccion: 'Blas Vial 320, Oficina 7, Salamanca', mapa: 'https://www.google.com/maps/search/?api=1&query=Blas+Vial+320+Salamanca+Chile' },
    { ciudad: 'Illapel', direccion: 'Independencia 175-A, Illapel', mapa: 'https://www.google.com/maps/search/?api=1&query=Independencia+175+Illapel+Chile' }
  ],
  horario: [
    ['Lunes a jueves', '8:00 a 14:00 y 15:00 a 18:00'],
    ['Viernes', '8:00 a 14:00']
  ],
  /* Pega aquí la URL de la aplicación web de Apps Script (termina en /exec) */
  urlFormulario: 'https://script.google.com/macros/s/AKfycbxqNpxGA61LUCxcdGvoGb2lhzXaDtkbwWS1XvQzGW4iSwAs8HxUckj4pjx7oNO3o1Ak4w/exec'
};

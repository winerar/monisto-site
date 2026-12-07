import type { Texts } from './types'

export const es: Texts = {
  title: 'Monisto — presupuesto familiar compartido',
  description: 'Un presupuesto familiar para Android: varias monedas, funciona sin internet, un presupuesto compartido en todos los teléfonos de la familia.',
  nav: { features: 'Funciones', screens: 'Pantallas', install: 'Instalar', faq: 'Preguntas', story: 'Historia' },
  hero: {
    kicker: 'Presupuesto familiar para Android',
    h1: 'Una billetera para toda la familia',
    lead: 'Anota tus gastos en segundos, en cualquier moneda y sin internet. El presupuesto se comparte en todos los teléfonos de la familia.',
    download: 'Descargar para Android',
    mb: 'MB',
    meta: 'Versión {version} · Android 8+ · se actualiza sola',
    sha: 'Suma de comprobación SHA-256',
    alt: 'La pantalla Resumen de la app',
  },
  qr: { title: '¿Estás en una computadora?', text: 'Apunta la cámara del teléfono al código para abrir esta página en el teléfono.' },
  features: {
    h2: 'Todo lo que una familia necesita, nada de más',
    lead: 'El dinero de la familia en un solo lugar: quién gastó qué, cuánto queda y para qué ahorran.',
    items: [
      { icon: 'family', title: 'Juntos', text: 'Los movimientos de todos los teléfonos de la familia, en un solo lugar. Se ve quién anotó qué, y la sincronización es automática.', screen: 'family', alt: 'La pantalla Familia' },
      { icon: 'currency', title: 'Varias monedas', text: 'Pesos, dólares, rublos, drams, cripto: cada cuenta en su moneda, el total en una sola. Las cotizaciones se actualizan solas.', screen: 'converter', alt: 'Conversor de monedas' },
      { icon: 'quick', title: 'Segundos por movimiento', text: 'Monto, categoría y listo. O escanea el código QR del ticket: el monto y el comercio se completan solos.', screen: 'entry', alt: 'Un movimiento nuevo' },
      { icon: 'offline', title: 'Sin internet', text: 'Los movimientos se guardan al instante en el teléfono. El presupuesto compartido se pone al día cuando vuelve la conexión.', screen: 'home', alt: 'La pantalla Resumen' },
      { icon: 'reports', title: 'Informes claros', text: 'En qué se fue el dinero, cómo va el mes frente a los anteriores, límites por categoría y el resumen del mes.', screen: 'reports', alt: 'La pantalla Informes' },
      { icon: 'goals', title: 'Metas', text: 'Un viaje, una reforma, un colchón: cuánto llevan ahorrado y cuánto apartar cada mes.', screen: 'goals', alt: 'La pantalla Metas' },
      { icon: 'trips', title: 'Viajes', text: 'El presupuesto del viaje, el gasto por día y lo que queda, incluso en otra moneda.', screen: 'trips', alt: 'La pantalla Viajes' },
    ],
  },
  gallery: {
    h2: 'Cómo se ve',
    light: 'Claro',
    dark: 'Oscuro',
    items: [
      { screen: 'home', caption: 'Resumen' },
      { screen: 'entry', caption: 'Nuevo movimiento' },
      { screen: 'reports', caption: 'Informes' },
      { screen: 'recap', caption: 'Resumen del mes' },
      { screen: 'budgets', caption: 'Presupuestos' },
      { screen: 'goals', caption: 'Metas' },
      { screen: 'trips', caption: 'Viajes' },
      { screen: 'family', caption: 'Familia' },
    ],
  },
  install: {
    h2: 'Cómo instalar',
    inviteTitle: 'Necesitas un código de invitación',
    inviteText: 'Por ahora la app es solo por invitación: introduce el código al abrirla. Pídeselo a quien te invitó.',
    updateTitle: 'Cómo actualizar',
    updateText: 'No tienes que hacer nada: la app te avisa de una nueva versión; toca «Actualizar».',
    news: 'Novedades de {version}',
  },
  faq: {
    h2: 'Preguntas frecuentes',
    items: [
      { q: '¿Por qué no está en Google Play?', a: 'Pronto estará. Por ahora se instala desde este sitio: es la misma app, firmada con nuestra clave.' },
      { q: '¿Es seguro?', a: 'Sí. Android avisa de todas las apps que no son de Google Play. Puedes verificar el archivo con la suma de comprobación debajo del botón «Descargar».' },
      { q: '¿Dónde están mis datos?', a: 'En tu teléfono. Si activas «Familia», los movimientos compartidos solo los ven sus miembros. Sin publicidad ni rastreo.' },
      { q: '¿Necesito internet?', a: 'No. Todo se guarda y se calcula sin conexión. Internet solo sirve para compartir movimientos con la familia y actualizar cotizaciones.' },
      { q: '¿Cuánto cuesta?', a: 'Por ahora es gratis.' },
    ],
  },
  story: {
    h2: 'Historia y planes',
    lead: 'Hicimos la app para nuestra familia: llevar un presupuesto compartido en varias monedas, de mudanza en mudanza. Ahora la compartimos.',
    items: [
      { when: '2026', title: 'El comienzo', text: 'Primeras versiones: un presupuesto familiar compartido, varias monedas, funciona sin internet.', done: true },
      { when: 'Ahora', title: 'Una versión estable', text: 'Informes, metas, viajes, resúmenes del mes y del año. Se instala desde este sitio.', done: false },
      { when: 'Pronto', title: 'Google Play', text: 'Se instala y se actualiza como cualquier app.', done: false },
    ],
  },
  footer: { note: 'Solo para Android. Tus datos se quedan en tu teléfono.', privacy: 'Privacidad', delete: 'Eliminar datos', contact: '¿Una pregunta o una idea? «Más → Opinión» en la app.' },
}

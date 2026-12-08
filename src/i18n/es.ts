import type { Texts } from './types'

export const es: Texts = {
  title: 'Monisto — presupuesto familiar para Android',
  description: 'Todos los gastos de la familia en una app: en cualquier moneda, incluso sin internet. Cada uno en su teléfono.',
  nav: { features: 'Funciones', screens: 'Pantallas', install: 'Instalar', faq: 'Preguntas', story: 'Historia' },
  hero: {
    kicker: 'Presupuesto familiar para Android',
    h1: 'Una billetera para toda la familia',
    lead: 'Anota tus gastos en segundos, en cualquier moneda y sin internet. Toda la familia ve un mismo presupuesto, cada uno en su teléfono.',
    download: 'Descargar para Android',
    mb: 'MB',
    meta: 'Versión {version} · Android 8+ · se actualiza automáticamente',
    sha: 'Suma de comprobación SHA-256',
    alt: 'La pantalla Resumen de la app',
  },
  qr: { title: '¿Lo abriste en la computadora?', text: 'Apunta la cámara del teléfono al código para abrir esta página en el teléfono.' },
  features: {
    h2: 'Qué hace Monisto',
    lead: 'El dinero de la familia en un solo lugar: quién gastó qué, cuánto queda y para qué ahorras.',
    items: [
      { icon: 'family', title: 'Juntos', text: 'Los movimientos de todos los teléfonos de la familia, en un solo lugar. Se ve quién anotó qué, y no hay que pasarse nada.' },
      { icon: 'currency', title: 'Varias monedas', text: 'Pesos, dólares, rublos, drams, cripto: cada cuenta en su moneda, el total en una sola. Las cotizaciones se actualizan solas.' },
      { icon: 'quick', title: 'Segundos por movimiento', text: 'Monto, categoría y listo. ¿El ticket tiene código QR? Escanéalo, y el monto y el comercio salen del ticket.' },
      { icon: 'offline', title: 'Sin internet', text: 'Los movimientos se guardan al instante en el teléfono, y la familia los ve en cuanto vuelve la conexión.' },
      { icon: 'reports', title: 'Informes claros', text: 'En qué se fue el dinero, cómo va el mes frente a los anteriores, límites por categoría y el resumen del mes.' },
      { icon: 'goals', title: 'Metas', text: 'Un viaje, una reforma, un colchón: cuánto llevas ahorrado y cuánto apartar cada mes.' },
      { icon: 'trips', title: 'Viajes', text: 'El presupuesto del viaje, el gasto por día y lo que queda, incluso en la moneda local.' },
    ],
  },
  gallery: {
    h2: 'Cómo se ve',
    light: 'Claro',
    dark: 'Oscuro',
    prev: 'Anterior',
    next: 'Siguiente',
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
    updateTitle: 'Cómo actualizar',
    updateText: 'Cuando salga una versión nueva, la app te avisa. Solo toca «Actualizar».',
    news: 'Novedades de {version}',
  },
  faq: {
    h2: 'Preguntas frecuentes',
    items: [
      { q: '¿Por qué no está en Google Play?', a: 'Pronto estará. Por ahora, descárgala aquí, y las actualizaciones te llegan igual.' },
      { q: '¿Es seguro?', a: 'Sí. La app no tiene publicidad y no recopilamos tus gastos. Android muestra ese aviso con todo lo que no viene de Google Play. Si quieres verificar el archivo, la suma de comprobación está debajo del botón «Descargar».' },
      { q: '¿Dónde están mis datos?', a: 'En tu teléfono. Si activas «Familia», los movimientos compartidos solo los ven sus miembros. Sin publicidad ni rastreo.' },
      { q: '¿Necesito internet?', a: 'No. Todo se guarda y se calcula sin conexión. Internet solo sirve para compartir movimientos con la familia y actualizar cotizaciones.' },
      { q: '¿Cuánto cuesta?', a: 'Por ahora es gratis.' },
    ],
  },
  story: {
    h2: 'Historia y planes',
    lead: 'Hicimos Monisto para nuestra familia: nos mudamos a menudo y tenemos dinero en varias monedas. Ahora la compartimos contigo.',
    items: [
      { when: '2026', title: 'El comienzo', text: 'Primeras versiones: un presupuesto familiar compartido, varias monedas, funciona sin internet.', done: true },
      { when: 'Ahora', title: 'Lo que ya hay', text: 'Informes, metas, viajes, resúmenes del mes y del año.', done: false },
      { when: 'Pronto', title: 'Google Play', text: 'Se podrá instalar desde Google Play, como cualquier otra app.', done: false },
    ],
  },
  footer: { note: 'Solo para Android. Tus datos se quedan en tu teléfono.', privacy: 'Privacidad', delete: 'Eliminar datos', contact: '¿Una pregunta o una idea? «Más → Opinión» en la app.' },
}

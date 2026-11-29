export type VariantId = "general" | "carnicerias" | "almacenes";

export type RubroId =
  | "carniceria"
  | "almacen"
  | "verduleria"
  | "panaderia"
  | "fiambreria"
  | "kiosco"
  | "hibrido";

export interface FunnelVariantConfig {
  id: VariantId;
  path: string;
  label: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  trustLine: string;
  defaultRubro: RubroId;
  previewMode: "carniceria" | "almacen";
  metaTitle: string;
  metaDescription: string;
}

export interface RubroItem {
  id: RubroId;
  name: string;
  badge?: string;
  summary: string;
  modules: string[];
  exampleFlow: string;
}

export const CONTACT_PLACEHOLDER = {
  whatsappUrl: "#completar-whatsapp",
  whatsappLabel: "[COMPLETAR: WhatsApp comercial o link de agenda]",
  offerNote:
    "Configuración asistida y prueba en homologación ARCA sin emitir comprobantes reales.",
  pricingNote:
    "[COMPLETAR: Planes y precios mensuales en ARS, qué incluye cada plan y si se cobra por sucursal/caja]",
  offerDetail:
    "[COMPLETAR: Oferta de entrada — ej. demo en vivo de 15 min, prueba gratis de X días o carga inicial incluida]",
  socialProof:
    "[COMPLETAR: Prueba social real — logos o nombres de comercios activos, testimonios reales o cantidad verificable de tickets/locales]",
};

export const FUNNEL_VARIANTS: Record<VariantId, FunnelVariantConfig> = {
  general: {
    id: "general",
    path: "/",
    label: "Multi-rubro (General)",
    eyebrow: "POS Offline-First + Facturación ARCA para comercios en Argentina",
    headline:
      "Cobra en segundos, factura en ARCA y controla tu stock incluso cuando se corta internet.",
    subheadline:
      "Sistema de mostrador para carnicerías, almacenes, verdulerías y comercios de barrio. Factura A, B y C con CAE, lee balanzas, cobra con QR de Mercado Pago y mira tus cajas desde el celular.",
    primaryCta: "Pedir una demo en vivo",
    secondaryCta: "Ver cómo funciona en 2 minutos",
    trustLine: "Funciona sin internet · Contingencia ARCA 5 días · PWA para el dueño",
    defaultRubro: "carniceria",
    previewMode: "carniceria",
    metaTitle: "REOS — Punto de venta offline-first y facturación ARCA para comercios",
    metaDescription:
      "Cobra en segundos, factura en ARCA con contingencia automática, lee balanzas y controla tu stock aunque se corte internet.",
  },
  carnicerias: {
    id: "carnicerias",
    path: "/carnicerias",
    label: "Especialidad Carnicerías",
    eyebrow: "POS Offline-First hecho para Carnicerías y Frigoríficos de barrio",
    headline:
      "El sistema de mostrador y facturación hecho para carnicerías: balanza, desposte, ARCA y caja en un solo lugar.",
    subheadline:
      "Lee etiquetas de balanza al instante, calcula el rinde real de cada media res, descuenta insumos de elaborados y sigue cobrando aunque se corte internet o se caiga ARCA.",
    primaryCta: "Pedir demo para mi carnicería",
    secondaryCta: "Ver cómo funciona en 2 minutos",
    trustLine: "Balanza Kretz / Systel / Toledo · Desposte y mermas · Contingencia ARCA",
    defaultRubro: "carniceria",
    previewMode: "carniceria",
    metaTitle: "REOS Carnicerías — Balanza, desposte, stock y facturación ARCA offline",
    metaDescription:
      "Sistema de mostrador para carnicerías en Argentina: lectura de balanzas, desposte de medias reses, elaborados con recetas y facturación ARCA sin frenar la fila.",
  },
  almacenes: {
    id: "almacenes",
    path: "/almacenes",
    label: "Almacenes, Verdulerías y Kioscos",
    eyebrow: "POS Offline-First para Almacenes, Autoservicios, Verdulerías y Kioscos",
    headline:
      "Que un corte de internet o una caída de ARCA nunca más te frene la fila en el mostrador.",
    subheadline:
      "Escanea códigos de barras en segundos con catálogo maestro compartido, acepta pagos combinados con QR de Mercado Pago, controla fiados con tope y vence la mercadería antes de perderla.",
    primaryCta: "Pedir demo para mi comercio",
    secondaryCta: "Ver cómo funciona en 2 minutos",
    trustLine: "Catálogo maestro EAN/UPC · Mercado Pago QR · Fiados con límite",
    defaultRubro: "almacen",
    previewMode: "almacen",
    metaTitle: "REOS Comercios — POS rápido, catálogo maestro, QR y ARCA sin internet",
    metaDescription:
      "Punto de venta para almacenes, autoservicios, verdulerías y kioscos en Argentina. Cobro ágil por teclado, Mercado Pago QR, fiados con límite y facturación ARCA.",
  },
};

export const RUBROS: RubroItem[] = [
  {
    id: "carniceria",
    name: "Carnicería",
    badge: "Especialidad",
    summary:
      "Pensado para venta al peso, desposte de medias reses, mermas y elaborados sin planillas aparte.",
    modules: [
      "Lectura directa de balanzas (EAN-13 prefijos 20/02, Kretz, Systel y Toledo)",
      "Desposte de medias reses por carnicero con rinde y costo real por corte",
      "Elaborados con recetas (descuenta materia prima y suma producto terminado)",
      "Control físico de cámara y kardex en tiempo real",
    ],
    exampleFlow:
      "Entra la media res → registras el desposte → la balanza etiqueta el corte → el mostrador cobra y factura en segundos.",
  },
  {
    id: "almacen",
    name: "Almacén / Autoservicio",
    summary:
      "Alta rápida de productos y cobro veloz en hora pico sin soltar el teclado.",
    modules: [
      "Lectura rápida de código de barras y atajos de teclado (Alt+1 a Alt+6)",
      "Catálogo maestro compartido: escaneas un EAN/UPC y autocompleta los datos",
      "Compras a proveedores con carga de factura, IVA/percepciones y costo real",
      "Control de vencimientos y alertas de stock mínimo",
    ],
    exampleFlow:
      "Escaneas mercadería nueva → REOS trae nombre y datos del catálogo maestro → actualizas precio y ya está a la venta.",
  },
  {
    id: "verduleria",
    name: "Verdulería",
    summary:
      "Venta por peso ágil, precios actualizados al instante y control de compras diarias.",
    modules: [
      "Venta por peso con balanza integrada y exportación de listado de PLUs",
      "Compras a proveedores con actualización de último costo o promedio ponderado",
      "Pagos combinados en el mismo ticket (efectivo + transferencia + Mercado Pago QR)",
    ],
    exampleFlow:
      "Pesas en balanza o seleccionas PLU rápido → cobras mitad efectivo y mitad QR → sale ticket térmico al instante.",
  },
  {
    id: "panaderia",
    name: "Panadería / Rotisería",
    summary:
      "Controla insumos de producción propia, venta por peso y pedidos del día.",
    modules: [
      "Recetas de elaboración propia con descuento automático de insumos",
      "Venta por peso con balanza y tickets térmicos",
      "Tienda online pública (/pedidos/tu-comercio) para recibir encargos",
      "Control de vencimientos y compras a proveedores",
    ],
    exampleFlow:
      "Cargas la producción del día → se descuentan harina e insumos → vendes en mostrador o recibís pedidos por link.",
  },
  {
    id: "fiambreria",
    name: "Fiambrería / Quesería",
    summary:
      "Etiquetas de peso y precio variable sin tipear decimales en cada venta.",
    modules: [
      "Lectura automática de etiquetas EAN-13 de peso/precio variable",
      "Control de vencimientos por lote o mercadería sensible",
      "Compras a proveedores y cuenta corriente con límite para clientes frecuentes",
    ],
    exampleFlow:
      "Feteas y etiquetas en balanza → lees el código en caja → cero errores de tipeo en gramos o importes.",
  },
  {
    id: "kiosco",
    name: "Kiosco / Drugstore",
    summary:
      "Velocidad pura de teclado, cobro QR sin confusiones y turnos de caja auditables.",
    modules: [
      "Escaneo veloz de códigos de barras y cobro 100% operable con teclado",
      "Apertura y cierre de turno por cajero con ingresos, retiros y pagos",
      "Catálogo maestro compartido y control de vencimientos",
    ],
    exampleFlow:
      "Cambias de turno en 1 minuto → cada cajero rinde su caja con registro de efectivo, débito, transferencia y QR.",
  },
  {
    id: "hibrido",
    name: "Comercio híbrido",
    summary:
      "¿Tenés autoservicio + carnicería + verdulería? Combina rubros en una sola caja sin pagar ni ver pantallas de sobra.",
    modules: [
      "Activas o desactivas módulos por empresa (balanza, desposte, elaborados, vencimientos)",
      "Un solo ticket puede mezclar productos por código de barras y cortes por peso",
      "Panel único para el dueño y exportaciones ordenadas para el contador",
    ],
    exampleFlow:
      "El cliente lleva carne pesada, gaseosa con código de barras y pan → todo sale en un único ticket y una sola factura ARCA.",
  },
];

export interface PainScene {
  moment: string;
  title: string;
  consequence: string;
  reosFix: string;
}

export interface PainSectionConfig {
  eyebrow: string;
  heading: string;
  scenes: PainScene[];
}

export const PAIN_SECTIONS: Record<VariantId, PainSectionConfig> = {
  general: {
    eyebrow: "La realidad de todos los días",
    heading:
      "Si estás cansado de perder tiempo y plata en el mostrador, esto es para vos",
    scenes: [
      {
        moment: "Corte de señal",
        title: "¿Se corta internet o se cae ARCA con la fila llena?",
        consequence:
          "Los sistemas web se clavan, frenan la caja o después te duplican tickets.",
        reosFix:
          "Seguís cobrando e imprimiendo igual en la PC del local. Cuando vuelve la conexión o responde ARCA, las ventas y los CAE se envían solos en orden.",
      },
      {
        moment: "Hora pico",
        title: "¿El cajero pierde tiempo con el mouse y pagos partidos?",
        consequence:
          "Entre tipear códigos, pesar en balanza y cobrar mitad efectivo y mitad QR, la fila se atrasa.",
        reosFix:
          "Manejás la caja con atajos de teclado, leés directo la etiqueta de la balanza y cerrás pagos combinados en el mismo ticket.",
      },
      {
        moment: "Cierre del día",
        title: "¿Cerrás la caja y no sabés dónde quedó la diferencia?",
        consequence:
          "Mermas sin anotar, cuadernos de fiados que se pierden y devoluciones que descuadran el stock.",
        reosFix:
          "Cada cajero rinde su turno, el stock se descuenta en cada venta y las cuentas corrientes tienen tope de deuda.",
      },
    ],
  },
  carnicerias: {
    eyebrow: "Para dueños de carnicerías",
    heading:
      "Si renegás todos los días con esto en tu carnicería, REOS es para vos",
    scenes: [
      {
        moment: "Pedidos por WhatsApp",
        title: "¿Cansado de tener miles de pedidos sueltos en WhatsApp?",
        consequence:
          "Audios largos, capturas y cambios de último momento que se pierden entre corte y corte.",
        reosFix:
          "Tenés tu propio link de pedidos online (/pedidos/tu-comercio) para que el cliente elija y vos los veas ordenados para preparar.",
      },
      {
        moment: "Facturación ARCA",
        title: "¿Cansado de facturar venta por venta a mano en ARCA?",
        consequence:
          "Perdés tiempo cargando importes uno por uno o te quedás de noche pasando tickets cuando hay fila.",
        reosFix:
          "Cobrás en mostrador y la factura A, B o C sale sola con CAE y QR oficial. Si ARCA se cae, queda en cola y se emite apenas vuelve.",
      },
      {
        moment: "Media res y desposte",
        title: "¿No sabés el rendimiento real de cada media res?",
        consequence:
          "Sabés cuánto pagaste al frigorífico, pero no cuánto rindió cada corte ni dónde se fue la merma.",
        reosFix:
          "Cargás la media res, registrás el desposte por carnicero y ves el rinde y el costo real por kilo de cada corte.",
      },
    ],
  },
  almacenes: {
    eyebrow: "Para almacenes, verdulerías y kioscos",
    heading:
      "Si estás cansado de que la caja frene tu negocio, esto es para vos",
    scenes: [
      {
        moment: "Carga de productos",
        title: "¿Cansado de perder horas cargando códigos uno por uno?",
        consequence:
          "Cada vez que entra mercadería nueva tenés que tipear nombres y datos a mano.",
        reosFix:
          "Escaneás el código de barras y REOS autocompleta los datos desde el catálogo maestro compartido. Ponés el precio y ya vendés.",
      },
      {
        moment: "Corte de señal",
        title: "¿Se corta internet y la fila queda parada esperando?",
        consequence:
          "Los sistemas en la nube se cuelgan justo cuando más gente tenés en el mostrador.",
        reosFix:
          "Funciona instalado en tu PC sin depender de internet ni de ARCA. Seguís cobrando con teclado y QR, y sincroniza solo al volver.",
      },
      {
        moment: "Fiados y vencimientos",
        title: "¿Cansado de perder plata entre cuadernos y mercadería vencida?",
        consequence:
          "Fiados que nadie cobra a tiempo y productos en góndola que se vencen antes de venderse.",
        reosFix:
          "Cuentas corrientes con tope de deuda por cliente, alertas de vencimiento y cierres de turno claros por cajero.",
      },
    ],
  },
};

export const THREE_STEPS = [
  {
    step: "01",
    title: "Configuras tu rubro y certificados ARCA",
    detail:
      "Activas solo los módulos que usa tu comercio (puedes probar todo primero en modo homologación sin emitir facturas reales).",
  },
  {
    step: "02",
    title: "Cargas tu catálogo en minutos",
    detail:
      "Escaneas códigos de barras con el catálogo maestro compartido o importas tus PLUs de balanza Kretz, Systel o Toledo.",
  },
  {
    step: "03",
    title: "Vendes en mostrador y controlas desde el celular",
    detail:
      "Tickets térmicos, CAE oficial, Mercado Pago QR, fiados con límite y notificaciones en vivo en el panel móvil (PWA).",
  },
];

export const FEATURE_BLOCKS = [
  {
    tag: "Mostrador & Balanza",
    title: "Cobro en segundos sin soltar el teclado",
    points: [
      "Atajos rápidos (Alt+1 a Alt+6) para moverte entre mostrador, tickets, catálogo, caja, elaborados y ofertas.",
      "Lectura directa de etiquetas de balanza EAN-13 (prefijos 20 y 02) y conexión con balanzas Kretz, Systel y Toledo.",
      "Pagos combinados en una misma venta: efectivo, débito, crédito, transferencia, QR de Mercado Pago y cuenta corriente.",
    ],
  },
  {
    tag: "ARCA (ex-AFIP)",
    title: "Facturación electrónica con contingencia automática",
    points: [
      "Facturas A, B, C y Notas de Crédito con CAE y QR oficial, calculando automáticamente según condición de IVA y alícuotas (21%, 10.5%, 27%, 0%, exento).",
      "Si ARCA cae, encola y emite los CAE pendientes al volver (hasta 5 días) con bloqueo de numeración por punto de venta.",
      "Devoluciones parciales o totales en un solo flujo: emite la Nota de Crédito, reingresa el stock y ajusta el fiado.",
    ],
  },
  {
    tag: "Control de dueño & Contador",
    title: "Plata, stock y sucursales auditados desde el celular",
    points: [
      "Panel web instalable en el celular (PWA) con ventas, cajas, reportes y notificaciones push en tiempo real.",
      "Cuenta corriente (fiados) con límite de crédito, bloqueo al superar el tope y envío de resumen por WhatsApp.",
      "Acceso dedicado con rol Contador, exportaciones configurables, certificados cifrados (AES-256-GCM) y respaldos diarios verificados.",
    ],
  },
  {
    tag: "Canales de venta",
    title: "Vende también fuera del mostrador",
    points: [
      "Tienda pública de pedidos online con link propio (/pedidos/tu-comercio).",
      "Envío de comprobantes PDF A4 y resúmenes de deuda directo por WhatsApp.",
      "Generador de flyers promocionales y publicación en Instagram (feed, historias y carruseles).",
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    topic: "Corte de internet",
    generic: "Se cuelga o deja de vender",
    reos: "Offline-first real con base local y sincronización sin duplicados",
  },
  {
    topic: "ARCA caída",
    generic: "El cajero queda trabado esperando",
    reos: "Cola de contingencia automática que factura al volver (ventana 5 días)",
  },
  {
    topic: "Venta por peso",
    generic: "Tratan todo como unidades sueltas",
    reos: "Balanza integrada (EAN-13, Kretz/Systel/Toledo) + desposte y recetas",
  },
  {
    topic: "Canales extra",
    generic: "Solo cobran en mostrador",
    reos: "Tienda online de pedidos, WhatsApp, flyers e Instagram incluidos",
  },
  {
    topic: "Estudio contable",
    generic: "Planillas y papeles sueltos a fin de mes",
    reos: "Acceso directo con rol Contador y exportaciones configurables",
  },
];

export const FAQ_ITEMS = [
  {
    q: "¿Qué pasa si se corta internet en el local?",
    a: "Seguís cobrando, imprimiendo tickets y consultando precios normalmente porque REOS funciona con base de datos local. Cuando vuelve la conexión, las ventas se sincronizan solas en orden y sin duplicarse.",
  },
  {
    q: "¿Y si ARCA está caída al momento de facturar?",
    a: "La venta no se detiene. Queda registrada en el mostrador y entra en una cola automática de contingencia que detecta cuando ARCA responde y emite los CAE pendientes dentro de la ventana legal de 5 días.",
  },
  {
    q: "¿Sirve con mi balanza actual?",
    a: "Sí. Lee directo etiquetas EAN-13 de peso o precio variable (prefijos 20 y 02) y cuenta con integración para balanzas comerciales Kretz, Systel y Toledo, además de exportación de PLUs.",
  },
  {
    q: "Tengo carnicería y verdulería (o almacén) juntos, ¿me sirve?",
    a: "Sí. REOS funciona en modo multi-rubro configurable: podés combinar rubros en la misma empresa y activar solo los módulos que usás (balanza, desposte, elaborados, proveedores, vencimientos) en una sola caja.",
  },
  {
    q: "¿Cómo protege mis certificados de ARCA y mis datos?",
    a: "Los certificados fiscales y tokens de Mercado Pago se guardan cifrados (AES-256-GCM) y la plataforma ejecuta respaldos diarios automáticos fuera del servidor con verificación mensual de restauración.",
  },
  {
    q: "¿Mi contador puede ver los comprobantes sin pedirme papeles?",
    a: "Sí. Podés invitar a tu estudio contable con un rol dedicado de Contador para que consulte comprobantes, compras y descargue exportaciones configurables.",
  },
];


# Brief Comercial y de Producto para Landing Page — REOS

> **Cómo usar este documento:** Pega este archivo completo en la IA que va a diseñar o redactar tu landing page. Contiene únicamente funcionalidades **realmente implementadas hoy en REOS**, traducidas a beneficios comerciales, estructura de página recomendada, ángulos de copy y reglas para que la IA no invente datos falsos.

---

## 1. Instrucciones para la IA que diseña/redacta la landing

- **Objetivo de la página:** Conseguir demos agendadas o consultas por WhatsApp de dueños de comercios de barrio y medianos en Argentina.
- **Idioma y tono:** Español de Argentina, directo, concreto y cercano, sin exageraciones ni frases genéricas de software corporativo. Habla como alguien que conoce el mostrador real (cortes de internet, colas de gente, balanzas, ARCA caída, fiados, cierres de caja).
- **Regla estricta de veracidad:** Usa solo las capacidades documentadas en este brief. No inventes porcentajes de ahorro, cantidad de clientes, testimonios ni precios. Donde falte un dato del negocio, deja el marcador `[COMPLETAR: ...]` indicado en la sección 9.
- **Evitar clichés de IA:** No uses frases como *"No es solo un POS, es..."*, *"Sin papeles, sin errores, sin estrés"*, *"Lleva tu negocio al siguiente nivel"*, *"Solución integral robusta e innovadora"*. Describe hechos concretos y resultados observables.

---

## 2. Qué es REOS (en una frase)

**REOS** es un sistema de punto de venta (POS) de escritorio que funciona sin internet, con facturación electrónica ARCA (ex-AFIP), balanzas integradas, cobro con QR de Mercado Pago, control de stock, caja y gestión desde el celular o la web, pensado para carnicerías y comercios de cercanía en Argentina.

---

## 3. Público objetivo y rubros soportados

REOS nació para carnicerías (uno de los rubros más exigentes por venta al peso, balanzas, mermas y desposte) y hoy funciona en modo **multi-rubro configurable**: cada comercio activa solo los módulos que necesita, y los comercios híbridos (por ejemplo, almacén + verdulería + carnicería) combinan módulos sin pagar ni ver pantallas que no usan.

| Rubro | Módulos que activa por defecto |
|---|---|
| **Carnicería** *(especialidad principal)* | Balanza, desposte de medias reses, elaborados con recetas, control de cámara |
| **Almacén / Autoservicio** | Lectura rápida de código de barras, catálogo maestro compartido, compras a proveedores, control de vencimientos |
| **Verdulería** | Venta por peso con balanza, compras a proveedores |
| **Panadería / Rotisería** | Balanza, recetas de elaboración propia, compras a proveedores, vencimientos |
| **Kiosco / Drugstore** | Escaneo rápido de código de barras, catálogo maestro, proveedores, vencimientos |
| **Fiambrería / Quesería** | Balanza, compras a proveedores, vencimientos |
| **Comercios híbridos** | Combina dos o más rubros (ej. autoservicio con carnicería y verdulería) en una sola caja |

### Perfil del comprador (Decision Maker)
- **Dueño o encargado de comercio** (1 a varias sucursales) que atiende o supervisa el mostrador, sufre cuando se corta internet o se cae ARCA, pierde plata por mermas/diferencias de caja/fiados mal anotados y necesita controlar el negocio desde la casa o el celular.
- **Perfil secundario (influenciador):** El **contador** del comercio, que necesita los comprobantes emitidos, compras y exportaciones ordenadas sin perseguir papeles a fin de mes.

---

## 4. Dolores reales que resuelve REOS

1. **Se corta internet o se cae ARCA y se frena la cola:** La mayoría de los sistemas web dejan de cobrar o duplican tickets al volver la conexión.
2. **El mostrador va lento con el mouse:** En hora pico el cajero necesita cobrar en segundos, leer etiquetas de balanza y aceptar pagos combinados (efectivo + transferencia + QR).
3. **Nadie sabe cuánto se gana de verdad ni dónde se va la mercadería:** Sin costo real por corte (desposte), sin kardex de stock ni cierres de caja auditables, las mermas y diferencias de efectivo pasan desapercibidas.
4. **Los fiados en cuaderno se pierden o se pasan del límite:** Sin control de deuda ni saldo por cliente, el comercio financia de más sin darse cuenta.
5. **Emitir una devolución o anular una factura es un dolor de cabeza:** Hay que entrar a la web de ARCA a mano, hacer la Nota de Crédito, volver a sumar el stock y corregir el fiado aparte.
6. **Cargar productos nuevos lleva horas:** Cada comercio carga a mano los mismos códigos de barras de siempre.

---

## 5. Propuesta de valor y capacidades reales (Feature → Beneficio)

### Pilar 1 — Mostrador rápido y Offline-First de verdad
- **Sigue vendiendo sin internet:** App de escritorio instalable con base local. Si se corta la conexión, el cajero sigue vendiendo, imprimiendo tickets y consultando precios; cuando vuelve internet, las ventas se sincronizan solas en orden y **nunca se duplican** (control por clave de idempotencia).
- **Operable 100% con teclado:** Atajos rápidos (`Alt+1` a `Alt+6`) para cambiar entre mostrador, tickets, catálogo, caja, elaborados y ofertas sin soltar el teclado.
- **Pagos combinados en una misma venta:** Acepta efectivo, débito, crédito, transferencia, QR de Mercado Pago y cuenta corriente en el mismo ticket.
- **Tickets térmicos y PDF A4:** Impresión directa en comandera térmica y comprobantes A4 listos para enviar por WhatsApp.

### Pilar 2 — Facturación electrónica ARCA (ex-AFIP) automática y con contingencia
- **Facturas A, B, C y Notas de Crédito con CAE y QR oficial:** Determina automáticamente el tipo de comprobante según la condición de IVA del comercio y del cliente, y desglosa alícuotas (21%, 10.5%, 27%, 0%, exento, no gravado).
- **Si ARCA se cae, la caja no se detiene:** La venta queda registrada al instante y un proceso automático en segundo plano detecta cuando ARCA vuelve y emite los CAE pendientes dentro de la ventana legal de 5 días.
- **Numeración protegida contra choques:** Bloqueo por punto de venta para que dos cajas o reintentos nunca rompan la correlatividad fiscal.
- **Devoluciones parciales y anulaciones en un solo flujo:** Al devolver ítems o anular una venta facturada, REOS emite la Nota de Crédito asociada en ARCA, reingresa el stock y descuenta la deuda del cliente automáticamente.
- **Modo pruebas y producción:** Permite probar todo en homologación antes de emitir comprobantes reales.

### Pilar 3 — Balanzas y códigos de barras listos para el mostrador
- **Etiquetas de balanza (EAN-13 de peso/precio variable):** Lee directo códigos con prefijos `20` y `02` sin tipear pesos ni importes.
- **Conexión directa con balanzas comerciales:** Integración con balanzas Kretz, Systel y Toledo, más exportación de listado de PLUs.
- **Catálogo maestro compartido de códigos de barras:** Al escanear un producto comercial (EAN/UPC con validación GS1), REOS autocompleta los datos desde el catálogo compartido para dar de alta mercadería en segundos.

### Pilar 4 — Cobros con Mercado Pago QR y Cuenta Corriente (Fiados)
- **Mercado Pago QR integrado en caja:** Conecta la cuenta de Mercado Pago de cada comercio por sucursal/caja y vincula cada cobro QR directo con su venta.
- **Cuenta corriente con límite de crédito:** Lleva el saldo exacto de cada cliente, bloquea ventas fiadas que superen el tope configurado, registra débitos/créditos con saldo resultante y permite enviar el resumen por WhatsApp.

### Pilar 5 — Control total del dinero, stock y proveedores
- **Turnos de caja auditables:** Apertura y cierre por cajero y sucursal, registro de ingresos/retiros de efectivo y pagos a proveedores desde caja.
- **Kardex de stock en tiempo real:** Cada venta, compra, devolución o control físico de cámara deja movimiento registrado con stock resultante y alertas de stock mínimo.
- **Compras a proveedores y costo real:** Carga facturas de compra con desglose de IVA/percepciones, adjunta foto o PDF de la factura, importa comprobantes recibidos de ARCA, actualiza el costo del producto (último costo o promedio ponderado) y lleva los pagos al proveedor.
- **Bitácora de actividad:** Registra acciones sensibles (devoluciones, anulaciones, cambios clave) con usuario, fecha y sucursal.

### Pilar 6 — Módulos especializados que un POS genérico no tiene
- **Desposte de medias reses (Carnicerías):** Carga la media res, registra el desposte por carnicero, mide el rinde real por corte y calcula el costo real por kilo.
- **Elaborados con recetas (Carnicerías, Panaderías, Rotiserías):** Convierte materia prima en elaborados (por ejemplo, carne + pan rallado → milanesas), descontando automáticamente el insumo y sumando el producto terminado al stock.

### Pilar 7 — Canales de venta, marketing y administración desde cualquier lugar
- **Panel web instalable en el celular (PWA):** El dueño ve ventas, stock, cajas, reportes y recibe notificaciones push en tiempo real cuando entra una venta.
- **Tienda pública de pedidos online:** Cada comercio tiene su propio link (`/pedidos/tu-comercio`) para recibir pedidos de clientes.
- **WhatsApp e Instagram integrados:** Envío de comprobantes y resúmenes por WhatsApp; generador de flyers promocionales y publicación directa en Instagram (feed, historias y carruseles).
- **Multiempresa, multisucursal y acceso para el contador:** Roles diferenciados (`admin`, `encargado`, `cajero`, `contador`), invitaciones para el estudio contable con exportaciones configurables, certificados cifrados (AES-256-GCM) y respaldos diarios automáticos fuera del servidor con verificación mensual de restauración.

---

## 6. Diferenciadores competitivos (por qué elegir REOS frente a un POS genérico)

| Frente a sistemas web genéricos (tipo kiosco/nube) | Ventaja real de REOS |
|---|---|
| Se cuelgan o dejan de vender cuando falla internet | **Offline-first real** con base local y sincronización idempotente sin ventas duplicadas |
| Si ARCA está caída, el cajero queda trabado | **Cola de contingencia automática** que factura al volver ARCA dentro de los 5 días legales |
| Tratan todos los productos como unidades sueltas | **Balanza integrada** (EAN-13 peso/precio, Kretz/Systel/Toledo, PLU automático) + **Desposte y recetas de elaborados** |
| Solo cobran en mostrador | Incluye **tienda online de pedidos, WhatsApp, flyers e Instagram** en la misma plataforma |
| Dejan al contador afuera | **Acceso directo con rol Contador** y exportaciones configurables |

---

## 7. Estructura recomendada para la landing page

### 1. Hero (Above the fold)
- **Ángulo principal:** Vende en mostrador sin depender de internet ni de ARCA, con balanza, Mercado Pago y stock conectados.
- **Opciones de titular (elegir 1 según campaña):**
  - *Opción A (Multi-rubro / general):* **"Cobra en segundos, factura en ARCA y controla tu stock incluso cuando se corta internet."**
  - *Opción B (Enfoque carnicería):* **"El sistema de mostrador y facturación hecho para carnicerías: balanza, desposte, ARCA y caja en un solo lugar."**
  - *Opción C (Dolor operativo):* **"Que un corte de internet o una caída de ARCA nunca más te frene la fila en el mostrador."**
- **Subtítulo:** Punto de venta offline-first para carnicerías, almacenes, verdulerías y comercios de barrio en Argentina. Factura A, B y C con CAE, lee balanzas, cobra con QR de Mercado Pago y controla tu negocio desde el celular.
- **CTA principal:** `Pedir una demo en vivo` *(o `Probar REOS en mi comercio`)*
- **CTA secundario:** `Ver cómo funciona en 2 minutos`
- **Visual sugerido:** Captura real del mostrador POS (mostrando lectura de balanza/PLU + cobro rápido) acompañada de una vista móvil del panel de administración.

### 2. Banda de rubros (selector o tarjetas interactivas)
Mostrar que se adapta al comercio sin pantallas de sobra: **Carnicería · Almacén / Autoservicio · Verdulería · Panadería / Rotisería · Fiambrería · Kiosco · Comercios híbridos**.

### 3. El problema del mostrador (3 escenas concretas)
1. **Se corta internet a las 12:30 del sábado** → con REOS sigues vendiendo e imprimiendo; al volver la señal sincroniza solo sin duplicar un ticket.
2. **ARCA devuelve error en medio de una fila** → cobras igual y el motor de contingencia emite el CAE apenas ARCA responde.
3. **Al cerrar el día no cierran ni la caja ni los kilos** → turnos auditables por cajero, kardex de stock en cada venta y desposte con rinde real.

### 4. Cómo funciona en 3 pasos
1. **Configuras tu rubro y certificados ARCA** (en homologación o producción) y activas solo los módulos que usas.
2. **Cargas tu catálogo en minutos** (escaneando códigos de barras con el catálogo maestro o importando tus PLUs de balanza).
3. **Empiezas a vender en mostrador y controlar desde el celular** (tickets, CAE, Mercado Pago QR, stock, fiados y reportes).

### 5. Bloques de funciones clave (mostrar visualmente, no solo texto)
- **Bloque A — Mostrador y Balanza:** teclado rápido, EAN-13 de peso/precio, Kretz/Systel/Toledo, pagos mixtos.
- **Bloque B — ARCA sin dolores de cabeza:** Facturas A/B/C, QR oficial, contingencia automática, devoluciones con Nota de Crédito automática.
- **Bloque C — Control de dueño:** turnos de caja, cuenta corriente con límite, compras a proveedores con costo real, bitácora de auditoría, portal contador.
- **Bloque D — Especialidad Carnicería y Elaborados:** desposte de medias reses con costo por corte, control de cámara, recetas de elaborados.
- **Bloque E — Vende más allá del mostrador:** tienda online de pedidos, tickets por WhatsApp y flyers listos para Instagram.

### 6. Manejo de objeciones (FAQ)
- **¿Qué pasa si se corta internet en el local?** Seguís cobrando e imprimiendo normalmente; cuando vuelve internet se sincronizan las ventas solas y el sistema evita duplicados.
- **¿Y si ARCA está caída al momento de facturar?** La venta no se frena. Queda en cola de contingencia y se factura automáticamente apenas ARCA vuelve a responder (dentro de la ventana legal de 5 días).
- **¿Sirve con mi balanza actual?** Lee etiquetas EAN-13 de peso/precio variable (prefijos 20 y 02) y cuenta con drivers para balanzas Kretz, Systel y Toledo.
- **Tengo carnicería y verdulería (o almacén) juntos, ¿me sirve?** Sí. Puedes combinar rubros en la misma empresa y activar o desactivar módulos (balanza, desposte, elaborados, proveedores, vencimientos) según tu operación.
- **¿Cómo protege mis certificados de ARCA y mis datos?** Los certificados fiscales y tokens de Mercado Pago se guardan cifrados (AES-256-GCM) y la plataforma realiza respaldos diarios automáticos fuera del servidor con pruebas mensuales de restauración.
- **¿Mi contador puede ver los comprobantes sin pedirme papeles?** Sí, puedes invitar a tu contador con acceso dedicado y formatos de exportación configurables.

### 7. CTA Final
- Repetir la promesa central + botón directo a demo/WhatsApp + frase de reducción de riesgo (`[COMPLETAR: ej. "Configuración asistida y prueba en homologación sin emitir facturas reales"]`).

---

## 8. Objeciones que la IA debe anticipar en el diseño
- **No mostrar pantallas abrumadoras:** El dueño de comercio teme sistemas complejos tipo ERP. La landing debe transmitir **velocidad en el mostrador** (pocos pasos, teclas rápidas, botones claros) y **claridad en el panel del dueño**.
- **Separar "para cualquier comercio" de "especialidad carnicería":** Si el visitante tiene un almacén, no debe sentir que el sistema es "solo para carnicerías"; si tiene una carnicería, debe ver al instante que REOS entiende medias reses, desposte y balanza mejor que ningún genérico. Usar tabs por rubro resuelve ambos casos en una misma página.

---

## 9. Datos del negocio que falta completar antes de publicar (`[COMPLETAR]`)

Antes de subir la landing a producción, define estos datos (no dejes que la IA los invente):

- `[COMPLETAR: Planes y precios mensuales en ARS, qué incluye cada plan y si se cobra por sucursal/caja]`
- `[COMPLETAR: Oferta de entrada — ej. demo en vivo de 15 min, prueba gratis de X días, onboarding/carga inicial incluida]`
- `[COMPLETAR: Canal de contacto principal — número de WhatsApp comercial, link de Calendly o formulario]`
- `[COMPLETAR: Prueba social real — logos o nombres de comercios activos, testimonios reales o cantidad verificable de tickets/locales]`
- `[COMPLETAR: Capturas de pantalla reales o video corto (30–60 s) del POS en mostrador y del panel Admin]`
- `[COMPLETAR: Identidad visual — paleta de colores oficial de REOS, logo en SVG y tipografía]`


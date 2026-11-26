// CONFIG — Desingbanfield (muebles a medida, Banfield, zona sur)
// Todo lo editable de la web vive acá. Lo marcado PENDIENTE CLIENTE hay que confirmarlo con Leonel.

const CONFIG = {
  negocio: {
    nombre: "Desingbanfield",
    rubro: "Muebles a medida",
    localidad: "Banfield",
    responsable: "Leonel",
    eslogan: "Convertimos tus ideas en espacios excepcionales",
  },

  contacto: {
    whatsapp: "5491173684075", // 549 + 11 + número
    mensajeWhatsapp: "¡Hola Leonel! Vi la web de Desingbanfield y quería consultar por un mueble a medida.",
    telefono: "+54 9 11 7368-4075",
    email: "belozoleonel@gmail.com",
    instagram: "https://instagram.com/desingbanfield",
    instagramUser: "@desingbanfield",
    direccion: "Banfield, Buenos Aires · Zona Sur", // PENDIENTE CLIENTE: ¿muestra la dirección exacta del taller?
    zona: "Banfield y toda la Zona Sur de Buenos Aires", // PENDIENTE CLIENTE: confirmar localidades de trabajo
    mapsEmbed: "https://www.google.com/maps?q=Banfield,+Buenos+Aires&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Banfield,+Buenos+Aires",
  },

  // 0 = domingo ... 6 = sábado. PENDIENTE CLIENTE: horarios de ejemplo, confirmar con Leonel.
  horarios: {
    0: [],
    1: [["09:00", "18:00"]],
    2: [["09:00", "18:00"]],
    3: [["09:00", "18:00"]],
    4: [["09:00", "18:00"]],
    5: [["09:00", "18:00"]],
    6: [["09:00", "13:00"]],
  },

  servicios: [
    { icono: "placard", titulo: "Placares y vestidores", texto: "Interiores pensados para tu ropa: cajoneras, estantes, barrales y puertas corredizas con espejo o lisas." },
    { icono: "rack", titulo: "Racks y centros de living", texto: "Muebles para tele y living con luz cálida integrada, en las terminaciones que más te gusten." },
    { icono: "comercio", titulo: "Comercios y locales", texto: "Góndolas, vinotecas, exhibidores y amoblamiento de cafeterías, kioscos y supermercados." },
    { icono: "cocina", titulo: "Cocinas y escritorios", texto: "Amoblamientos a medida que optimizan cada centímetro sin perder estética." },
    { icono: "cama", titulo: "Camas laqueadas", texto: "Camas infantiles y de diseño en MDF laqueado, con colores y detalles a elección." },
    { icono: "pergola", titulo: "Pérgolas de madera", texto: "Estructuras para jardín y patio con herrajes negros, hechas a medida de tu espacio." },
  ],

  filtros: ["Todos", "Placares", "Comercios", "Exteriores"],

  trabajos: [
    { foto: "img/pergola.webp", w: 1100, h: 1100, cat: "Exteriores", titulo: "Pérgola de madera a medida", detalle: "Vigas de pino con herrajes negros", alt: "Pérgola de madera con herrajes negros sobre un patio con sillones" },
    { foto: "img/vinoteca.webp", w: 1050, h: 1400, cat: "Comercios", titulo: "Vinoteca para supermercado", detalle: "Pared completa con luz cálida", alt: "Pared de vinoteca con estantes de madera iluminados y botellas" },
    { foto: "img/placard-espejo.webp", w: 1050, h: 1400, cat: "Placares", titulo: "Placar con puerta espejada", detalle: "Melamina blanca, estantes y cajones", alt: "Placar blanco con puerta corrediza espejada y estantes interiores" },
    { foto: "img/gondolas-led.webp", w: 1050, h: 1400, cat: "Comercios", titulo: "Góndolas con LED", detalle: "Para kioscos y supermercados", alt: "Góndolas de pared a pared con tiras de luz LED en cada estante" },
    { foto: "img/placard-cajones.webp", w: 787, h: 1400, cat: "Placares", titulo: "Interior con cajones", detalle: "Cajones con guías y estantes fijos", alt: "Interior de placar con cajones abiertos y estantes blancos" },
    { foto: "img/exhibidores-local.webp", w: 1100, h: 824, cat: "Comercios", titulo: "Exhibidores para local", detalle: "Blanco y negro, terminación lustrosa", alt: "Local con exhibidores de estantes blancos y marcos negros y mostrador" },
    { foto: "img/cafeteria.webp", w: 1050, h: 1400, cat: "Comercios", titulo: "Amoblamiento de cafetería", detalle: "Estantes de melamina con estructura negra", alt: "Estantería de cafetería con estructura negra y estantes de madera clara" },
  ],

  materiales: [
    "Egger 18 mm", "Faplac", "MDF laqueado", "Melamina", "Perfilería de aluminio",
    "Espejos", "LED luz cálida", "Cajones con guías", "Herrajes negros",
  ],

  pasos: [
    { titulo: "Contanos qué necesitás", texto: "Escribinos por WhatsApp con una foto del espacio y las medidas aproximadas. Si todavía no las tenés, lo vemos juntos." },
    { titulo: "Diseño y presupuesto", texto: "Te armamos la propuesta a medida, con materiales y terminaciones a elección. El presupuesto no tiene cargo." },
    { titulo: "Fabricación e instalación", texto: "Fabricamos tu mueble y lo dejamos instalado, con terminaciones impecables." },
  ],

  tiposMueble: ["Placar", "Vestidor", "Rack / centro de living", "Cocina", "Escritorio", "Cama", "Góndolas / local comercial", "Vinoteca", "Pérgola", "Otro"],
  terminaciones: ["Blanco", "Madera (Egger / Faplac)", "Negro", "Laqueado", "Con espejo", "Con luz LED", "No sé, quiero asesoramiento"],

  seo: {
    // PENDIENTE CLIENTE: dominio final para og:url y og:image (WhatsApp necesita URL absoluta)
    dominio: "https://vigolomarketing-tech.github.io/Desingbanfield",
  },
};

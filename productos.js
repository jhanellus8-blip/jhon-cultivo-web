const CONFIG = {
  nombreTienda: "Jhon Cultivo",
  subtitulo: "Equipamiento técnico, sustratos, fertilizantes e iluminación LED para cultivo indoor",
  // IMPORTANTE: Poné tu número de WhatsApp con 549 + código de área, sin signos ni espacios
  whatsappNumero: "5491100000000",
  notaPie: "Asesoramiento técnico en horticultura indoor · Envíos y punto de retiro a coordinar",
  infoCompra: [
    {
      titulo: "Medios de Pago",
      detalle: "Efectivo, transferencia bancaria y Mercado Pago. Consultá promociones por combo completo."
    },
    {
      titulo: "Retiros y Envíos",
      detalle: "Punto de retiro a coordinar (CABA / GBA) y envíos por mensajería o encomienda a todo el país."
    },
    {
      titulo: "Asesoramiento Incluido",
      detalle: "Te ayudamos a dimensionar luz, extracción y nutrición según las medidas reales de tu espacio."
    }
  ]
};

const COMBOS = [
  {
    nivel: "Nivel 1 · Inicial",
    nombre: "Combo Chill",
    precio: "$95.000",
    destacado: false,
    descripcion: "Ideal para arrancar un primer espacio chico con todo lo básico resuelto.",
    incluye: [
      "Iluminación LED inicial (bajo consumo)",
      "2 bolsas de sustrato liviano aireado (25L c/u)",
      "4 macetas geotextiles / sopladas de 10L",
      "Kit base de fertilizantes (crecimiento + floración)",
      "Timer mecánico + asesoramiento de armado"
    ],
    mensajeWa: "Hola Jhon Cultivo! Me interesa el Combo Chill (Inicial). ¿Me pasás disponibilidad?"
  },
  {
    nivel: "Nivel 2 · Más elegido",
    nombre: "Combo Medio",
    precio: "$185.000",
    destacado: true,
    descripcion: "El equilibrio justo entre potencia lumínica, control ambiental y rendimiento.",
    incluye: [
      "Panel LED de mayor cobertura y eficiencia",
      "4 bolsas de sustrato profesional (25L c/u)",
      "6 macetas de 12L/15L con platos",
      "Pack completo de nutrición + bioestimulantes",
      "Termohigrómetro digital + timer + asesoramiento"
    ],
    mensajeWa: "Hola Jhon Cultivo! Quiero consultar por el Combo Medio. ¿Qué stock tenés?"
  },
  {
    nivel: "Nivel 3 · Alto rendimiento",
    nombre: "Combo Premium",
    precio: "$340.000",
    destacado: false,
    descripcion: "Equipamiento completo de alta eficiencia para máxima producción y bajo calor.",
    incluye: [
      "Panel LED Alta Eficiencia (chips Samsung / Osram)",
      "Carpa indoor reforzada mylar 600D",
      "Sistema de extracción + ventilación interna",
      "Sustratos premium + línea completa de nutrición",
      "Medidor de pH + termohigrómetro + soporte técnico"
    ],
    mensajeWa: "Hola Jhon Cultivo! Me interesa armar el Combo Premium. ¿Lo podemos cotizar según mi espacio?"
  }
];

const CATALOGO = [
  {
    categoria: "Sustratos",
    nombre: "Sustrato Profesional Liviano 25L",
    detalle: "Turba, perlita, fibra de coco y humus. Máxima aireación radicular.",
    precio: "$14.500"
  },
  {
    categoria: "Sustratos",
    nombre: "Sustrato Completo Enriquecido 50L",
    detalle: "Mezcla lista para usar con retención equilibrada de humedad.",
    precio: "$26.000"
  },
  {
    categoria: "Fertilizantes",
    nombre: "Kit Base Crecimiento + Floración",
    detalle: "Nutrición mineral/orgánica balanceada para todo el ciclo.",
    precio: "$24.000"
  },
  {
    categoria: "Fertilizantes",
    nombre: "Enraizante + Bioestimulante",
    detalle: "Acelera el desarrollo radicular y mejora la estructura de la planta.",
    precio: "$18.500"
  },
  {
    categoria: "Iluminación LED",
    nombre: "Panel LED 150W Alta Eficiencia",
    detalle: "Cobertura ideal para 60x60 / 80x80. Bajo calor y dimerizable.",
    precio: "$145.000"
  },
  {
    categoria: "Iluminación LED",
    nombre: "Kit LED COB 200W Blanco Cálido",
    detalle: "Gran penetración lumínica con disipación activa reforzada.",
    precio: "$115.000"
  },
  {
    categoria: "Carpas y Ventilación",
    nombre: "Carpa Indoor 80x80x160 Mylar 600D",
    detalle: "Estructura metálica resistente, mangas dobles y cierre hermético.",
    precio: "$130.000"
  },
  {
    categoria: "Carpas y Ventilación",
    nombre: "Extractor Lineal 4 Pulgadas + Ducto",
    detalle: "Renovación constante de aire para controlar temperatura y humedad.",
    precio: "$32.000"
  }
];

const GUIA_ESPACIOS = [
  {
    id: "60x60",
    medida: "60 x 60 cm",
    superficie: "0,36 m²",
    ledAlta: "100W – 150W reales",
    ledCob: "150W – 200W reales",
    extraccion: "Extractor 4\" (100–150 m³/h)",
    macetas: "4 macetas de 7L a 10L",
    calorAlta: "+2°C a +3°C sobre ambiente",
    calorCob: "+4°C a +6°C sobre ambiente"
  },
  {
    id: "80x80",
    medida: "80 x 80 cm",
    superficie: "0,64 m²",
    ledAlta: "150W – 240W reales",
    ledCob: "200W – 300W reales",
    extraccion: "Extractor 4\" o 6\" (180–250 m³/h)",
    macetas: "4 a 6 macetas de 10L a 12L",
    calorAlta: "+2°C a +4°C sobre ambiente",
    calorCob: "+4°C a +7°C sobre ambiente"
  },
  {
    id: "100x100",
    medida: "100 x 100 cm",
    superficie: "1,00 m²",
    ledAlta: "240W – 320W reales",
    ledCob: "300W – 400W reales",
    extraccion: "Extractor 6\" (250–350 m³/h)",
    macetas: "6 a 9 macetas de 10L a 15L",
    calorAlta: "+2°C a +4°C sobre ambiente",
    calorCob: "+5°C a +7°C sobre ambiente"
  },
  {
    id: "120x120",
    medida: "120 x 120 cm",
    superficie: "1,44 m²",
    ledAlta: "320W – 480W reales",
    ledCob: "400W – 600W reales",
    extraccion: "Turbina 6\" (350–450 m³/h)",
    macetas: "9 a 12 macetas de 10L a 15L",
    calorAlta: "+3°C a +4°C sobre ambiente",
    calorCob: "+5°C a +7°C sobre ambiente"
  }
];

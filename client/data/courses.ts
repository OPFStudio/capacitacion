export type Course = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  level: "Básico" | "Intermedio" | "Avanzado";
  image: string;
  featured: boolean;
  status: "Próximamente";
};

const asset = (id: string) =>
  `https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F${id}?format=webp&width=1200`;

export const courses: Course[] = [
  {
    id: "markets",
    slug: "introduccion-mercados-electricos",
    title: "Introducción a los Mercados Eléctricos",
    description: "Comprende los fundamentos, participantes y mecanismos que dan forma a los mercados de electricidad.",
    category: "Mercados Eléctricos",
    level: "Básico",
    image: asset("fb2082ddd33a4098a17d65b1e22b2d78"),
    featured: true,
    status: "Próximamente",
  },
  {
    id: "renewables",
    slug: "integracion-energias-renovables",
    title: "Integración de Energías Renovables en el Sistema Eléctrico",
    description: "Explora los retos técnicos de integrar generación renovable en sistemas eléctricos.",
    category: "Energías Renovables",
    level: "Intermedio",
    image: asset("7e700cac1288449f9a81f4f31b7af57f"),
    featured: true,
    status: "Próximamente",
  },
  {
    id: "optimization",
    slug: "optimizacion-sistemas-potencia-ampl-python",
    title: "Optimización de Sistemas de Potencia con AMPL y Python",
    description: "Una introducción a la formulación y análisis de problemas de optimización energética.",
    category: "Optimización",
    level: "Avanzado",
    image: asset("34f126cc1aeb4d5ebe78c4380fdbbd09"),
    featured: true,
    status: "Próximamente",
  },
  {
    id: "storage",
    slug: "sistemas-almacenamiento-energia",
    title: "Sistemas de Almacenamiento de Energía",
    description: "Conoce tecnologías, aplicaciones y criterios para analizar sistemas de almacenamiento.",
    category: "Almacenamiento",
    level: "Intermedio",
    image: asset("3e3c7493e3834ead90a2a7d9dae411b8"),
    featured: true,
    status: "Próximamente",
  },
  {
    id: "planning",
    slug: "planeacion-operacion-sistemas-electricos",
    title: "Planeación y Operación de Sistemas Eléctricos",
    description: "Principios para comprender la planeación y operación de sistemas de potencia.",
    category: "Sistemas de Potencia",
    level: "Intermedio",
    image: asset("fb2082ddd33a4098a17d65b1e22b2d78"),
    featured: false,
    status: "Próximamente",
  },
  {
    id: "data",
    slug: "analisis-datos-sector-energetico",
    title: "Análisis de Datos para el Sector Energético",
    description: "Herramientas y enfoques para explorar datos aplicados a sistemas de energía.",
    category: "Datos y Software",
    level: "Básico",
    image: asset("7fc4761cda1f455faa2fc4852941c4a6"),
    featured: false,
    status: "Próximamente",
  },
  {
    id: "generation",
    slug: "evaluacion-proyectos-generacion",
    title: "Evaluación de Proyectos de Generación",
    description: "Conceptos para analizar proyectos de generación desde una perspectiva energética.",
    category: "Mercados Eléctricos",
    level: "Intermedio",
    image: asset("fb2082ddd33a4098a17d65b1e22b2d78"),
    featured: false,
    status: "Próximamente",
  },
  {
    id: "regulation",
    slug: "regulacion-politicas-energeticas",
    title: "Regulación y Políticas Energéticas",
    description: "Una mirada a los marcos regulatorios y políticas que acompañan la transición energética.",
    category: "Regulación",
    level: "Básico",
    image: asset("7fc4761cda1f455faa2fc4852941c4a6"),
    featured: false,
    status: "Próximamente",
  },
];

export const courseCategories = [
  "Todos",
  "Mercados Eléctricos",
  "Energías Renovables",
  "Sistemas de Potencia",
  "Almacenamiento",
  "Optimización",
  "Regulación",
  "Datos y Software",
];

export type LearningPath = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  courseSlugs: string[];
  level: string;
  audience: string;
  outcomes: string[];
  prerequisites: string[];
};

const asset = (id: string) => `https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F${id}?format=webp&width=1200`;

export const learningPaths: LearningPath[] = [
  {
    id: "electricity-markets",
    slug: "mercados-electricos",
    title: "Mercados Eléctricos",
    description: "Comprende los fundamentos económicos y operativos que conectan a los participantes del sector eléctrico.",
    image: asset("fb2082ddd33a4098a17d65b1e22b2d78"),
    courseSlugs: ["introduccion-mercados-electricos", "evaluacion-proyectos-generacion", "regulacion-politicas-energeticas"],
    level: "Nivel básico a intermedio",
    audience: "Profesionales, estudiantes y personas que buscan comprender el funcionamiento de los mercados eléctricos.",
    outcomes: ["Identificar participantes y conceptos fundamentales del mercado eléctrico.", "Relacionar la operación del sistema con los mecanismos de mercado.", "Reconocer los marcos regulatorios y de política energética."],
    prerequisites: ["No se requieren conocimientos previos especializados."],
  },
  {
    id: "renewables",
    slug: "integracion-energias-renovables",
    title: "Integración de Energías Renovables",
    description: "Explora conceptos para analizar la integración de generación renovable en sistemas eléctricos.",
    image: asset("7e700cac1288449f9a81f4f31b7af57f"),
    courseSlugs: ["integracion-energias-renovables", "sistemas-almacenamiento-energia", "evaluacion-proyectos-generacion"],
    level: "Nivel intermedio",
    audience: "Ingenieros, analistas y profesionales vinculados con proyectos de energías renovables.",
    outcomes: ["Comprender retos técnicos de integración renovable.", "Explorar el papel del almacenamiento en sistemas con alta penetración renovable.", "Analizar elementos relevantes de proyectos de generación."],
    prerequisites: ["Familiaridad general con sistemas eléctricos es recomendable."],
  },
  {
    id: "optimization-planning",
    slug: "optimizacion-planeacion",
    title: "Optimización y Planeación",
    description: "Conecta la formulación de problemas de optimización con los retos de planeación y operación eléctrica.",
    image: asset("34f126cc1aeb4d5ebe78c4380fdbbd09"),
    courseSlugs: ["optimizacion-sistemas-potencia-ampl-python", "planeacion-operacion-sistemas-electricos", "analisis-datos-sector-energetico"],
    level: "Nivel intermedio a avanzado",
    audience: "Profesionales y estudiantes con interés en modelación, análisis y planeación de sistemas eléctricos.",
    outcomes: ["Identificar problemas de optimización en sistemas de potencia.", "Relacionar modelos y datos con decisiones de planeación.", "Reconocer herramientas de análisis computacional para el sector."],
    prerequisites: ["Se recomienda experiencia básica con álgebra y conceptos de sistemas eléctricos."],
  },
  {
    id: "energy-storage",
    slug: "sistemas-almacenamiento",
    title: "Sistemas de Almacenamiento",
    description: "Conoce tecnologías y aplicaciones del almacenamiento en la transformación de los sistemas energéticos.",
    image: asset("3e3c7493e3834ead90a2a7d9dae411b8"),
    courseSlugs: ["sistemas-almacenamiento-energia", "integracion-energias-renovables", "evaluacion-proyectos-generacion"],
    level: "Nivel intermedio",
    audience: "Profesionales del sector eléctrico, desarrolladores y personas interesadas en tecnologías de almacenamiento.",
    outcomes: ["Reconocer tecnologías y aplicaciones de almacenamiento.", "Relacionar flexibilidad y almacenamiento con la integración renovable.", "Identificar criterios de evaluación para proyectos energéticos."],
    prerequisites: ["No se requieren conocimientos previos especializados."],
  },
];

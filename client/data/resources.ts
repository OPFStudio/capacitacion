export type Resource = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  format: string;
  image: string;
  status: "Próximamente";
  overview: string;
  requirements: string;
  courseSlugs: string[];
};

const asset = (id: string) => `https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F${id}?format=webp&width=1000`;
export const resourceCategories = ["Todas", "Notas técnicas y guías", "Plantillas y modelos", "Datasets de ejemplo", "Herramientas y software", "Casos de estudio", "Lecturas recomendadas"];

export const resources: Resource[] = [
  {
    id: "market-guide", slug: "guia-mercado-electrico-mexico", title: "Guía del Mercado Eléctrico de México",
    description: "Conceptos y participantes para comprender la estructura del mercado eléctrico mexicano.", category: "Notas técnicas y guías", format: "Guía", image: asset("fb2082ddd33a4098a17d65b1e22b2d78"), status: "Próximamente",
    overview: "Una guía introductoria sobre los conceptos, participantes y mecanismos relevantes para estudiar los mercados eléctricos en México.", requirements: "No requiere software especializado. El contenido está en preparación y aún no existe un archivo descargable.", courseSlugs: ["introduccion-mercados-electricos", "regulacion-politicas-energeticas"],
  },
  {
    id: "generation-model", slug: "modelo-financiero-proyectos-generacion", title: "Modelo Financiero para Proyectos de Generación",
    description: "Plantilla demostrativa para estructurar preguntas de evaluación de proyectos energéticos.", category: "Plantillas y modelos", format: "Plantilla", image: asset("7e700cac1288449f9a81f4f31b7af57f"), status: "Próximamente",
    overview: "Un recurso didáctico en preparación para presentar elementos de análisis financiero de proyectos de generación.", requirements: "El formato de archivo y las instrucciones de uso se definirán antes de publicar el recurso. No hay descarga disponible todavía.", courseSlugs: ["evaluacion-proyectos-generacion"],
  },
  {
    id: "demand-data", slug: "datos-demanda-generacion", title: "Datos de Demanda y Generación",
    description: "Dataset de ejemplo para explorar patrones de demanda y generación en sistemas eléctricos.", category: "Datasets de ejemplo", format: "Dataset", image: asset("7fc4761cda1f455faa2fc4852941c4a6"), status: "Próximamente",
    overview: "Un conjunto de datos didáctico en preparación para ejercicios de exploración y visualización energética.", requirements: "La fuente, licencia y estructura del conjunto de datos se publicarán junto con el recurso. Aún no hay archivos descargables.", courseSlugs: ["analisis-datos-sector-energetico", "planeacion-operacion-sistemas-electricos"],
  },
  {
    id: "storage-evaluation", slug: "evaluacion-almacenamiento-alta-penetracion-renovable", title: "Evaluación de Almacenamiento en un Sistema con Alta Penetración Renovable", description: "Caso de estudio para explorar el valor operativo del almacenamiento en un sistema eléctrico.", category: "Casos de estudio", format: "Caso de estudio", image: asset("3e3c7493e3834ead90a2a7d9dae411b8"), status: "Próximamente",
    overview: "Un caso de estudio en preparación que abordará preguntas técnicas y económicas sobre almacenamiento e integración renovable.", requirements: "Los datos, supuestos y materiales del caso se definirán en la publicación. El recurso aún no está disponible para descarga.", courseSlugs: ["sistemas-almacenamiento-energia", "integracion-energias-renovables"],
  },
];

export const recommendedTools = [
  { name: "AMPL", description: "Modelado matemático y optimización" },
  { name: "Python", description: "Análisis de datos y simulación" },
  { name: "Julia", description: "Computación científica" },
  { name: "PandaPower", description: "Análisis de sistemas eléctricos" },
  { name: "PyPSA", description: "Modelación de sistemas energéticos" },
  { name: "Jupyter Notebooks", description: "Entornos interactivos de análisis" },
];

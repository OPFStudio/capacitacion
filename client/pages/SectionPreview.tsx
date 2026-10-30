import { ArrowLeft, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const sections: Record<string, { kicker: string; title: string; description: string }> = {
  "/rutas-de-aprendizaje": { kicker: "RUTAS DE APRENDIZAJE", title: "Aprende de forma estructurada en el sector energético", description: "Estamos preparando rutas de aprendizaje que conectarán cursos y conocimientos para acompañar tus objetivos profesionales." },
  "/para-empresas": { kicker: "FORMACIÓN PARA EMPRESAS", title: "Desarrollamos talento para los desafíos del sector energético", description: "Diseñamos programas de capacitación y experiencias de aprendizaje para fortalecer las capacidades técnicas de los equipos." },
  "/recursos": { kicker: "RECURSOS", title: "Conocimiento abierto para el futuro energético", description: "Estamos preparando materiales, herramientas y contenido especializado para acompañar tu aprendizaje." },
  "/nosotros": { kicker: "NOSOTROS", title: "Impulsamos el conocimiento que transforma el sector energético", description: "En OPF Studio creemos en la educación técnica como una forma de contribuir a un sistema eléctrico más eficiente, confiable y sostenible." },
  "/iniciar-sesion": { kicker: "ACCESO A LA PLATAFORMA", title: "Tu espacio de aprendizaje estará disponible próximamente", description: "El acceso a la plataforma se habilitará cuando estén listas las funciones de aprendizaje en línea." },
  "/registro": { kicker: "ÚNETE A OPF STUDIO", title: "El registro de usuarios estará disponible próximamente", description: "Estamos preparando una experiencia de aprendizaje especializada para profesionales del sector energético." },
  "/contacto": { kicker: "CONTACTO", title: "Conversemos sobre formación energética", description: "Estamos preparando nuestros canales de atención. Mientras tanto, puedes conocer los cursos disponibles en la plataforma." },
  "/privacidad": { kicker: "INFORMACIÓN LEGAL", title: "Aviso de privacidad", description: "El contenido de este aviso se publicará antes de habilitar el registro y la recopilación de datos personales." },
  "/terminos": { kicker: "INFORMACIÓN LEGAL", title: "Términos y condiciones", description: "Los términos aplicables a la plataforma se publicarán antes de habilitar servicios de aprendizaje." },
};

export default function SectionPreview() {
  const { pathname } = useLocation();
  const route = pathname.split("/").slice(0, 2).join("/") || "/";
  const content = sections[route] ?? { kicker: "OPF STUDIO", title: "Estamos preparando este contenido", description: "Esta sección formará parte de nuestra plataforma de formación para el sector energético." };
  const isDetail = pathname.split("/").filter(Boolean).length > 1;
  return <section className="preview-page"><div className="preview-glow" /><div className="preview-content"><span className="section-kicker">{isDetail ? "DETALLE DEL PROGRAMA" : content.kicker}</span><div className="preview-icon"><Sparkles size={25} /></div><h1>{isDetail ? "Contenido del programa próximamente" : content.title}</h1><p>{isDetail ? "Estamos preparando la información detallada de este programa. Explora el catálogo para conocer las áreas de formación disponibles." : content.description}</p><div className="preview-actions"><Link className="button button-primary" to="/cursos">Explorar cursos <ArrowRight size={17} /></Link><Link className="text-link" to="/"><ArrowLeft size={16} /> Volver al inicio</Link></div><div className="preview-note"><BookOpen size={17} /> Contenido especializado para el futuro energético</div></div></section>;
}

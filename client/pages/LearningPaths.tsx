import { useEffect } from "react";
import { ArrowRight, BookOpen, GraduationCap, Layers3, Route } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { learningPaths } from "@/data/learningPaths";
import { courses } from "@/data/courses";

const pathSteps = ["Elige una ruta alineada con tus objetivos", "Avanza por los cursos en secuencia", "Conecta los conceptos con tu práctica", "Completa los contenidos definidos de la ruta"];

export function LearningPathsCatalog() {
  return <>
    <section className="paths-hero" style={{ backgroundImage: "linear-gradient(90deg,rgba(4,26,52,.94),rgba(4,26,52,.53) 56%,rgba(4,26,52,.05)),url(https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F7e700cac1288449f9a81f4f31b7af57f?format=webp&width=1600)" }}><div className="page-width paths-hero-inner"><span className="hero-kicker"><span className="kicker-line" /> RUTAS DE APRENDIZAJE</span><h1>Aprende de forma estructurada en el <em>sector energético</em></h1><p>Elige una ruta según tus objetivos profesionales y avanza con cursos estructurados y prácticos.</p><div className="path-features"><span><GraduationCap /> Diseñadas para el sector</span><span><Layers3 /> Cursos conectados</span><span><Route /> Avanza a tu ritmo</span></div></div></section>
    <section className="page-width paths-catalog"><div className="section-heading"><div><span className="section-kicker">APRENDIZAJE CON DIRECCIÓN</span><h2>Rutas de aprendizaje</h2><p>Explora áreas de conocimiento y elige por dónde quieres comenzar.</p></div></div><div className="paths-grid">{learningPaths.map((path) => <Link className="path-card" to={`/rutas-de-aprendizaje/${path.slug}`} key={path.id}><div className="path-card-image"><img src={path.image} alt="" loading="lazy" /></div><div className="path-card-body"><span className="eyebrow">{path.level}</span><h3>{path.title}</h3><p>{path.description}</p><div className="path-card-meta"><span><BookOpen size={15} /> Cursos en secuencia</span><span>{path.courseSlugs.length} temas</span></div><span className="card-link">Explorar ruta <ArrowRight size={16} /></span></div></Link>)}</div></section>
    <section className="path-how"><div className="page-width"><span className="section-kicker light-kicker">UNA EXPERIENCIA PASO A PASO</span><h2>Cómo funcionan las rutas</h2><div className="path-steps">{pathSteps.map((step, index) => <article key={step}><span className="step-number">0{index + 1}</span><div className="step-connector" /><h3>{["Elige tu ruta", "Avanza por módulos", "Aplica lo aprendido", "Completa tu recorrido"][index]}</h3><p>{step}</p></article>)}</div><p className="path-footnote">La disponibilidad de constancias y requisitos de finalización se confirmará con cada programa.</p></div></section>
  </>;
}

export function LearningPathDetail() {
  const { slug = "" } = useParams();
  const path = learningPaths.find((item) => item.slug === slug);
  useEffect(() => {
    document.title = path ? `${path.title} | Rutas de aprendizaje | OPF Studio` : "Ruta no disponible | OPF Studio";
  }, [path]);
  if (!path) return <section className="preview-page"><div className="preview-content"><span className="section-kicker">RUTA DE APRENDIZAJE</span><h1>Esta ruta aún no está disponible</h1><p>Explora las rutas publicadas para conocer las áreas formativas.</p><Link className="button button-primary" to="/rutas-de-aprendizaje">Ver rutas <ArrowRight size={17} /></Link></div></section>;
  const pathCourses = path.courseSlugs.map((courseSlug) => courses.find((course) => course.slug === courseSlug)).filter((course) => course !== undefined);
  return <>
    <section className="path-detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(4,26,52,.95),rgba(4,26,52,.61)),url(${path.image})` }}><div className="page-width"><Link className="back-link" to="/rutas-de-aprendizaje">← Todas las rutas</Link><span className="hero-kicker"><span className="kicker-line" /> RUTA DE APRENDIZAJE</span><h1>{path.title}</h1><p>{path.description}</p><span className="path-level"><GraduationCap size={16} /> {path.level}</span></div></section>
    <section className="page-width path-detail-layout"><div className="path-detail-main"><span className="section-kicker">TU RECORRIDO</span><h2>Cursos de esta ruta</h2><div className="path-course-list">{pathCourses.map((course, index) => <article className="path-course-row" key={course.slug}><span className="path-course-index">{String(index + 1).padStart(2, "0")}</span><img src={course.image} alt="" /><div><span className="eyebrow">{course.category} · {course.level}</span><h3>{course.title}</h3><p>{course.description}</p></div><Link to={`/cursos/${course.slug}`} aria-label={`Ver ${course.title}`}><ArrowRight size={18} /></Link></article>)}</div><div className="path-outcomes"><h2>Al terminar, podrás</h2><ul>{path.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></div></div><aside className="path-detail-aside"><div className="path-aside-card"><span className="section-kicker">INFORMACIÓN DE LA RUTA</span><h3>¿Para quién es?</h3><p>{path.audience}</p><h3>Conocimientos previos</h3><ul>{path.prerequisites.map((prerequisite) => <li key={prerequisite}>{prerequisite}</li>)}</ul><div className="path-aside-note"><BookOpen size={17} /> La duración total se definirá con la publicación de cada curso.</div><Link className="button button-primary" to="/contacto">Solicitar información <ArrowRight size={16} /></Link></div></aside></section>
  </>;
}

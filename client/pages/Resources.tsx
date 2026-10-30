import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Database, ExternalLink, FileText, FolderOpen, Search, Wrench } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { resourceCategories, resources, recommendedTools } from "@/data/resources";
import { courses } from "@/data/courses";

const categoryIcons = [FileText, FileText, Database, Wrench, FolderOpen, BookOpen];

export function ResourcesCatalog() {
  const [category, setCategory] = useState("Todas");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("es");
    return resources.filter((resource) => (category === "Todas" || resource.category === category) && (!term || `${resource.title} ${resource.description} ${resource.category}`.toLocaleLowerCase("es").includes(term)));
  }, [category, query]);
  return <>
    <section className="resources-hero" style={{ backgroundImage: "linear-gradient(90deg,rgba(4,25,50,.96),rgba(4,25,50,.76) 44%,rgba(4,25,50,.1)),url(https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F7fc4761cda1f455faa2fc4852941c4a6?format=webp&width=1600)" }}><div className="page-width resources-hero-inner"><span className="hero-kicker"><span className="kicker-line" /> RECURSOS PARA APRENDER</span><h1>Conocimiento abierto para el <em>futuro energético</em></h1><p>Accede a materiales, herramientas y contenido especializado para seguir aprendiendo sobre el sector energético.</p><label className="resources-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar recursos" placeholder="Buscar recursos..." /></label></div></section>
    <section className="resource-category-bar"><div className="page-width resource-category-list">{resourceCategories.slice(1).map((item, index) => { const Icon = categoryIcons[index]; return <button key={item} className={category === item ? "resource-category active" : "resource-category"} onClick={() => setCategory(category === item ? "Todas" : item)} aria-pressed={category === item}><Icon size={19} /><span>{item}</span></button>; })}</div></section>
    <section className="page-width resources-catalog"><div className="section-heading"><div><span className="section-kicker">BIBLIOTECA OPF STUDIO</span><h2>Recursos destacados</h2><p>Materiales de referencia para profundizar en temas clave del sector energético.</p></div></div><div className="resource-filter-row"><span>{filtered.length} {filtered.length === 1 ? "recurso" : "recursos"}</span><div className="resource-pills">{resourceCategories.map((item) => <button key={item} className={category === item ? "category-pill selected" : "category-pill"} onClick={() => setCategory(item)}>{item}</button>)}</div></div>{filtered.length ? <div className="resource-grid">{filtered.map((resource) => <Link className="resource-card" to={`/recursos/${resource.slug}`} key={resource.id}><div className="resource-image"><img src={resource.image} alt="" loading="lazy" /><span>{resource.status}</span></div><div className="resource-copy"><span className="eyebrow">{resource.category} · {resource.format}</span><h3>{resource.title}</h3><p>{resource.description}</p><span className="card-link">Conocer recurso <ArrowRight size={15} /></span></div></Link>)}</div> : <div className="empty-state"><Search /><h3>No encontramos recursos</h3><p>Cambia tu búsqueda o elige otra categoría.</p></div>}</section>
    <section className="tools-section"><div className="page-width tools-layout"><div><span className="section-kicker">HERRAMIENTAS DE REFERENCIA</span><h2>Software y entornos de aprendizaje</h2><p>Opciones utilizadas en análisis, modelación y simulación del sector energético. La disponibilidad de licencias depende de cada herramienta.</p></div><div className="tool-list">{recommendedTools.map((tool) => <article key={tool.name}><span className="tool-mark">{tool.name.slice(0,1)}</span><div><h3>{tool.name}</h3><p>{tool.description}</p></div><ExternalLink size={15} /></article>)}</div></div></section>
    <section className="page-width resources-related"><span className="section-kicker">SIGUE APRENDIENDO</span><h2>Cursos relacionados</h2><div className="resource-course-links">{courses.slice(0, 3).map((course) => <Link to={`/cursos/${course.slug}`} key={course.slug}>{course.title}<ArrowRight size={15} /></Link>)}</div></section>
  </>;
}

export function ResourceDetail() {
  const { slug = "" } = useParams();
  const resource = resources.find((item) => item.slug === slug);
  useEffect(() => {
    document.title = resource ? `${resource.title} | Recursos | OPF Studio` : "Recurso no disponible | OPF Studio";
  }, [resource]);
  if (!resource) return <section className="preview-page"><div className="preview-content"><span className="section-kicker">RECURSOS OPF STUDIO</span><h1>Este recurso no está disponible</h1><p>Vuelve al catálogo para conocer los materiales en preparación.</p><Link className="button button-primary" to="/recursos">Ver recursos <ArrowRight size={17} /></Link></div></section>;
  const relatedCourses = resource.courseSlugs.map((courseSlug) => courses.find((course) => course.slug === courseSlug)).filter((course) => course !== undefined);
  return <>
    <section className="resource-detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(4,25,50,.95),rgba(4,25,50,.69)),url(${resource.image})` }}><div className="page-width"><Link className="back-link" to="/recursos">← Todos los recursos</Link><span className="hero-kicker"><span className="kicker-line" /> {resource.category.toLocaleUpperCase("es-MX")}</span><h1>{resource.title}</h1><p>{resource.description}</p><span className="resource-format">{resource.format} · {resource.status}</span></div></section>
    <section className="page-width resource-detail-layout"><div><span className="section-kicker">DESCRIPCIÓN</span><h2>Acerca de este recurso</h2><p className="detail-lead">{resource.overview}</p><div className="resource-ready-note"><BookOpen size={20} /><div><strong>Material en preparación</strong><p>{resource.requirements}</p></div></div><h2 className="resource-associated-heading">Cursos asociados</h2><div className="associated-courses">{relatedCourses.map((course) => <Link to={`/cursos/${course.slug}`} key={course.slug}>{course.title}<ArrowRight size={16} /></Link>)}</div></div><aside className="resource-download-card"><span className="status-label"><span /> Próximamente</span><h3>Este material todavía no está publicado</h3><p>No hay archivo descargable disponible. La publicación incluirá los requisitos y condiciones de uso correspondientes.</p><Link className="button button-primary" to="/recursos">Explorar otros recursos <ArrowRight size={16} /></Link></aside></section>
  </>;
}

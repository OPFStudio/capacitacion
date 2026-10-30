import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, Clock3, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { courseCategories, courses } from "@/data/courses";

export default function Courses() {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Recomendados");
  const visibleCourses = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("es");
    const filtered = courses.filter((course) => (category === "Todos" || course.category === category) && (!term || `${course.title} ${course.description} ${course.category}`.toLocaleLowerCase("es").includes(term)));
    return sort === "Nombre A–Z" ? [...filtered].sort((a, b) => a.title.localeCompare(b.title, "es")) : filtered;
  }, [category, query, sort]);

  return <>
    <section className="catalog-hero"><div className="catalog-hero-image" /><div className="page-width catalog-hero-inner"><span className="hero-kicker"><span className="kicker-line" /> CATÁLOGO DE FORMACIÓN</span><h1>Conocimiento práctico para transformar el <em>sector energético</em></h1><p>Explora formación especializada en mercados eléctricos, sistemas de potencia y transición energética.</p><div className="catalog-search"><Search size={19} /><input aria-label="Buscar cursos" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="¿Qué te gustaría aprender?" /><span className="search-shortcut">⌘ K</span></div></div></section>
    <section className="catalog-section page-width">
      <div className="catalog-top"><div><span className="section-kicker">FORMACIÓN ESPECIALIZADA</span><h2>Explora nuestros cursos</h2><p>Temas actuales para desarrollar capacidades en el sector energético.</p></div><label className="sort-control"><SlidersHorizontal size={16} /><span>Ordenar</span><select aria-label="Ordenar cursos" value={sort} onChange={(event) => setSort(event.target.value)}><option>Recomendados</option><option>Nombre A–Z</option></select><ChevronDown size={14} /></label></div>
      <div className="category-scroller" aria-label="Filtrar por categoría">{courseCategories.map((item) => <button key={item} className={category === item ? "category-pill selected" : "category-pill"} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div>
      <div className="results-line"><span>{visibleCourses.length} {visibleCourses.length === 1 ? "curso" : "cursos"}</span><span>{category === "Todos" ? "Todas las áreas" : category}</span></div>
      {visibleCourses.length ? <div className="course-grid catalog-grid">{visibleCourses.map((course) => <Link to={`/cursos/${course.slug}`} className="course-card" key={course.id}><div className="course-image"><img src={course.image} alt="" loading="lazy" /><span className="course-tag">{course.category}</span></div><div className="course-content"><span className="eyebrow">{course.level} <span className="status-dot" /> {course.status}</span><h3>{course.title}</h3><p>{course.description}</p><div className="course-meta"><span><BookOpen size={15} /> Programa en desarrollo</span><span><Clock3 size={15} /> Duración por definir</span></div><span className="card-link">Ver detalles <ArrowRight size={16} /></span></div></Link>)}</div> : <div className="empty-state"><Search size={26} /><h3>No encontramos cursos</h3><p>Prueba con otro término o selecciona una categoría diferente.</p><button className="text-link" onClick={() => { setCategory("Todos"); setQuery(""); }}>Limpiar búsqueda <ArrowRight size={16} /></button></div>}
    </section>
    <section className="catalog-path-banner"><div className="page-width catalog-path-inner"><div><span className="section-kicker light-kicker">APRENDE DE FORMA ESTRUCTURADA</span><h2>Construye tu propio camino de aprendizaje</h2><p>Encuentra una secuencia de temas conectados con tus objetivos profesionales.</p></div><Link className="button button-light" to="/rutas-de-aprendizaje">Conocer las rutas <ArrowRight size={17} /></Link></div></section>
    <section className="why-section page-width"><span className="section-kicker">¿POR QUÉ OPF STUDIO?</span><h2>Aprendizaje con contexto energético</h2><div className="why-grid"><article><BookOpen /><h3>Contenido aplicado</h3><p>Conocimientos técnicos vinculados con los retos del sector.</p></article><article><Search /><h3>Temas especializados</h3><p>Mercados eléctricos, renovables, optimización y más.</p></article><article><Clock3 /><h3>Aprende a tu ritmo</h3><p>Una experiencia digital pensada para profesionales.</p></article></div></section>
  </>;
}

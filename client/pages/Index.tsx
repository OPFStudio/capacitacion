import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, ChartNoAxesColumnIncreasing, Clock3, GraduationCap, Laptop, Leaf, Network, SearchCheck, ShieldCheck, Sparkles, Target, UsersRound, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { courses } from "@/data/courses";

const asset = (id: string) => `https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F${id}?format=webp&width=1600`;

const benefits = [
  { icon: BookOpen, title: "Cursos especializados", text: "Contenido técnico pensado para los retos reales de la industria." },
  { icon: Target, title: "Casos aplicados", text: "Aprende a partir de problemas y escenarios del sector energético." },
  { icon: Laptop, title: "Aprende a tu ritmo", text: "Avanza con flexibilidad y desarrolla nuevas capacidades." },
  { icon: UsersRound, title: "Para profesionales y empresas", text: "Formación que acompaña objetivos individuales y de equipo." },
];

const CourseTile = ({ course }: { course: typeof courses[number] }) => <Link to={`/cursos/${course.slug}`} className="course-card">
  <div className="course-image"><img src={course.image} alt="" loading="lazy" /><span className="course-tag">{course.category}</span></div>
  <div className="course-content"><span className="eyebrow">{course.level} · {course.status}</span><h3>{course.title}</h3><p>{course.description}</p><span className="card-link">Conocer el curso <ArrowRight size={16} /></span></div>
</Link>;

export default function Index() {
  return <>
    <section className="home-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(4,25,51,.96) 0%, rgba(5,28,54,.83) 41%, rgba(7,34,59,.12) 100%), url('${asset("7fc4761cda1f455faa2fc4852941c4a6")}')` }}>
      <div className="hero-content page-width"><span className="hero-kicker"><span className="kicker-line" /> ACADEMIA ENERGÉTICA</span><h1>Formación especializada para el <em>futuro del sector energético</em></h1><p>Desarrolla habilidades técnicas y estratégicas en mercados eléctricos, optimización, planeación, energías renovables y análisis de datos, con cursos prácticos y aplicados a la realidad de la industria.</p><div className="hero-buttons"><Link className="button button-primary" to="/cursos">Explorar cursos <ArrowRight size={17} /></Link><Link className="button button-ghost" to="/rutas-de-aprendizaje">Ver rutas de aprendizaje</Link></div><div className="hero-note"><ShieldCheck size={17} /> Formación técnica para los desafíos de hoy y mañana</div></div>
      <div className="hero-visual-label"><span className="visual-dot" /> Energía · Tecnología · Conocimiento</div>
    </section>

    <section className="benefit-strip"><div className="page-width benefit-grid">{benefits.map(({ icon: Icon, title, text }) => <article className="benefit-item" key={title}><span className="benefit-icon"><Icon size={22} /></span><div><h2>{title}</h2><p>{text}</p></div></article>)}</div></section>

    <section className="section page-width featured-section"><div className="section-heading"><div><span className="section-kicker">APRENDE CON PROPÓSITO</span><h2>Conocimiento que mueve al sector</h2><p>Explora cursos diseñados para fortalecer tus capacidades y ampliar tu perspectiva energética.</p></div><Link className="text-link desktop-only" to="/cursos">Ver todos los cursos <ArrowRight size={17} /></Link></div><div className="course-grid">{courses.filter((course) => course.featured).map((course) => <CourseTile key={course.id} course={course} />)}</div><Link className="text-link mobile-only" to="/cursos">Explorar todos los cursos <ArrowRight size={17} /></Link></section>

    <section className="path-band"><div className="path-image" style={{ backgroundImage: `url('${asset("7e700cac1288449f9a81f4f31b7af57f")}')` }} /><div className="path-content"><span className="section-kicker light-kicker">APRENDIZAJE CON DIRECCIÓN</span><h2>Avanza con una ruta pensada para tus objetivos</h2><p>Conecta conocimientos clave y recorre una formación estructurada en las áreas que impulsan la transformación energética.</p><Link className="button button-light" to="/rutas-de-aprendizaje">Explorar rutas <ArrowRight size={17} /></Link></div><div className="path-orbit" aria-hidden="true"><span><ChartNoAxesColumnIncreasing /></span><span><Zap /></span><span><Network /></span></div></section>

    <section className="section page-width pillars-section"><div className="section-heading"><div><span className="section-kicker">OPF STUDIO</span><h2>Una academia para el sector energético</h2><p>Conectamos experiencia técnica y aprendizaje práctico para acompañar a quienes trabajan por una energía más sostenible.</p></div></div><div className="pillar-grid">
      <article className="pillar-card"><span className="pillar-number">01</span><div className="pillar-icon"><GraduationCap /></div><h3>Aprendizaje técnico</h3><p>Temas especializados explicados con claridad, contexto y rigor.</p></article>
      <article className="pillar-card"><span className="pillar-number">02</span><div className="pillar-icon teal"><Sparkles /></div><h3>Aplicación práctica</h3><p>Herramientas y marcos de análisis conectados con desafíos reales.</p></article>
      <article className="pillar-card"><span className="pillar-number">03</span><div className="pillar-icon"><BriefcaseBusiness /></div><h3>Formación para equipos</h3><p>Programas que pueden adaptarse a las necesidades de cada organización.</p></article>
    </div></section>

    <section className="corporate-callout page-width"><div className="corporate-art" style={{ backgroundImage: `linear-gradient(90deg,rgba(7,35,67,.15),rgba(7,35,67,.08)),url('${asset("34f126cc1aeb4d5ebe78c4380fdbbd09")}')` }}><span className="art-badge"><Zap size={16} /> OPF PARA EQUIPOS</span></div><div className="corporate-copy"><span className="section-kicker">CAPACITACIÓN CORPORATIVA</span><h2>Talento preparado para transformar la energía</h2><p>Diseñamos experiencias de formación para fortalecer las capacidades técnicas y estratégicas de equipos del sector.</p><Link className="button button-primary" to="/para-empresas">Conoce la formación empresarial <ArrowRight size={17} /></Link></div></section>

    <section className="outcomes-section"><div className="page-width outcomes-inner"><div><span className="section-kicker light-kicker">TU SIGUIENTE PASO</span><h2>El futuro energético también se aprende</h2><p>Encuentra conocimiento útil para avanzar en tu desarrollo profesional.</p></div><Link className="button button-light" to="/cursos">Encuentra tu curso <ArrowUpRight size={17} /></Link><div className="outcome-points"><span><BookOpen /> Contenido especializado</span><span><Clock3 /> Flexibilidad para aprender</span><span><Leaf /> Enfoque en energía</span></div></div></section>
  </>;
}

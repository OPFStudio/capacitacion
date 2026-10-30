import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, Search, X } from "lucide-react";

const logo = "https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F5d127602437245d1b393235bc503f1e5?format=webp&width=800&height=1200";
const links = [
  ["Cursos", "/cursos"],
  ["Rutas de aprendizaje", "/rutas-de-aprendizaje"],
  ["Para empresas", "/para-empresas"],
  ["Recursos", "/recursos"],
  ["Nosotros", "/nosotros"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="OPF Studio, inicio" onClick={() => setOpen(false)}>
          <img src={logo} alt="OPF Studio" />
        </Link>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map(([label, href]) => <NavLink key={href} to={href} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <Link className="icon-link" to="/cursos" aria-label="Buscar cursos"><Search size={18} /></Link>
          <Link className="login-link" to="/iniciar-sesion">Iniciar sesión</Link>
          <Link className="button button-primary button-small" to="/registro">Crear cuenta</Link>
          <button className="mobile-menu-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="mobile-nav" aria-label="Navegación móvil">{links.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setOpen(false)}>{label}<ArrowRight size={16} /></NavLink>)}<div className="mobile-nav-actions"><Link to="/iniciar-sesion" onClick={() => setOpen(false)}>Iniciar sesión</Link><Link className="button button-primary" to="/registro" onClick={() => setOpen(false)}>Crear cuenta</Link></div></nav>}
    </header>
  );
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Link to="/" aria-label="OPF Studio, inicio"><img src={logo} alt="OPF Studio" /></Link><p>Formación especializada para quienes impulsan el futuro del sector energético.</p></div>
      <div><h3>Explora</h3><Link to="/cursos">Cursos</Link><Link to="/rutas-de-aprendizaje">Rutas de aprendizaje</Link><Link to="/recursos">Recursos</Link></div>
      <div><h3>OPF Studio</h3><Link to="/para-empresas">Capacitación para empresas</Link><Link to="/nosotros">Nosotros</Link><Link to="/contacto">Contacto</Link></div>
      <div><h3>Información</h3><Link to="/privacidad">Aviso de privacidad</Link><Link to="/terminos">Términos y condiciones</Link><Link to="/iniciar-sesion">Iniciar sesión</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} OPF Studio</span><span>Conocimiento técnico para transformar la energía.</span></div>
  </footer>;
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return <><Header /><main>{children}</main><Footer /></>;
}

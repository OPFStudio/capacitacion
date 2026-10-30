import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { SiteLayout } from "./components/opf/SiteLayout";

const Index = lazy(() => import("./pages/Index"));
const Courses = lazy(() => import("./pages/Courses"));
const SectionPreview = lazy(() => import("./pages/SectionPreview"));
const LearningPathsCatalog = lazy(() => import("./pages/LearningPaths").then((module) => ({ default: module.LearningPathsCatalog })));
const LearningPathDetail = lazy(() => import("./pages/LearningPaths").then((module) => ({ default: module.LearningPathDetail })));
const Corporate = lazy(() => import("./pages/Corporate"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const ResourcesCatalog = lazy(() => import("./pages/Resources").then((module) => ({ default: module.ResourcesCatalog })));
const ResourceDetail = lazy(() => import("./pages/Resources").then((module) => ({ default: module.ResourceDetail })));
const About = lazy(() => import("./pages/About"));
const Account = lazy(() => import("./pages/Account"));
const Contact = lazy(() => import("./pages/Contact"));

function PublicLayout() {
  return <SiteLayout><Outlet /></SiteLayout>;
}

export default function App() {
  return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Suspense fallback={<div className="app-loading" aria-label="Cargando contenido" />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/cursos" element={<Courses />} />
          <Route path="/cursos/:slug" element={<CourseDetail />} />
          <Route path="/rutas-de-aprendizaje" element={<LearningPathsCatalog />} />
          <Route path="/rutas-de-aprendizaje/:slug" element={<LearningPathDetail />} />
          <Route path="/para-empresas" element={<Corporate />} />
          <Route path="/recursos" element={<ResourcesCatalog />} />
          <Route path="/recursos/:slug" element={<ResourceDetail />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/iniciar-sesion" element={<Account />} />
          <Route path="/registro" element={<Account />} />
          <Route path="/privacidad" element={<SectionPreview />} />
          <Route path="/terminos" element={<SectionPreview />} />
          <Route path="*" element={<SectionPreview />} />
        </Route>
      </Routes>
    </Suspense>
  </BrowserRouter>;
}

import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Index from "./pages/Index";
import Courses from "./pages/Courses";
import SectionPreview from "./pages/SectionPreview";
import { LearningPathDetail, LearningPathsCatalog } from "./pages/LearningPaths";
import Corporate from "./pages/Corporate";
import CourseDetail from "./pages/CourseDetail";
import { ResourceDetail, ResourcesCatalog } from "./pages/Resources";
import About from "./pages/About";
import Account from "./pages/Account";
import Contact from "./pages/Contact";
import { SiteLayout } from "./components/opf/SiteLayout";

function PublicLayout() {
  return <SiteLayout><Outlet /></SiteLayout>;
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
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
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);

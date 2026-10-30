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
            <Route path="/cursos/:slug" element={<SectionPreview />} />
            <Route path="/rutas-de-aprendizaje" element={<SectionPreview />} />
            <Route path="/rutas-de-aprendizaje/:slug" element={<SectionPreview />} />
            <Route path="/para-empresas" element={<SectionPreview />} />
            <Route path="/recursos" element={<SectionPreview />} />
            <Route path="/recursos/:slug" element={<SectionPreview />} />
            <Route path="/nosotros" element={<SectionPreview />} />
            <Route path="/contacto" element={<SectionPreview />} />
            <Route path="/iniciar-sesion" element={<SectionPreview />} />
            <Route path="/registro" element={<SectionPreview />} />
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

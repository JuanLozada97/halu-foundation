import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Transparencia from "./pages/Transparencia.tsx";
import Historia from "./pages/Historia.tsx";
import MisionVision from "./pages/MisionVision.tsx";
import NuestrasAcciones from "./pages/NuestrasAcciones.tsx";
import Contacto from "./pages/Contacto.tsx";
import NuestrosValores from "./pages/NuestrosValores.tsx";
import NuestroEquipo from "./pages/NuestroEquipo.tsx";
import ScrollToTop from "./components/ScrollToTop";
import BackToTopButton from "./components/BackToTopButton";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <BackToTopButton />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/transparencia" element={<Transparencia />} />
          <Route path="/historia" element={<Historia />} />
          <Route path="/mision-vision" element={<MisionVision />} />
          <Route path="/nuestras-acciones" element={<NuestrasAcciones />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/nuestros-valores" element={<NuestrosValores />} />
          <Route path="/nuestro-equipo" element={<NuestroEquipo />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

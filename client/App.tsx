import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CadastrarEmbalagem from "./pages/CadastrarEmbalagem";
import Placeholder from "./pages/Placeholder";
import Visualizacao from "./pages/Visualizacao";
import CadastrarEstrutura from "./pages/CadastrarEstrutura";
import { ThemeProvider } from "next-themes";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/cadastrar-embalagem" element={<CadastrarEmbalagem />} />
            <Route path="/cadastrar-estrutura" element={<CadastrarEstrutura />} />
            <Route path="/visualizacao" element={<Visualizacao />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

// Reuse the same root across HMR updates to avoid duplicate createRoot warnings
declare global {
  // eslint-disable-next-line no-var
  var __REACT_ROOT__: import("react-dom/client").Root | undefined;
}
const container = document.getElementById("root")!;
if (!globalThis.__REACT_ROOT__) {
  globalThis.__REACT_ROOT__ = createRoot(container);
}
globalThis.__REACT_ROOT__!.render(<App />);

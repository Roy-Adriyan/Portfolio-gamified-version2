import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner
          theme="dark"
          toastOptions={{
            style: {
              background: "hsl(240 40% 12%)",
              border: "2px solid hsl(180 100% 50%)",
              color: "hsl(180 100% 50%)",
              fontFamily: '"Press Start 2P", cursive',
              fontSize: "10px",
            },
          }}
        />
        {/* Use Vite's injected BASE_URL for correct deploy base */}
        <BrowserRouter basename={(import.meta.env.BASE_URL || "/").replace(/\/$/, "")}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

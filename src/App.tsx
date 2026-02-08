import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ROUTE_PATHS } from "@/lib/index";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

/**
 * Root application component for Gap Healthcare.
 * Sets up the routing structure, global providers, and layouts.
 * All page content is wrapped within the global Layout component to ensure
 * consistent navigation and branding across the site.
 */
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner position="top-right" expand={false} richColors />
        <HashRouter>
          <Layout>
            <Routes>
              {/* Homepage */}
              <Route path={ROUTE_PATHS.HOME} element={<Home />} />
              
              {/* About Us Page */}
              <Route path={ROUTE_PATHS.ABOUT} element={<About />} />
              
              {/* Products Catalog */}
              <Route path={ROUTE_PATHS.PRODUCTS} element={<Products />} />
              
              {/* Services Overview */}
              <Route path={ROUTE_PATHS.SERVICES} element={<Services />} />
              
              {/* Contact and Bulk Orders */}
              <Route path={ROUTE_PATHS.CONTACT} element={<Contact />} />

              {/* Catch-all route to home if user hits invalid URL */}
              <Route path="*" element={<Home />} />
            </Routes>
          </Layout>
        </HashRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

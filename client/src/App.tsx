import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { CustomizeSection } from "@/components/CustomizeSection";
import { LocationSection } from "@/components/LocationSection";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background scroll-smooth">
          <Navigation />
          <main>
            <Hero />
            <MenuSection />
            <CustomizeSection />
            <About />
            <LocationSection />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/elegant_restaurant_interior_ambiance.png";

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center"
      data-testid="hero-section"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <p className="text-sm md:text-base uppercase tracking-[0.3em] mb-4 text-white/80">
          Fine Dining Experience
        </p>
        <h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight mb-6"
          data-testid="text-hero-title"
        >
          La Maison
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Where culinary artistry meets timeless elegance. Experience exceptional cuisine 
          crafted with passion and the finest seasonal ingredients.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => scrollToSection("#reservations")}
            className="bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 px-8"
            data-testid="button-hero-reserve"
          >
            Reserve Your Table
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection("#menu")}
            className="bg-transparent backdrop-blur-md border-white/50 text-white hover:bg-white/10 px-8"
            data-testid="button-hero-menu"
          >
            View Menu
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("#menu")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
}

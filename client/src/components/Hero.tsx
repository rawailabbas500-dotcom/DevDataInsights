import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/presto_stake_house_islamabad_exterior.png";

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <p className="text-sm md:text-base uppercase tracking-[0.3em] mb-4 text-white/80 font-medium">
          Bubble Tea, Elevated
        </p>
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6"
          data-testid="text-hero-title"
        >
          presto<span className="text-chart-3">.</span>
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Fresh, handcrafted boba tea made with premium ingredients. 
          Customize your perfect drink and taste the difference.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => scrollToSection("#drinks")}
            className="bg-white text-foreground hover:bg-white/90 px-8 font-semibold"
            data-testid="button-hero-menu"
          >
            Explore Menu
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection("#locations")}
            className="bg-transparent backdrop-blur-md border-white/50 text-white hover:bg-white/10 px-8"
            data-testid="button-hero-locations"
          >
            Find Us
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("#drinks")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
}

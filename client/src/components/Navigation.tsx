import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Drinks", href: "#drinks" },
  { label: "Customize", href: "#customize" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#about" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b shadow-sm"
            : "bg-transparent"
        }`}
        data-testid="navigation"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a
              href="#"
              className={`text-2xl md:text-3xl font-bold tracking-tight ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
              data-testid="link-logo"
            >
              presto<span className="text-chart-3">.</span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm font-medium transition-colors hover:opacity-80 ${
                    isScrolled ? "text-foreground" : "text-white"
                  }`}
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors hover:opacity-80 ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
                aria-label="Instagram"
                data-testid="link-instagram-nav"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <Button
                onClick={() => scrollToSection("#drinks")}
                className={
                  isScrolled
                    ? ""
                    : "bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30"
                }
                data-testid="button-order-nav"
              >
                Order Now
              </Button>
            </div>

            <button
              className={`md:hidden p-2 ${isScrolled ? "text-foreground" : "text-white"}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/98 backdrop-blur-lg md:hidden"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-3xl font-bold hover:text-muted-foreground transition-colors"
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <Button
              size="lg"
              onClick={() => scrollToSection("#drinks")}
              className="mt-4"
              data-testid="button-order-mobile"
            >
              Order Now
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

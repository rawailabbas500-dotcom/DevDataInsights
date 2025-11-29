import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/elegant_restaurant_interior_ambiance.png";
import steakImage from "@assets/generated_images/gourmet_steak_signature_dish.png";
import salmonImage from "@assets/generated_images/grilled_salmon_elegant_plating.png";
import pastaImage from "@assets/generated_images/truffle_pasta_artisan_dish.png";
import chefImage from "@assets/generated_images/chef_cooking_in_kitchen.png";

const galleryImages = [
  { src: heroImage, alt: "Restaurant Interior" },
  { src: steakImage, alt: "Signature Steak" },
  { src: salmonImage, alt: "Atlantic Salmon" },
  { src: pastaImage, alt: "Truffle Pasta" },
  { src: chefImage, alt: "Chef at Work" },
  { src: heroImage, alt: "Dining Room" },
];

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const goNext = () => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % galleryImages.length : null));
  const goPrev = () => setLightboxIndex((prev) => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null));

  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 bg-background" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Gallery
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight" data-testid="text-gallery-title">
            A Glimpse Inside
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Experience the atmosphere and artistry that defines La Maison.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => openLightbox(index)}
              className={`relative overflow-hidden rounded-md group ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
              data-testid={`button-gallery-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  index === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-square"
                }`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
          data-testid="lightbox"
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/10"
            onClick={closeLightbox}
            data-testid="button-lightbox-close"
          >
            <X className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 text-white hover:bg-white/10"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            data-testid="button-lightbox-prev"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <img
            src={galleryImages[lightboxIndex].src}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-[90vw] max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 text-white hover:bg-white/10"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            data-testid="button-lightbox-next"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {lightboxIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </section>
  );
}

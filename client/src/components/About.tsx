import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import chefImage from "@assets/generated_images/chef_cooking_in_kitchen.png";

const awards = [
  { name: "Michelin Star", year: "2023" },
  { name: "James Beard Nominee", year: "2022" },
  { name: "Best Fine Dining", year: "2024" },
];

const pressQuotes = [
  {
    quote: "A masterclass in refined elegance and bold flavors.",
    publication: "The New York Times",
  },
  {
    quote: "La Maison redefines what fine dining can be.",
    publication: "Food & Wine",
  },
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-card" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <img
              src={chefImage}
              alt="Chef at work"
              className="w-full rounded-md"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block">
              <Card className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-chart-4 text-chart-4" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">4.9 Rating</span>
                </div>
              </Card>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Our Story
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight mb-6" data-testid="text-about-title">
              A Passion for Excellence
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2018 by Chef Isabella Laurent, La Maison represents the culmination
                of a lifelong dedication to the culinary arts. After training in Paris, Lyon,
                and Copenhagen, Chef Laurent brought her vision to life: a restaurant where
                every detail contributes to an unforgettable experience.
              </p>
              <p>
                Our kitchen celebrates the bounty of local farmers and artisans, transforming
                the finest seasonal ingredients into dishes that honor tradition while
                embracing innovation. From our house-made pastas to our carefully curated
                wine list, every element is chosen with intention and care.
              </p>
              <p className="font-serif italic text-foreground">
                "Cooking is an act of love, and every plate that leaves our kitchen carries
                a piece of our soul."
              </p>
              <p className="text-sm">— Chef Isabella Laurent</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {awards.map((award) => (
                <Card key={award.name} className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-chart-4" />
                    <div>
                      <p className="text-sm font-medium">{award.name}</p>
                      <p className="text-xs text-muted-foreground">{award.year}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-6">
          {pressQuotes.map((quote, index) => (
            <Card key={index}>
              <CardContent className="p-8">
                <p className="font-serif text-xl md:text-2xl italic mb-4">
                  "{quote.quote}"
                </p>
                <p className="text-sm text-muted-foreground">— {quote.publication}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

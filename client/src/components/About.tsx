import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Award } from "lucide-react";
import shopImage from "@assets/generated_images/presto_stake_house_islamabad_exterior.png";

const values = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source premium tea leaves and make our tapioca pearls fresh daily in-house.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every drink is handcrafted to order, ensuring the perfect balance of flavors.",
  },
  {
    icon: Award,
    title: "Quality First",
    description: "No artificial flavors or colors. Just real ingredients for authentic taste.",
  },
];

export function About() {
  return (
    <section id="about" className="py-12 md:py-24 bg-card" data-testid="about-section">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2 font-medium">
              Our Story
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6" data-testid="text-about-title">
              Crafted with Passion
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Presto started with a simple mission: to bring the authentic taste of 
                premium boba tea to Islamabad. Located in DHA Phase 2, Central Park, 
                we opened our doors as a stake house dedicated to crafting the perfect 
                bubble tea experience.
              </p>
              <p>
                We import our tea leaves directly from Taiwan, cook our tapioca pearls 
                fresh every few hours, and never use artificial flavors. The result? 
                A cup of boba that's worth the hype, served with premium stakes and snacks.
              </p>
              <p className="font-semibold text-foreground text-lg">
                "Life's too short for bad boba."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {values.map((value, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-3">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold mb-1">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <img
                src={shopImage}
                alt="Inside Presto boba shop"
                className="w-full rounded-lg"
              />
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6">
                <Card className="shadow-lg">
                  <CardContent className="p-4 md:p-6">
                    <div className="text-3xl md:text-4xl font-bold text-primary">5K+</div>
                    <p className="text-sm text-muted-foreground">Happy customers weekly</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

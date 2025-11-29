import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import steakImage from "@assets/generated_images/gourmet_steak_signature_dish.png";
import salmonImage from "@assets/generated_images/grilled_salmon_elegant_plating.png";
import pastaImage from "@assets/generated_images/truffle_pasta_artisan_dish.png";

interface MenuItem {
  name: string;
  description: string;
  price: number;
  dietary?: string[];
  featured?: boolean;
  image?: string;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    name: "Starters",
    items: [
      { name: "Burrata Caprese", description: "Heirloom tomatoes, fresh burrata, basil oil, aged balsamic", price: 18, dietary: ["GF", "V"] },
      { name: "Tuna Tartare", description: "Yellowfin tuna, avocado, sesame, citrus ponzu", price: 22, dietary: ["GF"] },
      { name: "French Onion Soup", description: "Caramelized onions, gruyère crouton, rich beef broth", price: 16 },
      { name: "Seared Scallops", description: "Pan-seared scallops, cauliflower purée, brown butter", price: 26, dietary: ["GF"] },
    ],
  },
  {
    name: "Mains",
    items: [
      { name: "Prime Ribeye", description: "28-day aged prime beef, herb butter, roasted bone marrow, truffle fries", price: 68, dietary: ["GF"], featured: true, image: steakImage },
      { name: "Atlantic Salmon", description: "Wild-caught salmon, asparagus, lemon beurre blanc, fingerling potatoes", price: 42, dietary: ["GF"], featured: true, image: salmonImage },
      { name: "Truffle Tagliatelle", description: "Fresh pasta, black truffle cream, parmesan, wild mushrooms", price: 38, dietary: ["V"], featured: true, image: pastaImage },
      { name: "Duck Breast", description: "Pan-roasted duck, cherry gastrique, root vegetables", price: 48, dietary: ["GF"] },
      { name: "Lobster Risotto", description: "Arborio rice, butter-poached lobster, saffron, mascarpone", price: 56, dietary: ["GF"] },
    ],
  },
  {
    name: "Desserts",
    items: [
      { name: "Chocolate Soufflé", description: "Valrhona chocolate, vanilla crème anglaise", price: 16, dietary: ["V"] },
      { name: "Crème Brûlée", description: "Madagascar vanilla bean, caramelized sugar", price: 14, dietary: ["GF", "V"] },
      { name: "Cheese Selection", description: "Artisan cheeses, honeycomb, seasonal fruits, house crackers", price: 24, dietary: ["V"] },
      { name: "Seasonal Tart", description: "Fresh fruit tart, pastry cream, whipped cream", price: 14, dietary: ["V"] },
    ],
  },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Mains");

  const currentCategory = menuData.find((c) => c.name === activeCategory);
  const featuredItems = currentCategory?.items.filter((item) => item.featured) || [];
  const regularItems = currentCategory?.items.filter((item) => !item.featured) || [];

  return (
    <section id="menu" className="py-16 md:py-24 lg:py-32 bg-background" data-testid="menu-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Our Menu
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight" data-testid="text-menu-title">
            Culinary Excellence
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Each dish is thoughtfully crafted using the finest seasonal ingredients,
            celebrating both tradition and innovation.
          </p>
        </div>

        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="w-full max-w-md mx-auto grid grid-cols-3 mb-12">
            {menuData.map((category) => (
              <TabsTrigger
                key={category.name}
                value={category.name}
                data-testid={`tab-menu-${category.name.toLowerCase()}`}
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuData.map((category) => (
            <TabsContent key={category.name} value={category.name}>
              {featuredItems.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {featuredItems.map((item) => (
                    <Card key={item.name} className="overflow-hidden hover-elevate" data-testid={`card-menu-${item.name.toLowerCase().replace(/\s+/g, "-")}`}>
                      {item.image && (
                        <div className="aspect-square overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-serif text-xl">{item.name}</h3>
                          <span className="font-mono text-lg">${item.price}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                        {item.dietary && (
                          <div className="flex gap-1">
                            {item.dietary.map((d) => (
                              <Badge key={d} variant="secondary" className="text-xs">
                                {d}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              <div className="space-y-1">
                {regularItems.map((item, index) => (
                  <div
                    key={item.name}
                    className={`flex items-start justify-between gap-4 py-4 ${
                      index !== regularItems.length - 1 ? "border-b border-border/50" : ""
                    }`}
                    data-testid={`item-menu-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-medium">{item.name}</h3>
                        {item.dietary?.map((d) => (
                          <Badge key={d} variant="secondary" className="text-xs">
                            {d}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <span className="font-mono text-lg shrink-0">${item.price}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

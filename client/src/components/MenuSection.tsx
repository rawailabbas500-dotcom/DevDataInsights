import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Snowflake, Droplets, Plus } from "lucide-react";
import taroImage from "@assets/generated_images/taro_boba_tea_purple.png";
import brownSugarImage from "@assets/generated_images/brown_sugar_boba_tea.png";
import matchaImage from "@assets/generated_images/matcha_green_boba_tea.png";
import mangoImage from "@assets/generated_images/mango_passion_fruit_boba.png";

interface DrinkItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
}

const drinks: DrinkItem[] = [
  {
    id: "1",
    name: "Taro Milk Tea",
    description: "Creamy taro root blended with fresh milk and tapioca pearls",
    price: 6.5,
    category: "milk-tea",
    image: taroImage,
    popular: true,
  },
  {
    id: "2",
    name: "Brown Sugar Boba",
    description: "Tiger stripe caramelized brown sugar with fresh milk",
    price: 7.0,
    category: "milk-tea",
    image: brownSugarImage,
    popular: true,
  },
  {
    id: "3",
    name: "Matcha Latte",
    description: "Premium Japanese matcha with creamy oat milk foam",
    price: 6.75,
    category: "specialty",
    image: matchaImage,
    popular: true,
  },
  {
    id: "4",
    name: "Mango Passion Fruit",
    description: "Refreshing tropical blend with real fruit and popping boba",
    price: 6.25,
    category: "fruit-tea",
    image: mangoImage,
  },
  {
    id: "5",
    name: "Classic Milk Tea",
    description: "Traditional black tea with creamy milk and chewy pearls",
    price: 5.5,
    category: "milk-tea",
    image: taroImage,
  },
  {
    id: "6",
    name: "Strawberry Lychee",
    description: "Sweet strawberry meets floral lychee with aloe vera",
    price: 6.25,
    category: "fruit-tea",
    image: mangoImage,
  },
];

const categories = [
  { id: "all", label: "All Drinks" },
  { id: "milk-tea", label: "Milk Tea" },
  { id: "fruit-tea", label: "Fruit Tea" },
  { id: "specialty", label: "Specialty" },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedDrink, setSelectedDrink] = useState<string | null>(null);

  const filteredDrinks = activeCategory === "all" 
    ? drinks 
    : drinks.filter(d => d.category === activeCategory);

  const handleAddDrink = (drinkName: string) => {
    setSelectedDrink(drinkName);
    setTimeout(() => setSelectedDrink(null), 2000);
  };

  return (
    <section id="drinks" className="py-12 md:py-24 bg-background" data-testid="drinks-section">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2 font-medium">
            Our Menu
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight" data-testid="text-drinks-title">
            Fresh Drinks
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Handcrafted with premium ingredients, made fresh for every order
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
              className="rounded-full"
              data-testid={`button-category-${cat.id}`}
            >
              {cat.label}
            </Button>
          ))}
        </div>

        {selectedDrink && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-chart-2 text-white px-6 py-3 rounded-full shadow-lg animate-in fade-in slide-in-from-bottom-4">
            Added {selectedDrink} to order!
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {filteredDrinks.map((drink) => (
            <Card 
              key={drink.id} 
              className="overflow-hidden hover-elevate group"
              data-testid={`card-drink-${drink.id}`}
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {drink.popular && (
                  <Badge className="absolute top-3 left-3 bg-chart-5 text-white">
                    Popular
                  </Badge>
                )}
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-xl font-semibold">{drink.name}</h3>
                  <span className="text-lg font-bold text-chart-1">${drink.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{drink.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-3 text-muted-foreground">
                    <button 
                      className="flex items-center gap-1 text-xs hover:text-foreground transition-colors"
                      onClick={() => console.log("Ice level")}
                      data-testid={`button-ice-${drink.id}`}
                    >
                      <Snowflake className="h-4 w-4" />
                      Ice
                    </button>
                    <button 
                      className="flex items-center gap-1 text-xs hover:text-foreground transition-colors"
                      onClick={() => console.log("Sweetness level")}
                      data-testid={`button-sweet-${drink.id}`}
                    >
                      <Droplets className="h-4 w-4" />
                      Sweet
                    </button>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => handleAddDrink(drink.name)}
                    data-testid={`button-add-${drink.id}`}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

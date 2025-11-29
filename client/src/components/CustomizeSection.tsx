import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Check } from "lucide-react";

const bases = [
  { id: "black-tea", name: "Black Tea", price: 0 },
  { id: "green-tea", name: "Green Tea", price: 0 },
  { id: "oolong", name: "Oolong", price: 0.5 },
  { id: "jasmine", name: "Jasmine", price: 0.5 },
];

const milks = [
  { id: "regular", name: "Regular Milk", price: 0 },
  { id: "oat", name: "Oat Milk", price: 0.75 },
  { id: "almond", name: "Almond Milk", price: 0.75 },
  { id: "coconut", name: "Coconut Milk", price: 0.75 },
];

const sweetness = [
  { id: "0", name: "0%", label: "No Sugar" },
  { id: "25", name: "25%", label: "Light" },
  { id: "50", name: "50%", label: "Half" },
  { id: "75", name: "75%", label: "Less" },
  { id: "100", name: "100%", label: "Regular" },
];

const ice = [
  { id: "none", name: "No Ice" },
  { id: "less", name: "Less Ice" },
  { id: "regular", name: "Regular" },
  { id: "extra", name: "Extra Ice" },
];

const toppings = [
  { id: "tapioca", name: "Tapioca Pearls", price: 0.75 },
  { id: "popping", name: "Popping Boba", price: 1.0 },
  { id: "jelly", name: "Coconut Jelly", price: 0.75 },
  { id: "aloe", name: "Aloe Vera", price: 0.75 },
  { id: "pudding", name: "Egg Pudding", price: 1.0 },
  { id: "foam", name: "Cheese Foam", price: 1.25 },
];

export function CustomizeSection() {
  const [selectedBase, setSelectedBase] = useState("black-tea");
  const [selectedMilk, setSelectedMilk] = useState("regular");
  const [selectedSweet, setSelectedSweet] = useState("100");
  const [selectedIce, setSelectedIce] = useState("regular");
  const [selectedToppings, setSelectedToppings] = useState<string[]>(["tapioca"]);
  const [isAdded, setIsAdded] = useState(false);

  const basePrice = 5.0;
  const baseItem = bases.find(b => b.id === selectedBase);
  const milkItem = milks.find(m => m.id === selectedMilk);
  const toppingsPrice = selectedToppings.reduce((sum, t) => {
    const topping = toppings.find(top => top.id === t);
    return sum + (topping?.price || 0);
  }, 0);
  const totalPrice = basePrice + (baseItem?.price || 0) + (milkItem?.price || 0) + toppingsPrice;

  const toggleTopping = (id: string) => {
    setSelectedToppings(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleAddToOrder = () => {
    setIsAdded(true);
    console.log("Custom drink added:", { selectedBase, selectedMilk, selectedSweet, selectedIce, selectedToppings, totalPrice });
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <section id="customize" className="py-12 md:py-24 bg-card" data-testid="customize-section">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2 font-medium">
            Make It Yours
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight" data-testid="text-customize-title">
            Build Your Drink
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Customize every detail to create your perfect boba experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">1. Choose Your Base</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {bases.map((base) => (
                    <Button
                      key={base.id}
                      variant={selectedBase === base.id ? "default" : "outline"}
                      className="h-auto py-3 flex-col"
                      onClick={() => setSelectedBase(base.id)}
                      data-testid={`button-base-${base.id}`}
                    >
                      <span>{base.name}</span>
                      {base.price > 0 && (
                        <span className="text-xs opacity-70">+${base.price.toFixed(2)}</span>
                      )}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">2. Select Milk</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {milks.map((milk) => (
                    <Button
                      key={milk.id}
                      variant={selectedMilk === milk.id ? "default" : "outline"}
                      className="h-auto py-3 flex-col"
                      onClick={() => setSelectedMilk(milk.id)}
                      data-testid={`button-milk-${milk.id}`}
                    >
                      <span>{milk.name}</span>
                      {milk.price > 0 && (
                        <span className="text-xs opacity-70">+${milk.price.toFixed(2)}</span>
                      )}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">3. Sweetness Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {sweetness.map((level) => (
                      <Button
                        key={level.id}
                        variant={selectedSweet === level.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedSweet(level.id)}
                        data-testid={`button-sweet-${level.id}`}
                      >
                        {level.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">4. Ice Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {ice.map((level) => (
                      <Button
                        key={level.id}
                        variant={selectedIce === level.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedIce(level.id)}
                        data-testid={`button-ice-${level.id}`}
                      >
                        {level.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">5. Add Toppings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {toppings.map((topping) => (
                    <Button
                      key={topping.id}
                      variant={selectedToppings.includes(topping.id) ? "default" : "outline"}
                      className="h-auto py-3 justify-between"
                      onClick={() => toggleTopping(topping.id)}
                      data-testid={`button-topping-${topping.id}`}
                    >
                      <span>{topping.name}</span>
                      <span className="text-xs opacity-70">+${topping.price.toFixed(2)}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Your Custom Drink
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Base:</span>
                    <span className="font-medium">{bases.find(b => b.id === selectedBase)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Milk:</span>
                    <span className="font-medium">{milks.find(m => m.id === selectedMilk)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sweetness:</span>
                    <span className="font-medium">{sweetness.find(s => s.id === selectedSweet)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ice:</span>
                    <span className="font-medium">{ice.find(i => i.id === selectedIce)?.name}</span>
                  </div>
                  {selectedToppings.length > 0 && (
                    <div>
                      <span className="block mb-1">Toppings:</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedToppings.map(t => (
                          <Badge key={t} variant="secondary" className="text-xs bg-primary-foreground/20">
                            {toppings.find(top => top.id === t)?.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-primary-foreground/20 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-white text-primary hover:bg-white/90 font-semibold"
                  size="lg"
                  onClick={handleAddToOrder}
                  data-testid="button-add-custom"
                >
                  {isAdded ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Added!
                    </>
                  ) : (
                    "Add to Order"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import shopImage from "@assets/generated_images/trendy_boba_shop_interior.png";

const locations = [
  {
    id: "1",
    name: "Downtown",
    address: "123 Main Street, Suite 100",
    city: "San Francisco, CA 94102",
    phone: "(415) 555-0123",
    hours: "9AM - 10PM Daily",
    isNew: false,
  },
  {
    id: "2",
    name: "Marina District",
    address: "456 Chestnut Street",
    city: "San Francisco, CA 94123",
    phone: "(415) 555-0456",
    hours: "10AM - 9PM Daily",
    isNew: true,
  },
  {
    id: "3",
    name: "Berkeley",
    address: "789 Telegraph Ave",
    city: "Berkeley, CA 94704",
    phone: "(510) 555-0789",
    hours: "8AM - 11PM Daily",
    isNew: false,
  },
];

export function LocationSection() {
  const handleGetDirections = (address: string, city: string) => {
    const query = encodeURIComponent(`${address}, ${city}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
  };

  return (
    <section id="locations" className="py-12 md:py-24 bg-background" data-testid="locations-section">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2 font-medium">
            Visit Us
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight" data-testid="text-locations-title">
            Find a Store
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Come visit one of our locations for the freshest boba experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-lg overflow-hidden h-[300px] md:h-[400px] lg:h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.507640204439!3d37.757814996609724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1635180000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Store locations map"
              data-testid="map-embed"
            />
          </div>

          <div className="space-y-4">
            {locations.map((location) => (
              <Card key={location.id} className="hover-elevate" data-testid={`card-location-${location.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{location.name}</h3>
                        {location.isNew && (
                          <Badge className="bg-chart-2 text-white">New</Badge>
                        )}
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                          <div>
                            <p>{location.address}</p>
                            <p>{location.city}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 shrink-0" />
                          <a href={`tel:${location.phone}`} className="hover:text-foreground transition-colors">
                            {location.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0" />
                          <span>{location.hours}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleGetDirections(location.address, location.city)}
                      data-testid={`button-directions-${location.id}`}
                    >
                      <Navigation className="h-4 w-4 mr-1" />
                      Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="bg-muted/50 border-dashed">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-2">More Locations Coming Soon!</h3>
                <p className="text-sm text-muted-foreground">
                  We're expanding to new neighborhoods. Stay tuned!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-12 rounded-lg overflow-hidden">
          <img
            src={shopImage}
            alt="Inside Presto boba shop"
            className="w-full h-48 md:h-64 object-cover"
          />
        </div>
      </div>
    </section>
  );
}

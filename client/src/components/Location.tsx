import { MapPin, Phone, Mail, Clock, Car, Train } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Location() {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-background" data-testid="location-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Visit Us
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight" data-testid="text-location-title">
            Find La Maison
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="rounded-md overflow-hidden h-[400px] lg:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095919364!2d-74.00425878459418!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a3f73d3f33%3A0x79f36d7a4c1b950a!2sChelsea%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1635180000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant location map"
              data-testid="map-embed"
            />
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-xl font-normal flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  245 West 23rd Street<br />
                  New York, NY 10011<br />
                  United States
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-xl font-normal flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Monday - Thursday</span>
                    <span>5:00 PM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Friday - Saturday</span>
                    <span>5:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>4:00 PM - 9:00 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-xl font-normal">Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-phone"
                >
                  <Phone className="h-5 w-5" />
                  <span>+1 (555) 123-4567</span>
                </a>
                <a
                  href="mailto:hello@lamaison.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-email"
                >
                  <Mail className="h-5 w-5" />
                  <span>hello@lamaison.com</span>
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-xl font-normal">Getting Here</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground text-sm">
                <div className="flex items-start gap-3">
                  <Car className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>Valet parking available. Street parking on 23rd Street.</span>
                </div>
                <div className="flex items-start gap-3">
                  <Train className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>23rd Street Station (C/E lines) - 2 minute walk</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

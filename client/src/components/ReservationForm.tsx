import { useState } from "react";
import { Calendar, Clock, Users, Phone, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const timeSlots = [
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
  "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"
];

const partySizes = ["1", "2", "3", "4", "5", "6", "7", "8+"];

export function ReservationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    requests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reservation submitted:", formData);
    setIsSubmitted(true);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const today = new Date().toISOString().split("T")[0];

  if (isSubmitted) {
    return (
      <section id="reservations" className="py-16 md:py-24 lg:py-32 bg-card" data-testid="reservation-section">
        <div className="max-w-2xl mx-auto px-6 md:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-chart-2" />
            </div>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl mb-4" data-testid="text-reservation-success">
            Reservation Confirmed
          </h2>
          <p className="text-muted-foreground mb-6">
            Thank you, {formData.name}! We've sent a confirmation to {formData.email}.
            We look forward to welcoming you.
          </p>
          <div className="inline-flex items-center gap-6 text-sm bg-background rounded-lg p-4">
            <span><Calendar className="h-4 w-4 inline mr-2" />{formData.date}</span>
            <span><Clock className="h-4 w-4 inline mr-2" />{formData.time}</span>
            <span><Users className="h-4 w-4 inline mr-2" />{formData.guests} guests</span>
          </div>
          <div className="mt-8">
            <Button variant="outline" onClick={() => setIsSubmitted(false)} data-testid="button-new-reservation">
              Make Another Reservation
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservations" className="py-16 md:py-24 lg:py-32 bg-card" data-testid="reservation-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Reservations
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight" data-testid="text-reservation-title">
            Reserve Your Table
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Join us for an unforgettable dining experience. For parties larger than 8,
            please call us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl font-normal">Book Online</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    required
                    data-testid="input-phone"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      min={today}
                      value={formData.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      required
                      data-testid="input-date"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Select value={formData.time} onValueChange={(v) => handleChange("time", v)}>
                      <SelectTrigger id="time" data-testid="select-time">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests">Guests</Label>
                    <Select value={formData.guests} onValueChange={(v) => handleChange("guests", v)}>
                      <SelectTrigger id="guests" data-testid="select-guests">
                        <SelectValue placeholder="Party size" />
                      </SelectTrigger>
                      <SelectContent>
                        {partySizes.map((size) => (
                          <SelectItem key={size} value={size}>
                            {size} {size === "1" ? "Guest" : "Guests"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requests">Special Requests (optional)</Label>
                  <Textarea
                    id="requests"
                    placeholder="Allergies, dietary restrictions, special occasions..."
                    value={formData.requests}
                    onChange={(e) => handleChange("requests", e.target.value)}
                    rows={3}
                    data-testid="input-requests"
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" data-testid="button-submit-reservation">
                  Confirm Reservation
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl mb-4">Hours of Operation</h3>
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
            </div>

            <div>
              <h3 className="font-serif text-xl mb-4">Contact Us</h3>
              <div className="space-y-3 text-muted-foreground">
                <a href="tel:+15551234567" className="flex items-center gap-3 hover:text-foreground transition-colors">
                  <Phone className="h-5 w-5" />
                  <span>+1 (555) 123-4567</span>
                </a>
                <a href="mailto:reservations@lamaison.com" className="flex items-center gap-3 hover:text-foreground transition-colors">
                  <Mail className="h-5 w-5" />
                  <span>reservations@lamaison.com</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl mb-4">Reservation Policy</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Tables are held for 15 minutes past reservation time</li>
                <li>Cancellations must be made 24 hours in advance</li>
                <li>Large parties may require a credit card to hold the reservation</li>
                <li>Smart casual dress code is encouraged</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

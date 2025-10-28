import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Factory } from "lucide-react";
import type { Plant } from "@shared/schema";

const plants: Plant[] = [
  {
    id: "1",
    name: "North Plant",
    location: "Industrial Area, Sector 24, North Region",
    capacity: "60 cubic meters/hour",
    highlights: [
      "24/7 Operations",
      "Automated Batching",
      "ISO 9001 Certified",
      "Quick Delivery Radius"
    ],
    coordinates: { lat: 28.7041, lng: 77.1025 }
  },
  {
    id: "2",
    name: "South Plant",
    location: "Manufacturing Hub, District 12, South Region",
    capacity: "75 cubic meters/hour",
    highlights: [
      "Largest Capacity",
      "Modern Equipment",
      "Quality Lab Onsite",
      "Multiple Mix Types"
    ],
    coordinates: { lat: 28.5355, lng: 77.3910 }
  },
  {
    id: "3",
    name: "East Plant",
    location: "Construction Zone, Area 8, East Region",
    capacity: "50 cubic meters/hour",
    highlights: [
      "Strategic Location",
      "Fast Turnaround",
      "Experienced Team",
      "Custom Formulations"
    ],
    coordinates: { lat: 28.6692, lng: 77.4538 }
  },
  {
    id: "4",
    name: "West Plant",
    location: "Development Sector, Zone 15, West Region",
    capacity: "65 cubic meters/hour",
    highlights: [
      "Eco-Friendly Process",
      "Premium Materials",
      "Certified Operators",
      "Reliable Service"
    ],
    coordinates: { lat: 28.6139, lng: 77.2090 }
  }
];

export function Plants() {
  return (
    <section id="plants" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Plant Locations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Four strategically positioned facilities ensuring comprehensive coverage 
            and rapid response across the entire region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {plants.map((plant) => (
            <Card key={plant.id} className="overflow-hidden hover-elevate" data-testid={`card-plant-${plant.id}`}>
              <div className="aspect-video w-full bg-muted relative flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-2">
                    {plant.location}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${plant.coordinates.lat},${plant.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                    data-testid={`link-plant-map-${plant.id}`}
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Factory className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground" data-testid={`text-plant-name-${plant.id}`}>
                        {plant.name}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-4 h-4" />
                        <span data-testid={`text-plant-location-${plant.id}`}>{plant.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Badge className="mb-4" data-testid={`badge-plant-capacity-${plant.id}`}>
                  Capacity: {plant.capacity}
                </Badge>

                <div className="grid grid-cols-2 gap-2">
                  {plant.highlights.map((highlight, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                      data-testid={`text-plant-highlight-${plant.id}-${index}`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {highlight}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Home, Warehouse, Landmark, CheckCircle2 } from "lucide-react";
import type { ConcreteMix } from "@shared/schema";

const concreteMixes: ConcreteMix[] = [
  {
    id: "m10",
    type: "M10",
    grade: "Standard Grade",
    strength: "10 N/mm²",
    applications: ["Leveling courses", "Non-structural work", "Pathways", "Bedding"]
  },
  {
    id: "m20",
    type: "M20",
    grade: "Medium Grade",
    strength: "20 N/mm²",
    applications: ["Residential buildings", "Slabs", "Beams", "Columns"]
  },
  {
    id: "m25",
    type: "M25",
    grade: "High Grade",
    strength: "25 N/mm²",
    applications: ["Commercial structures", "Multi-story buildings", "Heavy-duty floors"]
  },
  {
    id: "m30",
    type: "M30",
    grade: "Premium Grade",
    strength: "30 N/mm²",
    applications: ["High-rise construction", "Bridges", "Industrial structures", "Infrastructure"]
  }
];

const qualityProcess = [
  {
    title: "Raw Material Selection",
    description: "Premium quality cement, aggregates, and additives sourced from certified suppliers"
  },
  {
    title: "Precision Batching",
    description: "Computer-controlled automated batching systems ensure accurate mix proportions"
  },
  {
    title: "Quality Testing",
    description: "Regular strength testing and quality checks at our certified laboratories"
  },
  {
    title: "Timely Delivery",
    description: "GPS-tracked fleet ensures fresh concrete delivered within optimal time windows"
  }
];

const mixIcons = {
  m10: Home,
  m20: Building2,
  m25: Warehouse,
  m30: Landmark
};

export function Products() {
  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Products & <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive range of ready-mix concrete grades designed to meet 
            every construction requirement with precision and reliability.
          </p>
        </div>

        <div className="mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Concrete Mix Types
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {concreteMixes.map((mix) => {
              const Icon = mixIcons[mix.id as keyof typeof mixIcons];
              return (
                <Card key={mix.id} className="hover-elevate" data-testid={`card-mix-${mix.id}`}>
                  <CardHeader>
                    <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary" data-testid={`text-mix-type-${mix.id}`}>
                        {mix.type}
                      </span>
                      <Badge variant="secondary" className="text-xs" data-testid={`badge-mix-grade-${mix.id}`}>
                        {mix.grade}
                      </Badge>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground font-semibold" data-testid={`text-mix-strength-${mix.id}`}>
                      {mix.strength} Compressive Strength
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium text-foreground mb-3">
                      Ideal for:
                    </p>
                    <ul className="space-y-2">
                      {mix.applications.map((app, index) => (
                        <li 
                          key={index}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                          data-testid={`text-mix-application-${mix.id}-${index}`}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          {app}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
            Our Quality Assurance Process
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityProcess.map((step, index) => (
              <div key={index} className="relative" data-testid={`process-step-${index}`}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4 relative">
                    <span className="text-primary-foreground font-bold text-2xl">
                      {index + 1}
                    </span>
                    {index < qualityProcess.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 left-full w-full h-0.5 bg-border -translate-y-1/2" />
                    )}
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Card className="mt-16 bg-primary/5 border-primary/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  Certified Quality, Guaranteed Performance
                </h4>
                <p className="text-muted-foreground">
                  All our concrete mixes are manufactured to stringent quality standards 
                  with comprehensive testing and certification. We provide detailed test 
                  reports with every delivery to ensure complete transparency and peace of mind.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

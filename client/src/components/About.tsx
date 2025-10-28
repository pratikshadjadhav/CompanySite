import { Card } from "@/components/ui/card";
import { CheckCircle, Award, Clock, Truck } from "lucide-react";
import truckImage from "@assets/generated_images/Concrete_truck_fleet_image_eef7fb1a.png";
import qualityImage from "@assets/generated_images/Quality_testing_laboratory_image_e277ed0d.png";

export function About() {
  const stats = [
    { value: "15+", label: "Years of Experience" },
    { value: "500K+", label: "Cubic Meters Delivered" },
    { value: "1000+", label: "Projects Completed" },
    { value: "4", label: "Plant Locations" },
  ];

  const values = [
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Rigorous testing and quality control at every stage of production",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "Strategic plant locations ensure on-time delivery across the region",
    },
    {
      icon: Award,
      title: "Expert Team",
      description: "Skilled professionals with decades of combined industry experience",
    },
    {
      icon: Truck,
      title: "Modern Fleet",
      description: "State-of-the-art equipment and well-maintained delivery vehicles",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            About <span className="text-primary">RMC Industries</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Leading the industry in ready-mix concrete supply with a commitment to quality, 
            innovation, and customer satisfaction.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Our Mission
            </h3>
            <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
              We are committed to delivering superior ready-mix concrete solutions that form 
              the foundation of successful construction projects. With four strategically 
              located plants across the region, we ensure consistent quality and timely 
              delivery for every project, big or small.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Our focus on quality testing, strength certification, and customer service 
              has made us the trusted partner for contractors, builders, and developers 
              throughout the region.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img 
              src={truckImage} 
              alt="Modern ready-mix concrete truck fleet" 
              className="rounded-lg shadow-md w-full h-48 object-cover"
            />
            <img 
              src={qualityImage} 
              alt="Quality control laboratory testing" 
              className="rounded-lg shadow-md w-full h-48 object-cover mt-8"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center hover-elevate">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid={`stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground font-medium" data-testid={`stat-label-${index}`}>
                {stat.label}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="p-6 hover-elevate">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

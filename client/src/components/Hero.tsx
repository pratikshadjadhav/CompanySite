import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowDown } from "lucide-react";
import heroImage from "@assets/generated_images/Industrial_concrete_plant_hero_image_fc5d3e83.png";

export function Hero() {
  const scrollToPlants = () => {
    const element = document.getElementById("plants");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
          Building Strong Foundations
          <br />
          <span className="text-primary">for the Future</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto font-medium">
          Premium ready-mix concrete from our four strategically located plants. 
          Delivering quality, reliability, and strength to every construction project.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20RMC%20plants%20and%20concrete%20supply."
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-whatsapp-hero"
          >
            <Button 
              size="lg"
              className="gap-2 text-lg px-8 py-6 shadow-xl"
              style={{ backgroundColor: "#25D366", color: "white" }}
            >
              <MessageCircle className="w-5 h-5" />
              Chat with Us on WhatsApp
            </Button>
          </a>
          <Button 
            size="lg"
            variant="outline"
            className="gap-2 text-lg px-8 py-6 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            onClick={scrollToPlants}
            data-testid="button-view-plants"
          >
            View Our Plants
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-white/70" />
      </div>
    </section>
  );
}

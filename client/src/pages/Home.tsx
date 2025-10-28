import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Plants } from "@/components/Plants";
import { Products } from "@/components/Products";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Plants />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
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

  const quickLinks = [
    { label: "Home", id: "hero" },
    { label: "About Us", id: "about" },
    { label: "Our Plants", id: "plants" },
    { label: "Products", id: "products" },
    { label: "Contact", id: "contact" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-2xl">R</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-tight text-background">
                  RMC Industries
                </span>
                <span className="text-sm text-background/70">
                  Building Strong Foundations
                </span>
              </div>
            </div>
            <p className="text-sm text-background/70 leading-relaxed mb-6">
              Leading supplier of premium ready-mix concrete with four strategically 
              located plants serving the entire region. Committed to quality, 
              reliability, and customer satisfaction.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-md bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
                    aria-label={social.label}
                    data-testid={`link-social-${index}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-background">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                    data-testid={`button-footer-${link.id}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-background">Contact Info</h3>
            <ul className="space-y-3 text-sm text-background/70">
              <li>
                <span className="font-medium text-background">Phone:</span><br />
                <a 
                  href="tel:+919876543210" 
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-phone"
                >
                  +91 98765 43210
                </a>
              </li>
              <li>
                <span className="font-medium text-background">Email:</span><br />
                <a 
                  href="mailto:info@rmcindustries.com" 
                  className="hover:text-primary transition-colors"
                  data-testid="link-footer-email"
                >
                  info@rmcindustries.com
                </a>
              </li>
              <li>
                <span className="font-medium text-background">Head Office:</span><br />
                Industrial Area, Sector 24<br />
                North Region
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/60">
              © {new Date().getFullYear()} RMC Industries. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-background/60">
              <button 
                className="hover:text-primary transition-colors"
                data-testid="button-privacy-policy"
              >
                Privacy Policy
              </button>
              <button 
                className="hover:text-primary transition-colors"
                data-testid="button-terms-of-service"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

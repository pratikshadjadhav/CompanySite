import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Phone, Mail, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function Contact() {
  const { toast } = useToast();
  const [formspreeSubmitted, setFormspreeSubmitted] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "We'll get back to you as soon as possible.",
      });
      form.reset();
      setFormspreeSubmitted(true);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try WhatsApp or email instead.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    submitMutation.mutate(data);
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+91 98765 43210",
      link: "https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20RMC%20plants%20and%20concrete%20supply.",
      color: "#25D366",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
      color: "hsl(var(--primary))",
    },
    {
      icon: Mail,
      title: "Email",
      value: "info@rmcindustries.com",
      link: "mailto:info@rmcindustries.com",
      color: "hsl(var(--primary))",
    },
    {
      icon: MapPin,
      title: "Head Office",
      value: "Industrial Area, Sector 24, North Region",
      link: null,
      color: "hsl(var(--primary))",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Have a project in mind? Reach out to discuss your concrete requirements. 
            Our team is ready to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Send us a Message
                </h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your full name" 
                              {...field} 
                              data-testid="input-contact-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="+91 XXXXX XXXXX" 
                                {...field} 
                                data-testid="input-contact-phone"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email"
                                placeholder="your.email@example.com" 
                                {...field} 
                                data-testid="input-contact-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your project requirements..."
                              className="min-h-32"
                              {...field} 
                              data-testid="input-contact-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full gap-2"
                      disabled={submitMutation.isPending}
                      data-testid="button-submit-contact"
                    >
                      {submitMutation.isPending ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </Form>

                {formspreeSubmitted && (
                  <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-md text-sm text-foreground">
                    Thank you for your message! We'll respond within 24 hours.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <Card className="bg-primary text-primary-foreground p-6">
              <h3 className="text-xl font-bold mb-4">Quick Contact</h3>
              <p className="text-sm opacity-90 mb-6">
                For immediate assistance, reach out via WhatsApp or give us a call. 
                We're available 24/7 for urgent inquiries.
              </p>
              <a
                href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20RMC%20plants%20and%20concrete%20supply."
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                data-testid="button-whatsapp-contact"
              >
                <Button 
                  className="w-full gap-2"
                  style={{ backgroundColor: "#25D366", color: "white" }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </Button>
              </a>
            </Card>

            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <Card key={index} className="hover-elevate" data-testid={`card-contact-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div 
                        className="w-12 h-12 rounded-md flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: method.color === "#25D366" ? "#25D36610" : "hsl(var(--primary) / 0.1)" }}
                      >
                        <Icon className="w-6 h-6" style={{ color: method.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground mb-1">
                          {method.title}
                        </h4>
                        {method.link ? (
                          <a 
                            href={method.link}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors break-words"
                            target={method.link.startsWith("http") ? "_blank" : undefined}
                            rel={method.link.startsWith("http") ? "noopener noreferrer" : undefined}
                            data-testid={`link-contact-${index}`}
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className="text-sm text-muted-foreground break-words">
                            {method.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <Card className="bg-muted">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-2">
                  Business Hours
                </h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Monday - Saturday: 7:00 AM - 7:00 PM</p>
                  <p>Sunday: 8:00 AM - 5:00 PM</p>
                  <p className="text-xs mt-2 text-primary font-medium">
                    24/7 Emergency Service Available
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

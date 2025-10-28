import { z } from "zod";

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Plant Location Data
export interface Plant {
  id: string;
  name: string;
  location: string;
  capacity: string;
  highlights: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

// Concrete Mix Types
export interface ConcreteMix {
  id: string;
  type: string;
  grade: string;
  strength: string;
  applications: string[];
}

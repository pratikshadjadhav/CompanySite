import type { Express } from "express";
import { createServer, type Server } from "http";
import { contactFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint with Formspree integration
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const validatedData = contactFormSchema.parse(req.body);
      
      // Formspree endpoint - in production, replace YOUR_FORM_ID with actual Formspree form ID
      // Users can create a free Formspree account at https://formspree.io
      const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/YOUR_FORM_ID";
      
      // Forward to Formspree
      const formspreeResponse = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone,
          message: validatedData.message,
          _subject: `New Contact Form Submission from ${validatedData.name}`,
        }),
      });

      if (!formspreeResponse.ok) {
        // Log the failure for server-side tracking
        console.error("Formspree submission failed:", {
          status: formspreeResponse.status,
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone,
          message: validatedData.message,
          timestamp: new Date().toISOString(),
        });

        // Return error to client so they know the submission failed
        return res.status(500).json({
          success: false,
          message: "Failed to send your message. Please try contacting us via WhatsApp or phone instead.",
        });
      }

      console.log("Contact form successfully submitted to Formspree:", {
        name: validatedData.name,
        email: validatedData.email,
        timestamp: new Date().toISOString(),
      });

      res.status(200).json({
        success: true,
        message: "Your message has been received. We'll get back to you soon!",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors,
        });
      }
      
      console.error("Contact form error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to process your request. Please try again later.",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

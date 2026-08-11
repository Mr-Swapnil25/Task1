import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store for consultations & contact submissions
  const consultationBookings: Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    service: string;
    company?: string;
    budget?: string;
    message?: string;
    preferredDate?: string;
    preferredTime?: string;
    createdAt: string;
  }> = [];

  const contactInquiries: Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    createdAt: string;
  }> = [];

  // Initialize Gemini AI Client lazily or safely
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Inaara Web Solutions Backend", timestamp: new Date().toISOString() });
  });

  // AI Growth Strategy Audit Endpoint
  app.post("/api/growth-audit", async (req, res) => {
    try {
      const { brandName, industry, currentRevenue, targetGoal, primaryBottleneck } = req.body;

      if (!brandName || !industry) {
        return res.status(400).json({ error: "Brand name and industry are required." });
      }

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback default audit report if GEMINI_API_KEY is not configured
        return res.json({
          brandName,
          industry,
          executiveSummary: `${brandName} is operating in the competitive ${industry} landscape. By replacing manual lead qualification with AI Funnels and scaling data-driven performance ads, you can expect exponential revenue growth.`,
          overallScore: 84,
          projectedRoasMultiplier: "3.5x - 4.8x",
          growthRoadmap: [
            { stage: "Phase 1: Conversion Engine", description: "Deploy high-converting modern Web/App landing page with instant response widgets." },
            { stage: "Phase 2: AI Lead Qualification", description: "Implement automated AI chat funnels to screen and warm up high-intent leads 24/7." },
            { stage: "Phase 3: Targeted Ads & Retargeting", description: "Launch hyper-targeted Performance Marketing campaigns with real-time ROAS optimization." },
            { stage: "Phase 4: Ecosystem Scaling", description: "Scale ad spend with automated CRM follow-ups and custom workflow automations." }
          ],
          recommendedAutomations: [
            "24/7 AI Lead Qualifier & Appointment Scheduler",
            "Omnichannel Ad Retargeting Bot",
            "Automated Video Content Pipeline for SMM"
          ],
          immediateActionPlan: "Schedule a 15-minute Strategy Call with Inaara experts at 7003316830 or 9073568772 to blueprint your custom AI Growth System."
        });
      }

      const prompt = `You are the Lead Growth Architect at "Inaara Web Solutions", an elite AI-powered growth systems agency.
Generate a structured, hyper-insightful AI Growth Audit Report for a client with the following details:
- Brand Name: ${brandName}
- Industry / Niche: ${industry}
- Current Monthly Revenue: ${currentRevenue || 'Unspecified'}
- Core Growth Goal: ${targetGoal || 'Scale revenue and acquire high-paying customers'}
- Primary Bottleneck: ${primaryBottleneck || 'Inconsistent lead flow & high manual labor'}

Return ONLY a valid JSON object matching this schema (do NOT surround with markdown backticks):
{
  "brandName": string,
  "industry": string,
  "executiveSummary": string (2-3 sentences),
  "overallScore": number (between 70 and 95),
  "projectedRoasMultiplier": string (e.g. "3.8x - 5.2x"),
  "growthRoadmap": [
    { "stage": string, "description": string },
    { "stage": string, "description": string },
    { "stage": string, "description": string },
    { "stage": string, "description": string }
  ],
  "recommendedAutomations": [string, string, string],
  "immediateActionPlan": string
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const rawText = response.text || "";
      let auditData;
      try {
        auditData = JSON.parse(rawText.trim());
      } catch (parseError) {
        auditData = {
          brandName,
          industry,
          executiveSummary: `Strategic AI Growth roadmap for ${brandName} to dominate the ${industry} sector through automated funnels and performance ads.`,
          overallScore: 88,
          projectedRoasMultiplier: "4.0x - 6.0x",
          growthRoadmap: [
            { stage: "Phase 1: Architecture", description: "Optimize digital web assets for sub-second speed and maximum conversion rate." },
            { stage: "Phase 2: AI Funnel Integration", description: "Embed smart AI qualification bots to filter lead quality automatically." },
            { stage: "Phase 3: Omnichannel Acquisition", description: "Deploy targeted Meta & Google performance ads with continuous creative testing." },
            { stage: "Phase 4: Automated Scaling", description: "Leverage automated email/SMS workflows to boost customer LTV." }
          ],
          recommendedAutomations: [
            "AI Lead Screening Bot",
            "Dynamic Ad Copy & Creative Optimizer",
            "Customer Relationship Nurture Engine"
          ],
          immediateActionPlan: "Call Inaara Web Solutions directly at 7003316830 to review this blueprint."
        };
      }

      return res.json(auditData);
    } catch (err: any) {
      console.error("Error generating growth audit:", err);
      return res.status(500).json({ error: "Failed to generate growth audit. Please try again or call us directly at 7003316830." });
    }
  });

  // Consultation Booking Endpoint
  app.post("/api/book-consultation", (req, res) => {
    const { name, email, phone, service, company, budget, message, preferredDate, preferredTime } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ error: "Name, email, and phone number are required." });
    }

    const id = "IWS-BOOK-" + Math.floor(100000 + Math.random() * 900000);
    const booking = {
      id,
      name,
      email,
      phone,
      service: service || "General AI Growth Strategy",
      company,
      budget,
      message,
      preferredDate: preferredDate || "Earliest Available",
      preferredTime: preferredTime || "Morning (10:00 AM IST)",
      createdAt: new Date().toISOString()
    };

    consultationBookings.push(booking);

    return res.json({
      success: true,
      message: "Consultation request received successfully!",
      bookingId: id,
      details: booking
    });
  });

  // Contact Message Endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const id = "IWS-MSG-" + Math.floor(100000 + Math.random() * 900000);
    const inquiry = {
      id,
      name,
      email,
      phone,
      message,
      createdAt: new Date().toISOString()
    };

    contactInquiries.push(inquiry);

    return res.json({
      success: true,
      message: "Thank you for reaching out to Inaara Web Solutions! Our team will contact you within 2 hours.",
      inquiryId: id
    });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Inaara Web Solutions server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

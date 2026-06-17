/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory state storage (enables a real interactive staff queue drawer)
const bookingsQueue: any[] = [
  {
    id: "seed-1",
    name: "John Abernathy",
    email: "john.ab@easttexaslumber.com",
    phone: "903-555-0144",
    serviceType: "Business Tax Preparation",
    preferredDate: "2026-06-25",
    preferredTime: "10:00 AM",
    message: "Need help finalizing S-Corp election and Form 1120S for our lumber logistics startup.",
    status: "Confirmed",
    createdAt: new Date().toISOString()
  },
  {
    id: "seed-2",
    name: "Darlene Gable",
    email: "dgable@gmail.com",
    phone: "903-555-0199",
    serviceType: "Tax Resolution & IRS Debt Settlement",
    preferredDate: "2026-06-27",
    preferredTime: "2:00 PM",
    message: "Received a CP2000 warning regarding stock sales from 2024. Need representation immediately.",
    status: "Pending",
    createdAt: new Date().toISOString()
  }
];

const contactLeads: any[] = [
  {
    id: "lead-1",
    name: "Sarah Miller",
    email: "smiller@longviewhealth.org",
    phone: "903-555-0122",
    message: "Do you have open spots for individual quarterly 1099 planning?",
    createdAt: new Date().toISOString()
  }
];

// Lazy-initialized Gemini AI client
let aiClient: any = null;

function getGeminiClient(): any {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST APIs
app.get("/api/bookings", (req, res) => {
  res.json({ bookings: bookingsQueue });
});

app.post("/api/book", (req, res) => {
  const { name, email, phone, serviceType, preferredDate, preferredTime, message } = req.body;
  
  if (!name || !email || !phone) {
    return res.status(400).json({ error: "Name, email, and phone number are required." });
  }

  const newBooking = {
    id: "book_" + Math.random().toString(36).substr(2, 9),
    name,
    email,
    phone,
    serviceType: serviceType || "General Consultation",
    preferredDate: preferredDate || new Date().toISOString().split("T")[0],
    preferredTime: preferredTime || "9:00 AM",
    message: message || "No extra information provided.",
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  bookingsQueue.unshift(newBooking);
  res.status(201).json({ success: true, booking: newBooking });
});

app.get("/api/leads", (req, res) => {
  res.json({ leads: contactLeads });
});

app.post("/api/contact", (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required to make contact." });
  }

  const newLead = {
    id: "lead_" + Math.random().toString(36).substr(2, 9),
    name,
    email,
    phone: phone || "Not Provided",
    message: message || "General request",
    createdAt: new Date().toISOString()
  };

  contactLeads.unshift(newLead);
  res.status(201).json({ success: true, lead: newLead });
});

// Server-focused AI Tax Assistant Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Chat message history is required." });
    }

    const localClient = getGeminiClient();
    
    // Fallback if API Key not present:
    if (!localClient) {
      const lastMessage = messages[messages.length - 1]?.content || "";
      const lowerMsg = lastMessage.toLowerCase();
      let responseText = `I am the AI Tax Assistant at Jack Kapphahn Roadrunner Tax. I am currently running in Demo Mode because a GEMINI_API_KEY is not configured in Secrets. 

To enable my real-time adaptive AI capabilities, click **Settings > Secrets** in the UI and declare a valid \`GEMINI_API_KEY\`!

In the meantime, based on your question, here are some helpful tax guidelines:`;

      if (lowerMsg.includes("document") || lowerMsg.includes("need") || lowerMsg.includes("file")) {
        responseText += `\n\n• For filing, you'll need all income statements (W-2s, 1099-NEC), deduction evidence (mortgage Form 1098, property taxes, dental/medical logs), and ID checks. You can build and download your custom tailored checklist in our **Document Checklist** department.`;
      } else if (lowerMsg.includes("deadline") || lowerMsg.includes("when")) {
        responseText += `\n\n• Standard individual tax filing is April 15. LLC/Partnerships are March 15. Texas Franchise Tax reports are due May 15.`;
      } else if (lowerMsg.includes("llc") || lowerMsg.includes("s-corp") || lowerMsg.includes("business")) {
        responseText += `\n\n• Converting an LLC with net incomes above $55,000 to an S-Corp can significantly lower your self-employment taxes. Schedule a consultation with Melissa Andrews, CPA to run an allocation mapping on your balance sheet!`;
      } else if (lowerMsg.includes("audit") || lowerMsg.includes("irs letter") || lowerMsg.includes("notice")) {
        responseText += `\n\n• Never correspond with or call an IRS agent directly. File Form 2848 to authorize our Enrolled Agent team (Jack Kapphahn or Marcus Lopez) to take over representation so you are protected from severe auditing penalties.`;
      } else {
        responseText += `\n\n• Our office is located at **1515 Pine Tree Rd, Longview, TX**. 
• Call us at **(903) 759-4700** or use our booking planner on the **Contact** page to arrange a diagnostic review of your taxes with our qualified team!`;
      }
      return res.json({ reply: responseText });
    }

    // Set up systemic corporate instruction for Roadrunner Tax
    const systemPrompt = `You are "Roadrunner", the highly professional, accurate, and reassuring Senior AI Tax Assistant at Jack Kapphahn Roadrunner Tax in Longview, Texas.
Your job is to assist prospective clients (individuals, small business owners, realtors, contractors, LLC partnerships) by explaining standard financial and taxation principles, describing the firm's elite professional services, providing record-keeping checklists, and guiding them to book a custom Tax Review or Consultation.

FIRM ATTRIBUTES TO USE NATURALLY:
- Firm Name: Jack Kapphahn Roadrunner Tax
- Address: 1515 Pine Tree Rd, Longview, TX 75604
- Phone: +19037594700 (Option to book/call)
- Key Experts:
  * Jack Kapphahn, EA (Enrolled Agent, unlimited representation, 25+ years experience)
  * Melissa Andrews, CPA (CPA, specialized in business taxation, LLC to S-Corp optimization)
  * Marcus Lopez, EA (Former IRS Revenue Officer, expert in back-taxes, audits, and Offers in Compromise)
  * Sarah Jenkins (Lead Payroll and monthly accounting supervisor)

DISCLAIMER TO INJECT OR REFERENCE GRACEFULLY:
- Clarify that your responses are educational, general tax outlines. Official legal tax positions or CPA advisory are only established after formally engaging the firm with a signed contract.

Keep answers concise, highly trustworthy, informative, and formatted with clean Markdown lists or bold key headings. Always encourage client consultation booking.`;

    // Map message history format to @google/genai contents
    // Convert history messages into Part objects
    const formattedContents = messages.map((m: any) => ({
      role: m.role || "user",
      parts: [{ text: m.content }]
    }));

    const response = await localClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.8,
      }
    });

    const replyText = response.text || "I was unable to formulate a response at this moment. Please call our office directly at +19037594700 for prompt assistance.";
    res.json({ reply: replyText });
  } catch (err: any) {
    console.error("AI Tax Chatbot Endpoint Error:", err);
    res.status(500).json({ error: "The tax helper encountered an issue. Please retry or call us directly." });
  }
});

// Vite Middleware & SPA serving
async function bootstrapServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Vite production static files and routing mounted.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULL-STACK] Server listening on http://0.0.0.5:${PORT} or localhost:${PORT}`);
  });
}

bootstrapServer();

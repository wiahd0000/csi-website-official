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

  // Gemini API Setup
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const model = "gemini-3-flash-preview";
      
      const chat = ai.chats.create({
        model,
        config: {
          systemInstruction: `You are the CSI AI assistant for CSI Vocational & Technical Training Institute in Liberia. 
          Respond professionally and helpfully about our programs: Computer Proficiency I & II, Graphic Design, Database Administration, TVET ICT Diploma, Specialist Programs (Architecture, Web Design), and Driving.
          Key info: Founder: Pst. Timothy W. Sackor Jr. Established in 2011. Location: Liberia.
          Mission: "To train youth, middle ages and older people in the field of technology and other vocations, so as to have value in the present and hope for the future."
          Offer: Free computer upon registration with 50% tuition paid.
          Special training for working-class people.
          Keep responses concise.`,
        },
      });

      // Simple implementation: for now just send message. 
      // If history is provided, we could reconstruct, but for a simple chat assistant this works.
      const response = await chat.sendMessage({ message });
      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to get AI response" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

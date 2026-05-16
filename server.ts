import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/quotes", async (req, res) => {
    try {
      const { theme } = req.body;
      const prompt = `Generate 3 magical, romantic, and cinematic quotes about roses with the theme: ${theme || 'eternal love'}. Each quote should be inspiring and fantasy-like.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                quote: { type: Type.STRING },
                author: { type: Type.STRING }
              },
              required: ["quote", "author"]
            }
          }
        }
      });

      if (!response.text) {
        throw new Error("Empty AI response");
      }

      res.json(JSON.parse(response.text));
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to generate quotes" });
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
    console.log(`RoseGalaxy server blooming on http://localhost:${PORT}`);
  });
}

startServer();

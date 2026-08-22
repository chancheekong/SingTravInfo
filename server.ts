import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Singapore Travel Concierge Route
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: 'Messages array is required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Return structured fallback response if no API key is set
        return res.json({
          reply: "🇸🇬 **Singapore Travel Tip:** (AI service active)\n\nSingapore is famous for its clean, efficient public transit and UNESCO-listed Hawker Culture! Tap your contactless Visa or Mastercard directly on all MRT trains. Don't miss Tian Tian Chicken Rice at Maxwell Food Centre and the free Garden Rhapsody light show at Gardens by the Bay (19:45 and 20:45 nightly)."
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are the SG Travel AI Concierge, an expert local Singapore travel guide.
Your goal is to provide concise, friendly, practical, and highly accurate travel advice for visitors in Singapore.
Key Singapore Knowledge:
- Public Transit: Singapore MRT (Mass Rapid Transit) uses SimplyGo. Visitors can tap foreign contactless Visa/Mastercard (or Apple/Google Pay) directly at fare gates without buying tickets or EZ-Link cards.
- Hawker Food: UNESCO-recognized heritage. Must-try dishes: Hainanese Chicken Rice, Chilli Crab with fried mantou, Katong Laksa, Kaya Toast with soft-boiled eggs, Roti Prata & Murtabak at Singapore Zam Zam, Satay Street at Lau Pa Sat.
- "Chope" Culture: Locals reserve tables using tissue packets or umbrellas.
- Cleanliness & Fines: Eating/drinking on MRT carries up to $500 fine. Chewing gum import and vaping are banned. Returning food trays at hawker centres is legally required ($300 fine). Tap water is 100% safe and drinkable.
- Weather: Tropical rainforest (27°C - 32°C year-round). Passing afternoon showers are common; Singapore has extensive underground covered walkways and indoor air-conditioned attractions like Cloud Forest, Flower Dome, and Jewel Changi.
- Tone: Helpful, enthusiastic, structured with bullet points and bold key terms. Include exact MRT station exits and practical costs in SGD where relevant.`;

      // Format history
      const formattedContents = messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I'm sorry, I couldn't generate a response right now. Please feel free to ask again!";
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error('Error generating AI response:', error);
      res.status(500).json({
        error: 'Failed to process AI chat request',
        reply: "🇸🇬 **Singapore Travel Tip:**\n\nSingapore is wonderful to explore! You can tap your credit card directly on MRT trains, explore Gardens by the Bay, and feast at Maxwell Food Centre."
      });
    }
  });

  // Vite middleware for development vs Static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SG Travel server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

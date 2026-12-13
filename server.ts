import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  app.use(express.json());

  // Initialize Gemini AI
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // AI Recommendation endpoint
  app.post('/api/ai-recommend', async (req, res) => {
    try {
      const { mood, prompt, movieList } = req.body;
      if (!ai) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      }

      const systemInstruction = `You are Greflix AI, a brilliant movie recommendation assistant for the Greflix streaming platform. 
      You recommend movies from the provided movie list based on the user's mood or prompt. 
      Respond in JSON format with an array of recommended movie IDs and a friendly explanation for why they match.
      Format:
      {
        "recommendations": ["1", "3", "5"],
        "reasoning": "Based on your craving for high-stakes action and cyberpunk vibes, these titles..."
      }`;

      const userPrompt = `User mood/request: "${mood || prompt}". Available movies: ${JSON.stringify(movieList)}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [userPrompt],
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error('No response from Gemini AI');
      }

      const result = JSON.parse(text);
      res.json(result);
    } catch (error: any) {
      console.error('Gemini AI error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate AI recommendations' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Greflix server running on http://localhost:${PORT}`);
  });
}

startServer();

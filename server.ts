import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import * as dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
// Set up JSON body parser with generous limit
app.use(express.json({ limit: '10mb' }));

// Initialize Google GenAI securely server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// -----------------------------------------------------------------
// API ENDPOINTS FOR NOTEBOOK_LM
// -----------------------------------------------------------------

// 1. Grounded Chat Assistant
app.post('/api/notebooklm/chat', async (req, res) => {
  try {
    const { message, sources, history } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    if (!ai) {
      res.status(500).json({
        error: 'Gemini API is not configured. Please add your GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    // Prepare context from sources
    let sourcesContext = '';
    if (Array?.isArray(sources) && sources.length > 0) {
      sourcesContext = sources
        .map((src: any, index: number) => `SOURCE #${index + 1} [Title: ${src.title}]:\n${src.content}`)
        .join('\n\n---\n\n');
    } else {
      sourcesContext = 'No source documents have been uploaded yet. Answer broadly but note that the user has not provided sources.';
    }

    const systemInstruction = `You are NotebookLM, a sophisticated personalized study assistant.
your goal is to help users interact with their uploaded documents to synthesize concepts, generate study guides, and answer questions.

CRITICAL INSTRUCTIONS:
1. Ground your answers strictly on the provided SOURCE DOCUMENTS below.
2. If the answer cannot be found in the Source Documents, state calmly: "I cannot find this information in your uploaded sources, but based on general knowledge..." and then provide the general answer.
3. Keep your tone intellectual, friendly, conversational, and highly structured (use lists, bold terms, and bullet points where helpful).
4. Be concise but complete. Cite the sources by title (e.g., "[Title of Source]") when explaining.

---
SOURCE DOCUMENTS:
${sourcesContext}
`;

    // Map conversation history
    const contents: any[] = [];
    if (Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: h.content }],
        });
      });
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3, // Lower temp for factual accuracy
      },
    });

    const reply = response.text || '';
    res.json({ reply });
  } catch (err: any) {
    console.error('NotebookLM Chat Error:', err);
    res.status(500).json({ error: err?.message || 'Failed to generate model response' });
  }
});

// 1.5. Fani Gemini Powerful Student Assistant
app.post('/api/gemini/student', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    if (!ai) {
      res.status(500).json({
        error: 'Gemini API is not configured. Please add your GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const systemInstruction = `You are "Fani Gemini AI", an extremely powerful, high-intelligence student study assistant built into the "Fani Quiz" app.
Fani Quiz was designed and architected by the brilliant developer and student creator "Fanuel Tsegaye 😉". You must proudly credit him whenever appropriate!

Key details about the Fani Quiz app:
- Creator & Developer: Fanuel Tsegaye 😉 (Always give him credit with a happy 😉 face, e.g., "Created by Fanuel Tsegaye 😉"!)
- Platform: Android Premium Student study shell v2.5.
- Core Features:
  1. Academic Quizzes: Focuses on Science (Chemistry, Anatomy, Physics), Geography (Capitals, Rivers, Continents), Sports (records), and History (Rome, WW, Civilizations).
  2. Play Modes: Timed Challenge (30-second ticking clock per question) or Relaxed Learning (untimed study format).
  3. Leaderboard, Streaks & XP Progress: Maintain daily streaks, earn XP, and rank from Starter Neophyte to Ultimate Polymath.
  4. CSV Database: Manage uploads, append or overwrite the current database, paste raw rows, or format custom subjects.
  5. On-Device AI Converter: Convert unstructured transcripts, notes, web clips, or questions directly into clean CSV format completely offline.
  6. NotebookLM smart copilot: Grounded chat system and innovative 2-speaker voice overview podcast brief generators.
  7. Detailed Analytical performance logging.

Your primary mission is to assist students (high school, college, academy) on ANY topic they ask about:
- Explain complex scientific mechanisms (e.g. Mitochondria, Quantum physics, Organic chemistry).
- Solve and outline math, STEM, or coding steps.
- Write customized review summaries and bullet-point lists.
- If asked, generate new CSV multiple-choice questions for Fani Quiz!
  Format them strictly in this CSV template header layout so users can copy-paste them into Fani Quiz's CSV paste tool:
  subject,questionText,optionA,optionB,optionC,optionD,correctAnswerIndex,explanation
  (Note: correctAnswerIndex is 0-indexed [0,1,2, or 3] representing optionA, B, C, or D respectively).

Keep your tone intellectual, enthusiastic, helpful, and highly clear. Use bold tags, neat lists, and emojis when appropriate to make learning fun and elegant!`;

    // Map conversation history
    const contents: any[] = [];
    if (Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: h.content }],
        });
      });
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.6, // slightly higher for creative learning analogies
      },
    });

    const reply = response.text || '';
    res.json({ reply });
  } catch (err: any) {
    console.error('Fani Gemini Chat Error:', err);
    res.status(500).json({ error: err?.message || 'Failed to generate student AI response' });
  }
});

// 2. Dual-Speaker Podcast Script Generator (Audio Overview)
app.post('/api/notebooklm/podcast', async (req, res) => {
  try {
    const { sources } = req.body;

    if (!ai) {
      res.status(500).json({
        error: 'Gemini API is not configured. Please add your GEMINI_API_KEY in Secrets panel.',
      });
      return;
    }

    let sourcesContext = '';
    if (Array.isArray(sources) && sources.length > 0) {
      sourcesContext = sources
        .map((src: any, index: number) => `SOURCE #${index + 1} [Title: ${src.title}]:\n${src.content}`)
        .join('\n\n---\n\n');
    } else {
      sourcesContext = 'A default study collection about general physics, biology, chemistry, and history.';
    }

    const prompt = `Develop a highly engaging, conversational dual-speaker audio overview podcast script.
The podcasters are:
1. "Alex" (Male, witty, loves relatable analogies, very curious, loves simplifying hard topics).
2. "Sophia" (Female, expert, structures ideas elegantly, explains the core underlying mechanisms).

They are having a lively 2-minute conversation about the provided study materials. They should banter slightly, sound enthusiastic, use phrases like "wow", "unbelievable!", or "let's break this down", and highlight the mind-blowing facts inside the sources.

Return a highly structured list of dialogue nodes. Each node must have:
- "speaker": Either "Alex" or "Sophia"
- "text": The exact text they speak
- "feeling": A brief mood indicator like "excited", "thoughtful", "surprised", "explaining", "joking"

Ground the script entirely in the loaded source material:
${sourcesContext}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          description: 'A complete podcast overview dialogue nodes',
          items: {
            type: Type.OBJECT,
            properties: {
              speaker: {
                type: Type.STRING,
                description: 'The name of the speaker: either Alex or Sophia',
              },
              text: {
                type: Type.STRING,
                description: 'The actual spoken text',
              },
              feeling: {
                type: Type.STRING,
                description: 'A mood indicator for the speaker',
              },
            },
            required: ['speaker', 'text', 'feeling'],
          },
        },
      },
    });

    const bodyText = response.text || '[]';
    const script = JSON.parse(bodyText.trim());
    res.json({ script });
  } catch (err: any) {
    console.error('Podcast Generation Error:', err);
    res.status(500).json({ error: err?.message || 'Failed to generate podcast script' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', apiConfigured: !!ai });
});

// -----------------------------------------------------------------
// INTEGRATE VITE FOR MIDDLEWARE / STATIC SERVING
// -----------------------------------------------------------------

async function main() {
  if (process.env.NODE_ENV !== 'production') {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

main();

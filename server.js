import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message) return res.status(400).json({ error: "Please enter a message." });
  if (message.length > 8000) return res.status(400).json({ error: "Message is too long." });
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "AI is not configured yet. Add OPENAI_API_KEY to your .env file." });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5",
      instructions: "You are Cadnai, a helpful, clear, friendly AI assistant. Be accurate, explain uncertainty, and adapt explanations to the user's level.",
      input: message
    });
    res.json({ reply: result.output_text || "I couldn't generate a response. Please try again." });
  } catch (error) {
    console.error("AI request failed:", error.message);
    res.status(500).json({ error: "The AI service had a problem. Please try again later." });
  }
});

app.listen(port, () => console.log(`Cadnai is running at http://localhost:${port}`));

import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // 👈 Serve frontend

const API_KEY = process.env.GEMINI_API_KEY;

// --- 🧾 Summarize Route ---
app.post("/api/summarize", async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "No text provided" });

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`,
      {
        contents: [{ role: "user", parts: [{ text: `Summarize this:\n\n${text}` }] }],
      },
      { headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY } }
    );

    const summary = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No summary generated.";
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: "Failed to summarize text." });
  }
});

// --- 🧠 Analogy Route ---
app.post("/api/analogy", async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "No text provided" });

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`,
      {
        contents: [{ role: "user", parts: [{ text: `Explain this concept with a real-world analogy:\n\n${text}` }] }],
      },
      { headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY } }
    );

    const analogy = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No analogy generated.";
    res.json({ analogy });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate analogy." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

export default app; // 👈 Important for Vercel

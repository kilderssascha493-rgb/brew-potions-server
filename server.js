// ============================================================
// BREW THE POTIONS - AI Proxy Server
// Läuft KOSTENLOS auf Render.com
// Nutzt Google Gemini API (KOSTENLOS)
// ============================================================

const express = require("express");
const app = express();
app.use(express.json());

// Dein Gemini API Key (kostenlos auf aistudio.google.com)
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// ============================================================
// HAUPT ENDPUNKT: Roblox sendet hier Anfragen hin
// ============================================================
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Keine Nachricht" });

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: message }] }],
        generationConfig: { maxOutputTokens: 80 }
      })
    });

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) return res.status(500).json({ error: "Keine Antwort von Gemini" });

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Fehler" });
  }
});

// Health Check
app.get("/", (req, res) => res.json({ status: "Brew the Potions läuft! 🧪" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server läuft auf Port ${PORT}`));

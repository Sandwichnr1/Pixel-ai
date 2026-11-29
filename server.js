const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";

async function askAI(messages, systemPrompt) {
  if (!API_KEY) {
    return "piXel är redo! För att aktivera riktiga AI-svar behöver webbplatsens ägare lägga in en OpenAI API-nyckel som miljövariabeln OPENAI_API_KEY på servern.";
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.7
    })
  });

  const data = await response.json();
  if (!response.ok) {
    console.error("AI provider error:", data);
    throw new Error(data.error?.message || "AI-tjänsten kunde inte svara.");
  }
  return data.choices?.[0]?.message?.content || "Jag kunde inte skapa ett svar just nu.";
}

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages;
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 40) {
      return res.status(400).json({ error: "Ogiltig chatt." });
    }
    const clean = messages.map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 12000)
    }));
    const answer = await askAI(
      clean,
      "Du är piXel, en hjälpsam, tydlig och vänlig AI-assistent. Svara på svenska om användaren skriver svenska."
    );
    res.json({ answer });
  } catch (e) {
    res.status(500).json({ error: e.message || "Något gick fel." });
  }
});

app.post("/api/humanize", async (req, res) => {
  try {
    const text = String(req.body.text || "").trim();
    if (!text || text.length > 12000) {
      return res.status(400).json({ error: "Skriv in en text (max 12 000 tecken)." });
    }
    const answer = await askAI(
      [{ role: "user", content: `Skriv om texten så att den låter mer naturlig, personlig och lättläst. Behåll betydelsen och fakta. Lägg inte till nya påståenden. Returnera bara den omskrivna texten:\n\n${text}` }],
      "Du är en varsam textredigerare. Gör språk naturligt utan att ändra innehållet."
    );
    res.json({ answer });
  } catch (e) {
    res.status(500).json({ error: e.message || "Kunde inte skriva om texten." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`piXel kör på http://localhost:${PORT}`));
const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize AI client with API key
const genAI = new GoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY});

// Get the model (use a valid one like "gemini-1.5")
const model = genAI.getGenerativeModel({ model: "gemini-1.5" });

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Message required" });

    // Call the correct method on the model
    const result = await model.generateContent(message);

    // Send back the AI reply
    res.json({
      reply: result.response?.text || "No response from AI",
    });
  } catch (err) {
    console.error("AI Error:", err);
    res.status(500).json({ error: "AI response failed" });
  }
});

module.exports = router;

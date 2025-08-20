const express = require("express");
const { generateSummaryFromFiles } = require("../services/ai.service");
const router = express.Router();

router.post("/generate-summary", async (req, res) => {
  const { fileContents } = req.body;

  if (!fileContents || !fileContents.length) {
    return res.status(400).json({ error: "No files provided" });
  }

  try {
    const summary = await generateSummaryFromFiles(fileContents);
    res.json({ summary });
  } catch (error) {
    console.error("❌ Gemini API error:", error?.response?.data || error.message);
    res.status(500).json({ error: "Gemini API failed", details: error?.response?.data || error.message });
  }
});

module.exports = router;

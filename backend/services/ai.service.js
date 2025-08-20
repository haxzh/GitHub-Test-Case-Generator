const { GoogleGenerativeAI } = require("@google/generative-ai");

function buildPromptFromContents(fileContentsArray) {
  const joined = fileContentsArray.join("\n\n");
  const MAX_INPUT_CHARS = 120000;
  const safe = joined.length > MAX_INPUT_CHARS
    ? joined.slice(0, MAX_INPUT_CHARS) + "\n\n[...truncated due to size...]"
    : joined;

  return `You're a test case generator AI.\nRead the following code and generate a summary of test cases (not code), in bullet points.\n\n--- BEGIN CODE ---\n${safe}\n--- END CODE ---`;
}

async function generateSummaryFromFiles(fileContentsArray) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY env var");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const prompt = buildPromptFromContents(fileContentsArray);

  // Try Pro first; if not available, fall back to Flash (free tier)
  const modelCandidates = ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.5-flash-8b"]; 
  let lastError = null;
  for (const modelName of modelCandidates) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const text = result?.response?.text?.() || "No summary returned.";
      return text;
    } catch (err) {
      lastError = err;
      // continue to next model
    }
  }

  // If we reach here, all models failed
  throw lastError || new Error("Gemini generation failed");
}

module.exports = { generateSummaryFromFiles };

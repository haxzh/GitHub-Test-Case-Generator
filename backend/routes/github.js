// const express = require("express");
// const passport = require("passport");
// const axios = require("axios");

// const router = express.Router();

// // GitHub Login
// router.get("/auth/github", passport.authenticate("github", { scope: ["repo"] }));

// // GitHub OAuth callback
// router.get(
//   "/auth/github/callback",
//   passport.authenticate("github", { failureRedirect: "/" }),
//   (req, res) => {
//     res.redirect("http://localhost:3000/dashboard");
//   }
// );

// // Get current user
// router.get("/user", (req, res) => {
//   res.json(req.user || null);
// });

// // Get user's repos
// router.get("/repos", async (req, res) => {
//   if (!req.user) return res.status(401).json({ error: "Unauthorized" });

//   try {
//     const response = await axios.get("https://api.github.com/user/repos", {
//       headers: { Authorization: `token ${req.user.accessToken}` },
//     });
//     res.json(response.data);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch repositories" });
//   }
// });

// // Get repo root contents
// router.get("/repos/:owner/:repo/contents", async (req, res) => {
//   if (!req.user) return res.status(401).json({ error: "Unauthorized" });

//   const { owner, repo } = req.params;
//   const token = req.user.accessToken;

//   try {
//     const url = `https://api.github.com/repos/${owner}/${repo}/contents`;
//     const response = await axios.get(url, {
//       headers: { Authorization: `token ${token}` },
//     });
//     res.json(response.data);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch content" });
//   }
// });

// // Get nested contents (wildcard path)
// router.get("/repos/:owner/:repo/contents/*", async (req, res) => {
//   if (!req.user) return res.status(401).json({ error: "Unauthorized" });

//   const { owner, repo } = req.params;
//   const path = req.params[0];
//   const token = req.user.accessToken;

//   try {
//     const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
//     const response = await axios.get(url, {
//       headers: { Authorization: `token ${token}` },
//     });
//     res.json(response.data);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch file content", details: error.message });
//   }
// });

// // Generate summary (Gemini API)
// // router.post("/generate-summary", async (req, res) => {
// //   const { fileContents } = req.body;
// //   if (!fileContents || !fileContents.length) {
// //     return res.status(400).json({ error: "No files provided" });
// //   }

// //   const prompt = `
// // You're a test case generator AI. 
// // Read the following code and generate a summary of test cases (not code), in bullet points.

// // --- BEGIN CODE ---
// // ${fileContents.join("\n\n")}
// // --- END CODE ---
// // `;

// //   try {
// //     const response = await axios.post(
// //       "https://generativelanguage.googleapis.com/v1/models/gemini-2.0:generateContent?key=" +
// //         process.env.GEMINI_API_KEY,
// //       { contents: [{ parts: [{ text: prompt }] }] }
// //     );

// //     const text = response.data.candidates[0].content.parts[0].text;
// //     res.json({ summary: text });
// //   } catch (error) {
// //     console.error("Gemini error:", error?.response?.data || error.message);
// //     res.status(500).json({ error: "Gemini API failed" });
// //   }
// // });


// router.post("/generate-summary", async (req, res) => {
//   const { fileContents } = req.body;
//   if (!fileContents || !fileContents.length) {
//     return res.status(400).json({ error: "No files provided" });
//   }

//   const prompt = `
// You're a test case generator AI. 
// Read the following code and generate a summary of test cases (not code), in bullet points.

// --- BEGIN CODE ---
// ${fileContents.join("\n\n")}
// --- END CODE ---
// `;

//   try {
//     const response = await axios.post(
//       "https://generativelanguage.googleapis.com/v1/models/gemini-2.0:generateContent?key=" +
//         process.env.GEMINI_API_KEY,
//       { contents: [{ parts: [{ text: prompt }] }] }
//     );

//     const text = response.data.candidates[0].content.parts[0].text;
//     res.json({ summary: text });
//   } catch (error) {
//     console.error("Gemini error:", error?.response?.data || error.message, error?.response?.status);
//     res.status(500).json({ error: "Gemini API failed", details: error?.response?.data || error.message });
//   }
// });

// module.exports = router;







const express = require("express");
const passport = require("passport");
const axios = require("axios");

const router = express.Router();

// GitHub Login
router.get("/auth/github", passport.authenticate("github", { scope: ["repo"] }));

// GitHub OAuth callback
router.get(
  "/auth/github/callback",
  passport.authenticate("github", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("http://localhost:3000/dashboard");
  }
);

// Get current user
router.get("/user", (req, res) => {
  res.json(req.user || null);
});

// Get user's repos
router.get("/repos", async (req, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthorized" });

  try {
    const response = await axios.get("https://api.github.com/user/repos", {
      headers: { Authorization: `token ${req.user.accessToken}` },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch repositories" });
  }
});

// Get repo root contents
router.get("/repos/:owner/:repo/contents", async (req, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthorized" });

  const { owner, repo } = req.params;
  const token = req.user.accessToken;

  try {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents`;
    const response = await axios.get(url, {
      headers: { Authorization: `token ${token}` },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch content" });
  }
});

// Get nested contents (wildcard path)
router.get("/repos/:owner/:repo/contents/*", async (req, res) => {
  if (!req.user) return res.status(401).json({ error: "Unauthorized" });

  const { owner, repo } = req.params;
  const path = req.params[0];
  const token = req.user.accessToken;

  try {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
    const response = await axios.get(url, {
      headers: { Authorization: `token ${token}` },
    });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch file content", details: error.message });
  }
});

// Generate summary (Gemini API)
router.post("/generate-summary", async (req, res) => {
  const { fileContents } = req.body;
  if (!fileContents || !fileContents.length) {
    return res.status(400).json({ error: "No files provided" });
  }

  const prompt = `
You're a test case generator AI. 
Read the following code and generate a summary of test cases (not code), in bullet points.

--- BEGIN CODE ---
${fileContents.join("\n\n")}
--- END CODE ---
`;

  try {
    // Use Gemini 1.5 Pro endpoint (recommended, more stable)
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      { contents: [{ parts: [{ text: prompt }] }] },
      { headers: { "Content-Type": "application/json" } }
    );

    // Defensive: check for summary in both Gemini 1.5 and 2.0 response formats
    let text = "";
    if (response.data.candidates?.[0]?.content?.parts?.[0]?.text) {
      text = response.data.candidates[0].content.parts[0].text;
    } else if (response.data.summary) {
      text = response.data.summary;
    } else {
      text = "No summary returned.";
    }
    res.json({ summary: text });
  } catch (error) {
    console.error("Gemini error:", error?.response?.data || error.message, error?.response?.status);
    res.status(500).json({ error: "Gemini API failed", details: error?.response?.data || error.message });
  }
});

module.exports = router;
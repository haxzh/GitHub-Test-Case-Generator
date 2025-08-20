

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

// generate-summary is handled in routes/summary.js using services/ai.service

module.exports = router;
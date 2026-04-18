const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running");
});

// In-memory storage (fast MVP)
let users = {};
let scores = {};

// ✅ Signup
app.post("/signup", (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username required" });
  }

  users[username] = { charity: "Red Cross" };
  scores[username] = [];

  res.json({ message: "User created successfully" });
});

// ✅ Add Score (only last 5)
app.post("/add-score", (req, res) => {
  const { username, score } = req.body;

  if (!username || score == null) {
    return res.status(400).json({ error: "Invalid input" });
  }

  if (!scores[username]) {
    scores[username] = [];
  }

  // Add new score at beginning
  scores[username].unshift(score);

  // Keep only last 5 scores
  if (scores[username].length > 5) {
    scores[username].pop();
  }

  res.json(scores[username]);
});

// ✅ Draw system
app.get("/draw", (req, res) => {
  const draw = Array.from({ length: 5 }, () =>
    Math.floor(Math.random() * 45) + 1
  );

  res.json(draw);
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
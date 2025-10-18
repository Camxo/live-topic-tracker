const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fetch = require("node-fetch");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("🚀 Backend is running. Use POST /api/tweets to fetch data.");
});

app.post("/api/tweets", async (req, res) => {
  const query = req.body.query || "AI";

  try {
    const response = await fetch(
      "https://data.gopher-ai.com/api/v1/search/live",
      {
        method: "POST",
        headers: {
          Authorization:
            "Bearer cbBIt2vRBr8KLAvVKJq76xQzwhHEiuegC6xwdXVsgJNJuvYG",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "twitter",
          arguments: {
            type: "searchbyquery",
            query: query,
            max_results: 10,
          },
        }),
      }
    );

    const data = await response.json();
    console.log("API response:", data);
    console.log("Received data:", data);
    console.log("Keys:", Object.keys(data));
    res.json(data);
  } catch (error) {
    console.error("Error fetching tweets:", error);
    res.status(500).json({ error: "Failed to fetch tweets" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

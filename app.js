#!/usr/bin/env node

const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

// Use node-fetch dynamically so it works in older Node versions
const fetch = (...args) =>
  import("node-fetch").then(({ default: f }) => f(...args));

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/proxy", async (req, res) => {
  const { serverUrl, username, password, endpoint, queryParams } = req.body;

  if (!serverUrl || !username || !password || !endpoint) {
    return res.status(400).json({ error: "Missing parameters" });
  }

  try {
    // Build URL
    let url = serverUrl + endpoint;

    // Append any query params
    if (queryParams) {
      const qs = new URLSearchParams(queryParams).toString();
      url += (url.includes("?") ? "&" : "?") + qs;
    }

    const response = await fetch(url, {
      headers: {
        "Authorization":
          "Basic " +
          Buffer.from(username + ":" + password).toString("base64"),
        "Accept": "application/json"
      }
    });

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      res.status(response.status).json(data);
    } else {
      // fallback to raw text if not JSON
      const txt = await response.text();
      res.status(response.status).send(txt);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Cerbos Policy Viewer running at http://localhost:${PORT}`);
});

import express from "express";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";
import Database from "better-sqlite3";

dotenv.config();

const db = new Database("database.sqlite");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS agents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    prompt TEXT,
    model TEXT DEFAULT 'gemini-3-flash-preview',
    status TEXT DEFAULT 'active',
    instance_name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  const EVOLUTION_API_URL = process.env.EVOLUTION_API_URL;
  const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY;

  // Agents API
  app.get("/api/agents", (req, res) => {
    const agents = db.prepare("SELECT * FROM agents ORDER BY created_at DESC").all();
    res.json(agents);
  });

  app.post("/api/agents", (req, res) => {
    const { name, prompt, model, instance_name } = req.body;
    const info = db.prepare("INSERT INTO agents (name, prompt, model, instance_name) VALUES (?, ?, ?, ?)").run(name, prompt, model, instance_name);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/agents/:id", (req, res) => {
    const { name, prompt, model, instance_name } = req.body;
    db.prepare("UPDATE agents SET name = ?, prompt = ?, model = ?, instance_name = ? WHERE id = ?").run(name, prompt, model, instance_name, req.params.id);
    res.json({ success: true });
  });

  app.patch("/api/agents/:id/status", (req, res) => {
    const { status } = req.body;
    db.prepare("UPDATE agents SET status = ? WHERE id = ?").run(status, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/agents/:id", (req, res) => {
    db.prepare("DELETE FROM agents WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Evolution API Proxy Routes
  app.get("/api/evolution/instances", async (req, res) => {
    try {
      const response = await fetch(`${EVOLUTION_API_URL}/instance/fetchInstances`, {
        headers: { "apikey": EVOLUTION_API_KEY || "" }
      });
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch instances" });
    }
  });

  app.post("/api/evolution/instance/create", async (req, res) => {
    try {
      const response = await fetch(`${EVOLUTION_API_URL}/instance/create`, {
        method: "POST",
        headers: { 
          "apikey": EVOLUTION_API_KEY || "",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(req.body)
      });
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to create instance" });
    }
  });

  app.delete("/api/evolution/instance/delete/:name", async (req, res) => {
    try {
      const response = await fetch(`${EVOLUTION_API_URL}/instance/delete/${req.params.name}`, {
        method: "DELETE",
        headers: { "apikey": EVOLUTION_API_KEY || "" }
      });
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to delete instance" });
    }
  });

  app.get("/api/evolution/instance/connect/:name", async (req, res) => {
    try {
      const response = await fetch(`${EVOLUTION_API_URL}/instance/connect/${req.params.name}`, {
        headers: { "apikey": EVOLUTION_API_KEY || "" }
      });
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to connect instance" });
    }
  });

  app.delete("/api/evolution/instance/logout/:name", async (req, res) => {
    try {
      const response = await fetch(`${EVOLUTION_API_URL}/instance/logout/${req.params.name}`, {
        method: "DELETE",
        headers: { "apikey": EVOLUTION_API_KEY || "" }
      });
      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to logout instance" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

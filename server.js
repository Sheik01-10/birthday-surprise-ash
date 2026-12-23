import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { MongoClient } from "mongodb";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "haseena_birthday";
const COLLECTION_NAME = "responses";

app.use(cors());
app.use(express.json());

let client;
let db;

async function getDb() {
  if (db) return db;
  client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db(DB_NAME);
  return db;
}

app.get("/api/health", async (_req, res) => {
  try {
    const database = await getDb();
    await database.command({ ping: 1 });
    res.json({ ok: true, database: DB_NAME, collection: COLLECTION_NAME });
  } catch (error) {
    console.error("MongoDB health check failed:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.post("/api/responses", async (req, res) => {
  try {
    const { type, answer, details = "" } = req.body || {};

    if (!type || typeof answer !== "string" || !answer.trim()) {
      return res.status(400).json({
        ok: false,
        error: "Both 'type' and 'answer' are required."
      });
    }

    const database = await getDb();
    const result = await database.collection(COLLECTION_NAME).insertOne({
      type: String(type),
      answer: answer.trim(),
      details: typeof details === "string" ? details.trim() : String(details),
      createdAt: new Date()
    });

    res.status(201).json({ ok: true, id: result.insertedId });
  } catch (error) {
    console.error("MongoDB save error:", error);
    res.status(500).json({ ok: false, error: "Failed to save response to MongoDB." });
  }
});

app.get("/api/responses", async (_req, res) => {
  try {
    const database = await getDb();
    const responses = await database
      .collection(COLLECTION_NAME)
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json({ ok: true, count: responses.length, responses });
  } catch (error) {
    console.error("MongoDB fetch error:", error);
    res.status(500).json({ ok: false, error: "Failed to fetch responses from MongoDB." });
  }
});

const distPath = path.join(__dirname, "dist");
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  getDb()
    .then(() => console.log(`Connected to MongoDB (${DB_NAME}.${COLLECTION_NAME})`))
    .catch((err) =>
      console.error(
        "Initial MongoDB connection failed. Make sure MongoDB is running or check MONGODB_URI in .env:",
        err.message
      )
    );
});

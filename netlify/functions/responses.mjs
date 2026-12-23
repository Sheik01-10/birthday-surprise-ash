import { MongoClient } from "mongodb";

const DB_NAME = process.env.DB_NAME || "haseena_birthday";
const COLLECTION_NAME = "responses";

let cachedClient = null;

async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set on Netlify.");
  }

  if (!cachedClient) {
    cachedClient = new MongoClient(uri);
    await cachedClient.connect();
  }

  return cachedClient.db(DB_NAME);
}

export default async (req) => {
  const headers = {
    "Content-Type": "application/json"
  };

  try {
    if (req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      const { type, answer, details = "" } = body;

      if (!type || typeof answer !== "string" || !answer.trim()) {
        return new Response(
          JSON.stringify({ ok: false, error: "Both 'type' and 'answer' are required." }),
          { status: 400, headers }
        );
      }

      const db = await getDb();
      const result = await db.collection(COLLECTION_NAME).insertOne({
        type: String(type),
        answer: answer.trim(),
        details: typeof details === "string" ? details.trim() : String(details),
        createdAt: new Date()
      });

      return new Response(
        JSON.stringify({ ok: true, id: result.insertedId }),
        { status: 201, headers }
      );
    }

    if (req.method === "GET") {
      const db = await getDb();
      const responses = await db
        .collection(COLLECTION_NAME)
        .find({})
        .sort({ createdAt: -1 })
        .toArray();

      return new Response(
        JSON.stringify({ ok: true, count: responses.length, responses }),
        { status: 200, headers }
      );
    }

    return new Response(
      JSON.stringify({ ok: false, error: "Method not allowed" }),
      { status: 405, headers }
    );
  } catch (error) {
    console.error("Netlify function MongoDB error:", error);
    return new Response(
      JSON.stringify({ ok: false, error: error.message || "Database error" }),
      { status: 500, headers }
    );
  }
};

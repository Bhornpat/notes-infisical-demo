import { Router } from "express";
import { getDb } from "../config/db.js";
import { getSecretByName } from "../config/infisical.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const db = await getDb();
    const result = await db.query(
      "SELECT id, title, content, created_at FROM notes ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const apiKey = await getSecretByName("THIRD_PARTY_API_KEY");
    const jwtSecret = await getSecretByName("JWT_SECRET");

    const db = await getDb();
    const { title, content } = req.body;

    const result = await db.query(
      "INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );

    res.status(201).json({
      note: result.rows[0],
      demo: {
        apiKeyLoaded: !!apiKey,
        jwtSecretLoaded: !!jwtSecret
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
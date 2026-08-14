import express from "express";
import { pool } from "../db.js";

const router = express.Router();

router.post("/entry", async (req, res) => {
  const { emotion, intensity, note } = req.body;

  if (!emotion || !intensity) {
    return res.status(400).json({
      error: "Emotion and intensity are required",
    });
  }

  const result = await pool.query(
    "INSERT INTO entries (emotion, intensity, note) VALUES ($1,$2,$3) RETURNING *",
    [emotion, intensity, note]
  );

  res.json(result.rows[0]);
});

router.get("/entries", async (req, res) => {
  console.log("Query:", req.query);

  const { emotion } = req.query;

  let query = "SELECT * FROM entries";
  let values = [];

  if (emotion) {
    query += " WHERE emotion = $1";
    values.push(emotion);
  }

  query += " ORDER BY created_at DESC";

  const result = await pool.query(query, values);
  res.json(result.rows);
});

router.delete("/entry/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM entries WHERE id = $1", [id]);

  res.json({ message: "Entry deleted" });
});


export default router;
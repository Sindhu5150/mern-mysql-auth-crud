const express = require("express");
const router = express.Router();
const db = require("../config/db");
const auth = require("../middleware/authMiddleware");


// ---------------- GET ALL ITEMS ----------------
router.get("/", auth, (req, res) => {
  db.query(
    "SELECT * FROM items WHERE user_id = ?",
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});


// ---------------- GET STATS ----------------
router.get("/stats", auth, (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT 
      COUNT(*) AS total,
      SUM(status = 'active') AS active,
      SUM(status = 'pending') AS pending,
      SUM(status = 'completed') AS completed
    FROM items
    WHERE user_id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
});


// ---------------- CREATE ITEM ----------------
router.post("/", auth, (req, res) => {
  const { title, status } = req.body;

  db.query(
    "INSERT INTO items (title, status, user_id) VALUES (?, ?, ?)",
    [title, status, req.user.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Item created" });
    }
  );
});


// ---------------- UPDATE ITEM ----------------
router.put("/:id", auth, (req, res) => {
  const { title, status } = req.body;

  db.query(
    "UPDATE items SET title = ?, status = ? WHERE id = ? AND user_id = ?",
    [title, status, req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Item updated successfully" });
    }
  );
});


// ---------------- DELETE ITEM ----------------
router.delete("/:id", auth, (req, res) => {
  db.query(
    "DELETE FROM items WHERE id = ? AND user_id = ?",
    [req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Item deleted" });
    }
  );
});

module.exports = router;
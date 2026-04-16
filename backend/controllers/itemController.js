const db = require('../config/db');

exports.createItem = async (req, res) => {
  const { title, description } = req.body;

  try {
    await db.execute(
      'INSERT INTO items (user_id, title, description) VALUES (?, ?, ?)',
      [req.user.id, title, description]
    );

    res.json({ message: 'Item created' });
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getItems = async (req, res) => {
  try {
    const [items] = await db.execute(
      'SELECT * FROM items WHERE user_id = ?',
      [req.user.id]
    );

    res.json(items);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.updateItem = async (req, res) => {
  const { title, description, status } = req.body;

  try {
    await db.execute(
      'UPDATE items SET title=?, description=?, status=? WHERE id=? AND user_id=?',
      [title, description, status, req.params.id, req.user.id]
    );

    res.json({ message: 'Item updated' });
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.deleteItem = async (req, res) => {
  try {
    await db.execute(
      'DELETE FROM items WHERE id=? AND user_id=?',
      [req.params.id, req.user.id]
    );

    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json(err);
  }
};
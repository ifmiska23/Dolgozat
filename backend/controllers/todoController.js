const db = require('../config/db');

exports.getAllTodos = (req, res) => {
  db.query('SELECT * FROM todos', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Belső szerverhiba' });
    }
    res.status(200).json(results);
  });
};

exports.getTodoById = (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM todos WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Belső szerverhiba' });
    if (results.length === 0) {
      return res.status(404).json({ error: 'A teendő nem található' });
    }
    res.status(200).json(results[0]);
  });
};

exports.createTodo = (req, res) => {
  const { title, description, priority } = req.body;
  if (!title) {
    return res.status(400).json({
      error: 'Hiányos adatok (title megadása kötelező)'
    });
  }
  const sql = 'INSERT INTO todos (title, description, priority) VALUES (?, ?, ?)';
  db.query(sql, [title, description || null, priority || 'középső'], (err, result) => {
    if (err) return res.status(500).json({ error: 'Belső szerverhiba' });
    const newTodo = {
      id: result.insertId,
      title,
      description,
      priority: priority || 'középső'
    };
    res.status(201).json(newTodo);
  });
};

exports.updateTodo = (req, res) => {
  const id = req.params.id;
  const { priority } = req.body;
  const sql = 'UPDATE todos SET priority = ? WHERE id = ?';
  db.query(sql, [priority, id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Belső szerverhiba' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Nincs ilyen teendő' });
    }
    db.query('SELECT * FROM todos WHERE id = ?', [id], (err2, results) => {
      if (err2) return res.status(500).json({ error: 'Belső szerverhiba' });
      res.status(200).json(results[0]);
    });
  });
};

exports.deleteTodo = (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM todos WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Belső szerverhiba' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Nincs ilyen teendő' });
    }
    res.status(200).json({ message: 'Sikeres törlés' });
  });
};
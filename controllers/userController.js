import { db } from "../config/db.js";

// Get all users
export const getAllUsers = (req, res) => {
  db.query("SELECT id, name, email, role FROM users", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// Get user by id
export const getUserById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT id, name, email, role FROM users WHERE id=?", [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
};

// Create user
export const createUser = (req, res) => {
  const { name, email, role, password } = req.body;
  db.query("INSERT INTO users (name,email,role,password) VALUES (?,?,?,?)",
    [name,email,role,password], (err, results) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User created", id: results.insertId });
    });
};

// Update user
export const updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email, role, password } = req.body;
  db.query("UPDATE users SET name=?, email=?, role=?, password=? WHERE id=?",
    [name,email,role,password,id], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User updated" });
    });
};

// Delete user
export const deleteUser = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM users WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User deleted" });
  });
};

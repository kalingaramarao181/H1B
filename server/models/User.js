const db = require("../config/db");

exports.create = async (data) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email, role) VALUES (?, ?, ?)",
    [data.name, data.email, data.role || "candidate"]
  );
  return result;
};

exports.findOne = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows[0] || null;
};

exports.findByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows;
};

exports.getAll = async () => {
  const [rows] = await db.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC"
  );
  return rows;
};
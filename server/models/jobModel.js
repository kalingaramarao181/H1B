const db = require("../config/db");

exports.create = async (data) => {
  const [result] = await db.query(
    `INSERT INTO jobs 
    (title, description, skills, experience, location, visa_type, status, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.title,
      data.description,
      data.skills,
      data.experience,
      data.location,
      data.visa_type,
      data.status || "active",
      data.created_by
    ]
  );
  return result;
};

exports.getAll = async () => {
  const [rows] = await db.query(
    "SELECT * FROM jobs ORDER BY created_at DESC"
  );
  return rows;
};

exports.getById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM jobs WHERE id = ?",
    [id]
  );
  return rows[0];
};

exports.update = async (id, data) => {
  await db.query(
    `UPDATE jobs SET title=?, description=?, skills=?, experience=?, location=?, visa_type=?, status=? WHERE id=?`,
    [
      data.title,
      data.description,
      data.skills,
      data.experience,
      data.location,
      data.visa_type,
      data.status,
      id
    ]
  );
};

exports.delete = async (id) => {
  await db.query("DELETE FROM jobs WHERE id = ?", [id]);
};
const db = require("../config/db");

exports.create = async (data) => {
  const [result] = await db.query(
    `INSERT INTO applications 
    (job_id, candidate_id, resume_path, status)
    VALUES (?, ?, ?, ?)`,
    [
      data.job_id,
      data.candidate_id,
      data.resume_path,
      "applied"
    ]
  );
  return result;
};

exports.getAll = async () => {
  const [rows] = await db.query(
    `SELECT 
      a.id,
      u.name AS candidate_name,
      u.email,
      j.title AS job_title,
      a.resume_path,
      a.status,
      a.applied_at
    FROM applications a
    JOIN users u ON a.candidate_id = u.id
    JOIN jobs j ON a.job_id = j.id
    ORDER BY a.applied_at DESC`
  );

  return rows;
};
exports.getApplications = async () => {
  const [rows] = await db.query(`
    SELECT 
      a.id,
      a.job_id,
      a.candidate_id,
      a.resume_path,
      a.status,
      u.name AS candidate_name,
      u.email,
      j.title AS job_title,
      j.description AS job_description
    FROM applications a
    JOIN users u ON a.candidate_id = u.id
    JOIN jobs j ON a.job_id = j.id
    ORDER BY a.applied_at DESC
  `);

  return rows;
};
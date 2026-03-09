const db = require("../config/db");

exports.createInterview = async (data) => {
  const [result] = await db.query(
    `INSERT INTO interviews 
    (application_id, interview_date, interview_time, meeting_link, email_sent, status)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      data.application_id,
      data.interview_date,
      data.interview_time,
      data.meeting_link,
      1,
      "Scheduled"
    ]
  );
  return result;
};

exports.getAllInterviews = async () => {
  const [rows] = await db.query(`
    SELECT 
      i.id,
      a.id AS application_id,
      u.name AS candidate_name,
      j.title AS job_title,
      i.interview_date,
      i.interview_time,
      i.meeting_link,
      i.status
    FROM interviews i
    JOIN applications a ON i.application_id = a.id
    JOIN users u ON a.candidate_id = u.id
    JOIN jobs j ON a.job_id = j.id
    ORDER BY i.created_at DESC
  `);

  return rows;
};

exports.updateStatus = async (id, status) => {
  await db.query(
    "UPDATE interviews SET status=? WHERE id=?",
    [status, id]
  );
};


exports.deleteInterview = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM interviews WHERE id = ?",
      [id],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};
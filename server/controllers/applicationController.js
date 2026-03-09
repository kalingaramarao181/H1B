const Application = require("../models/applicationModel");
const User = require("../models/User");
const path = require("path");
const { extractResumeText } = require("../utils/resumeParser");

// ================= APPLY JOB =================
exports.applyJob = async (req, res) => {
  try {
    const { name, email, jobId } = req.body;

    if (!email || !jobId)
      return res.status(400).json({ message: "Email & Job ID required" });

    let user = await User.findByEmail(email);

    let candidateId;

    if (user.length === 0) {
      const result = await User.create({
        name,
        email,
        password: "",
        role: "candidate"
      });

      candidateId = result.insertId;
    } else {
      candidateId = user[0].id;
    }

    const resumePath = req.file
      ? `/uploads/${req.file.filename}`
      : null;

    const result = await Application.create({
      job_id: jobId,
      candidate_id: candidateId,
      resume_path: resumePath
    });

    res.status(201).json({
      message: "Application submitted",
      applicationId: result.insertId
    });

  } catch (error) {
    console.log(error);
    
    res.status(500).json({ error: error.message });
  }
};

// ================= GET ALL APPLICATIONS =================
exports.getAllApplications = async (req, res) => {
  try {
    const data = await Application.getApplications();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= GET RESUME TEXT =================
exports.getResumeText = async (req, res) => {
  try {
    const fileName = req.params.file;

    const filePath = path.join(
      __dirname,
      "..",
      "uploads",
      fileName
    );

    const text = await extractResumeText(filePath);

    res.json({ text });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Resume parsing failed" });
  }
};
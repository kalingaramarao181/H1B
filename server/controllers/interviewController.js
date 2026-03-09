const Interview = require("../models/interviewModel");
const nodemailer = require("nodemailer");
const {generateInterviewSheetHTML} = require("../templates/InterviewSheetTemplate");
const {sendHTMLEmail} = require("../config/mailer")

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.createInterview = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // DEBUG

    const {
      candidate_email,
      candidate_name,
      job_title,
      interview_date,
      interview_time,
      meeting_link,
    } = req.body;

    // Save interview
    await Interview.createInterview(req.body);

    // Generate HTML
    const htmlContent = generateInterviewSheetHTML({
      candidate_name,
      job_title,
      interview_date,
      interview_time,
      meeting_link,
    });

    // Send mail
    await sendHTMLEmail(
      candidate_email,
      `Interview Invitation - ${job_title}`,
      htmlContent
    );

    res.json({
      success: true,
      message: "Interview Scheduled & Email Sent Successfully"
    });

  } catch (error) {
    console.error("Interview Error:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.getInterviews = async (req, res) => {
  try {
    const data = await Interview.getAllInterviews();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateInterviewStatus = async (req, res) => {
  try {
    await Interview.updateStatus(req.params.id, req.body.status);
    res.json({ message: "Status Updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.deleteInterview = async (req, res) => {
  try {
    await Interview.deleteInterview(req.params.id);
    res.json({ message: "Interview Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
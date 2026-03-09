import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { createInterview } from "../api/interviewApi";
import "./styles/applicationDetails.css";

const ApplicationDetails = () => {
  const location = useLocation();
  const app = location.state;

  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);

  if (!app) return <div className="no-data">No Data Found</div>;

  const scheduleInterview = async () => {
    if (!date || !time) {
      alert("Please select date and time");
      return;
    }

    try {
      setLoading(true);

      const zoomLink = `https://zoom.us/j/${Date.now()}`;

      await createInterview({
        application_id: app.id,
        candidate_email: app.email,
        candidate_name: app.candidate_name,
        job_title: app.job_title,
        interview_date: date,
        interview_time: time,
        meeting_link: zoomLink,
      });

      alert("Interview Scheduled Successfully");
      setShowModal(false);
      setDate("");
      setTime("");
    } catch (error) {
      alert("Failed to schedule interview");
    } finally {
      setLoading(false);
    }
  };

  const getResumeUrl = () => {
    if (!app.resume_path) return "";

    if (app.resume_path.endsWith(".pdf")) {
      return `http://localhost:5000${app.resume_path}`;
    }

    // For DOCX or other formats
    return `https://docs.google.com/gview?url=http://localhost:5000${app.resume_path}&embedded=true`;
  };

  return (
    <div className="details-page">

      {/* 1️⃣ Candidate Details */}
      <div className="details-card">
        <h2>Candidate Details</h2>
        <div className="details-grid">
          <div><span>Name:</span> {app.candidate_name}</div>
          <div><span>Email:</span> {app.email}</div>
          <div><span>Job:</span> {app.job_title}</div>
          <div><span>Status:</span> {app.status}</div>
        </div>
      </div>

      {/* 2️⃣ Job Description */}
      <div className="job-description-section">
        <h3>Job Description</h3>
        <div className="job-description-box">
          {app.job_description}
        </div>
      </div>

      {/* 3️⃣ Resume Preview */}
      {app.resume_path && (
        <div className="resume-section">
          <h3>Resume Preview</h3>

          <div className="resume-container">
            <iframe
              src={getResumeUrl()}
              title="Resume Preview"
              className="resume-iframe"
            />
          </div>
        </div>
      )}

      {/* 4️⃣ Single Schedule Button */}
      <div className="schedule-wrapper">
        <button
          className="schedule-btn"
          onClick={() => setShowModal(true)}
        >
          Schedule Interview
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Schedule Interview</h3>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />

            <button
              className="modal-submit"
              onClick={scheduleInterview}
              disabled={loading}
            >
              {loading ? "Scheduling..." : "Submit"}
            </button>

            <button
              className="modal-cancel"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationDetails;
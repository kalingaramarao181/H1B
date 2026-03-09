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

  if (!app) return <div>No Data</div>;

  const scheduleInterview = async () => {
    if (!date || !time) {
      alert("Please select date and time");
      return;
    }

    try {
      const zoomLink = `https://zoom.us/j/${Date.now()}`;

      await createInterview({
        application_id: app.id,
        candidate_email: app.email,
        candidate_name: app.candidate_name,
        job_title: app.job_title,
        interview_date: date,
        interview_time: time,
        meeting_link: zoomLink
      });

      alert("Interview Scheduled Successfully");
      setShowModal(false);

    } catch (error) {
      alert("Failed to schedule interview");
    }
  };

  // 🔥 Detect file type
  const fileUrl = `http://localhost:5000${app.resume_path}`;
  const fileExtension = app.resume_path?.split(".").pop().toLowerCase();

  const renderResume = () => {
    if (!fileExtension) return null;

    // ✅ PDF
    if (fileExtension === "pdf") {
      return (
        <iframe
          src={fileUrl}
          title="Resume Preview"
          className="resume-iframe"
        />
      );
    }

    // ✅ DOC / DOCX
    if (fileExtension === "doc" || fileExtension === "docx") {
      return (
        <iframe
          src={`https://docs.google.com/gview?url=${fileUrl}&embedded=true`}
          title="Resume Preview"
          className="resume-iframe"
        />
      );
    }

    return <p>Unsupported file format</p>;
  };

  return (
    <div className="details-page">

      {/* Candidate Info */}
      <div className="details-card">
        <h2>Candidate Details</h2>
        <p><strong>Name:</strong> {app.candidate_name}</p>
        <p><strong>Email:</strong> {app.email}</p>
        <p><strong>Job:</strong> {app.job_title}</p>
        <p><strong>Status:</strong> {app.status}</p>
      </div>

      {/* Job Description */}
      <div className="job-description-section">
        <h3>Job Description</h3>
        <div className="job-description-box">
          {app.job_description}
        </div>
      </div>

      {/* Resume Preview */}
      {app.resume_path && (
        <div className="resume-section">
          <h3>Resume Preview</h3>
          <div className="resume-container">
            {renderResume()}
          </div>
        </div>
      )}

      {/* Schedule Button */}
      <button
        className="schedule-btn"
        onClick={() => setShowModal(true)}
      >
        Schedule Interview
      </button>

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

            <button onClick={scheduleInterview}>
              Submit
            </button>

            <button onClick={() => setShowModal(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default ApplicationDetails;
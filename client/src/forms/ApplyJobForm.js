import React, { useState, useRef } from "react";
import "./styles/applyJobForm.css";
import { applyForJob } from "../api/applicationApi";

const ApplyJobForm = ({ closePopup, jobId }) => {

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [resume, setResume] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (file && file.type === "application/pdf") {
      setResume(file);
    } else {
      alert("Please upload PDF file only");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload resume");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", fullName);
      formData.append("email", email);
      formData.append("jobId", jobId); // pass from parent
      formData.append("file", resume);

      const data = await applyForJob(formData);

      alert(data.message || "Application Submitted Successfully!");
      closePopup();

      // Reset
      setFullName("");
      setEmail("");
      setResume(null);

    } catch (error) {
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-form-container">
      <h2>Apply for This Position</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div
          className={`drag-drop-area ${dragActive ? "active" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
        >
          {resume ? (
            <div className="file-preview">
              <span>{resume.name}</span>
              <button
                type="button"
                className="remove-file"
                onClick={(e) => {
                  e.stopPropagation();
                  setResume(null);
                }}
              >
                ✕
              </button>
            </div>
          ) : (
            <p>Drag & Drop Resume (PDF) or Click to Upload</p>
          )}

          <input
            type="file"
            ref={fileInputRef}
            hidden
            accept="application/pdf"
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="apply-submit-btn" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
};

export default ApplyJobForm;
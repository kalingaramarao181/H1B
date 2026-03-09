import React, { useState } from "react";
import "./styles/InterviewForm.css";

const InterviewScheduleForm = ({ setOpenForm }) => {
  const [formData, setFormData] = useState({
    email: "",
    date: "",
    time: "",
    zoomLink: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Interview Scheduled:", formData);

    // Later connect API here

    alert("Interview Scheduled Successfully ✅");
    setOpenForm(null);
  };

  return (
    <div className="form-wrapper">
      <h2 className="form-title">Schedule Interview</h2>
      <p className="form-subtitle">
        Fill the details below to schedule the candidate interview.
      </p>

      <form onSubmit={handleSubmit} className="form-grid">

        <div className="form-group">
          <label>Interview Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Interview Time</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Zoom Meeting Link</label>
          <input
            type="url"
            name="zoomLink"
            placeholder="https://zoom.us/meeting-link"
            value={formData.zoomLink}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full-width">
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Interview instructions, panel details..."
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <div className="form-actions full-width">
          <button type="submit" className="submit-btn">
            Schedule Interview
          </button>
        </div>

      </form>
    </div>
  );
};

export default InterviewScheduleForm;
import React from "react";
import { updateInterviewStatus } from "../../api/interviewApi";

const CandidateDashboard = ({ interview }) => {

  const acceptInterview = async () => {
    await updateInterviewStatus(interview.id, "Accepted");
    alert("Interview Accepted");
  };

  return (
    <div>
      <h2>Your Interview</h2>
      <p>Date: {interview.interview_date}</p>
      <p>Time: {interview.interview_time}</p>

      <a href={interview.meeting_link} target="_blank">
        Join Zoom
      </a>

      <button onClick={acceptInterview}>
        Accept Interview
      </button>
    </div>
  );
};

export default CandidateDashboard;
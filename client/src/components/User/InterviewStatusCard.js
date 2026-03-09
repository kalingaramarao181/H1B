import "./styles/InterviewStatusCard.css";

const InterviewStatusCard = ({ user }) => {
  return (
    <div className="interview-status-card">
      <h3>Upcoming Interview</h3>
      <p>Status: <strong>{user.interviewStatus}</strong></p>
      <p>{user.nextInterview}</p>
      <button className="dashboard-btn">Join Zoom</button>
    </div>
  );
};

export default InterviewStatusCard;
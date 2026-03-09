const InterviewTimeline = () => {
  const steps = [
    "Application Submitted",
    "Shortlisted",
    "Interview Scheduled",
    "H1B Filing",
    "Approval"
  ];

  return (
    <div className="timeline-card">
      <h3>Application Progress</h3>
      <div className="timeline">
        {steps.map((step, index) => (
          <div key={index} className="timeline-step">
            <div className="circle"></div>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewTimeline;
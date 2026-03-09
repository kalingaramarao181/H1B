import React from "react";
import "./styles/process.css";

const steps = [
  "We Post Jobs",
  "You Apply",
  "We Review",
  "Interview Scheduling",
  "Candidate Selection",
  "H1B Form Submission",
];

const ProcessSection = () => {
  return (
    <section className="process" id="process">
      <h2>How Our H1B Process Works</h2>
      <div className="process-grid">
        {steps.map((step, index) => (
          <div key={index} className="process-card">
            <div className="step-number">{index + 1}</div>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;
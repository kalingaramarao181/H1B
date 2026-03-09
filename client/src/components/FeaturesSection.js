import React from "react";
import "./styles/features.css";

const FeaturesSection = () => {
  return (
    <section className="features">
      <h2>Why Choose BeeData</h2>
      <div className="features-grid">
        <div className="feature-card">
          <h3>Secure Login</h3>
          <p>Safe and protected candidate accounts.</p>
        </div>
        <div className="feature-card">
          <h3>Verified Jobs</h3>
          <p>Authentic and transparent job postings.</p>
        </div>
        <div className="feature-card">
          <h3>Application Tracking</h3>
          <p>Track your status in real time.</p>
        </div>
        <div className="feature-card">
          <h3>Automated Interviews</h3>
          <p>Easy interview scheduling and notifications.</p>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
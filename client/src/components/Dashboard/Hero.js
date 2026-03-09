import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFileAlt,
  FaClipboardList,
  FaCalendarCheck,
  FaWpforms,
} from "react-icons/fa";
import "./styles/Hero.css";

const Hero = ({activeSection, setActiveSection}) => {
  const navigate = useNavigate();
  const [active, setActive] = useState("applications");

  const buttons = [
    {
      id: "applications",
      icon: <FaFileAlt />,
      label: "Applications",
    },
    {
      id: "users",
      icon: <FaClipboardList />,
      label: "Users",
    },
    {
      id: "interviews",
      icon: <FaCalendarCheck />,
      label: "Interviews",
    },
    {
      id: "jobs",
      icon: <FaWpforms />,
      label: "Jobs",
    },
  ];

  const handleClick = (btn) => {
    setActive(btn.id);
    setActiveSection(btn.id);
    navigate(`/dashboard/${btn.id}`);
  };

  return (
    <div className="hero-container">
      <div className="hero-content">

        {/* LEFT GLASS */}
        <div className="hero-glass">
          <h1>
            Centralized H1B.
            <br />
            Case Management Dashboard.
          </h1>
          <p>
            Manage job postings, candidate applications, interview approvals,
            document collection, and USCIS submissions from a single secure system.
          </p>
          <button className="hero-btn">View Case Reports</button>
        </div>

        {/* RIGHT PROCESS */}
        <div className="hero-process">
          <h3>Process Flow Diagram</h3>

          <div className="process-wrapper">
            {buttons.map((btn) => (
              <div
                key={btn.id}
                className={`process-item ${
                  active === btn.id ? "active" : ""
                }`}
                onClick={() => handleClick(btn)}
              >
                <div className="icon">
                    {btn.icon}
                    {active !== btn.id && <p className="icon-label">{btn.label}</p>}
                    </div>

                {/* Floating white label */}
                {active === btn.id && (
                  <div className="active-label">
                    {btn.label}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
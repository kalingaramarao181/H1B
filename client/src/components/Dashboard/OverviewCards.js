import React from "react";
import {
  FaCloudUploadAlt,
  FaEnvelope,
  FaUserShield,
  FaUsers,
  FaBriefcase,
  FaCalendarCheck,
} from "react-icons/fa";
import "./styles/OverviewCards.css";

const OverviewCards = () => {
  const cards = [
    {
      title: "About the Platform",
      icon: <FaCloudUploadAlt />,
      desc: "Centralized digital workflow system"
    },
    {
      title: "Admin Capabilities",
      icon: <FaUserShield />,
      desc: "Manage users, jobs & access control"
    },
    {
      title: "Candidate Experience",
      icon: <FaUsers />,
      desc: "Easy apply & interview tracking"
    },
    {
      title: "Email Automation",
      icon: <FaEnvelope />,
      desc: "Automatic notification system"
    }
  ];

  return (
    <div className="overview-container">
      {cards.map((card, index) => (
        <div key={index} className="overview-card">
          <div className="overview-icon">{card.icon}</div>
          <h4>{card.title}</h4>
          <p>{card.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default OverviewCards;
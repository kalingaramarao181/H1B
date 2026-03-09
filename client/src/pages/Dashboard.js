import React, { useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./styles/Dashboard.css";

import Hero from "../components/Dashboard/Hero";
import OverviewCards from "../components/Dashboard/OverviewCards";
import Applications from "../components/Dashboard/Applications";
import Users from "../components/Dashboard/Users";
import Jobs from "../components/Dashboard/Jobs";
import Interviews from "../components/Dashboard/Interviews";
import OverviewSection from "../components/Dashboard/OverviewSection";

const Dashboard = () => {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("applications");

  return (
    <div className="dashboard-container">

      {/* HERO */}
      <Hero activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* OVERVIEW SECTION */}
      <div className="dashboard-overview-wrapper">
        <OverviewSection activeSection={activeSection} />
      </div>

      {/* ROUTED CONTENT */}
      <div className="dashboard-content">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Navigate to="applications" />} />
          <Route path="applications" element={<Applications />} />
          <Route path="users" element={<Users />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="interviews" element={<Interviews />} />
        </Routes>
      </div>

    </div>
  );
};

export default Dashboard;
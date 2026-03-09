import React from "react";
import DashboardHeader from "../components/User/DashboardHeader";
import StatsCards from "../components/User/StatsCards";
import InterviewTimeline from "../components/User/InterviewTimeline";
import JobsSection from "../components/User/JobsSection";
import H1BProgress from "../components/User/H1BProgress";
import "./styles/UserDashboard.css";

const UserDashboard = () => {
  const user = {
    name: "Rahul Kumar",
    visaType: "H1B",
  };

  return (
    <div className="user-dashboard-container">
      <DashboardHeader user={user} />
      <StatsCards />
      <InterviewTimeline />

      <div className="dashboard-flex">
        <JobsSection />
        <H1BProgress />
      </div>
    </div>
  );
};

export default UserDashboard;
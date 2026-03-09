import { FaBriefcase, FaClipboardCheck, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";

const StatsCards = () => {
  const stats = [
    { icon: <FaBriefcase />, title: "Jobs Applied", value: 8 },
    { icon: <FaClipboardCheck />, title: "Shortlisted", value: 3 },
    { icon: <FaCalendarAlt />, title: "Upcoming Interviews", value: 1 },
    { icon: <FaCheckCircle />, title: "Documents Uploaded", value: "75%" },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-icon">{stat.icon}</div>
          <h4>{stat.value}</h4>
          <p>{stat.title}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
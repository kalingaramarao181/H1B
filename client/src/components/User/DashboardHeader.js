import { FaUserCircle } from "react-icons/fa";

const DashboardHeader = ({ user }) => {
  return (
    <div className="dashboard-header">
      <div>
        <h2>Welcome back, {user.name} 👋</h2>
        <p>Visa Type: {user.visaType}</p>
      </div>

      <FaUserCircle className="profile-icon" />
    </div>
  );
};

export default DashboardHeader;
import "./styles/UserProfileCard.css";

const UserProfileCard = ({ user }) => {
  return (
    <div className="user-profile-card">
      <div>
        <h2>Hello, {user.name} 👋</h2>
        <p>Visa Type: {user.visaType}</p>
      </div>

      <div className="progress-circle">
        <span>{user.completion}%</span>
      </div>
    </div>
  );
};

export default UserProfileCard;
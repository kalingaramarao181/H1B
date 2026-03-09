import React from "react";

const ActionCard = ({ icon: Icon, title, onClick, description }) => {
  return (
    <div onClick={onClick} style={{cursor:"pointer"}} className="overview-card">
      <div className="overview-icon">
        <Icon />
      </div>
      <h4>{title}</h4>
      <p>{description}</p>

    </div>
  );
};

export default ActionCard;
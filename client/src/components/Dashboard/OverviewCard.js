import React from "react";

const OverviewCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="overview-card">
      <div className="overview-icon">
        <Icon />
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
};

export default OverviewCard;
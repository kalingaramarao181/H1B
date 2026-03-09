import React, { useState } from "react";
import "./styles/OverviewCards.css";
import OverviewCard from "./OverviewCard";
import ActionCard from "./ActionCard";
import { getOverviewData } from "./overviewData";
import FormView from "../../forms/FormView";


const OverviewSection = ({ activeSection }) => {
  const [openForm, setOpenForm] = useState(false);
  const cards = getOverviewData(activeSection, setOpenForm);

  


  return (
    <>
    <div className="overview-container">
      {cards.map((card, index) =>
        card.type === "action" ? (
          <ActionCard onClick={() => setOpenForm(card.formType)} key={index} {...card} />
        ) : (
          <OverviewCard key={index} {...card} />
        )
      )}
    </div>
    <FormView openForm={openForm} setOpenForm={setOpenForm} />
    </>
  );
};

export default OverviewSection;
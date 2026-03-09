import React, { useState } from "react";
import "./styles/navbar.css";
import FormView from "../forms/FormView";

const Navbar = () => {
    const [openForm, setOpenForm] = useState(null);
  
  return (
    <nav className="navbar">
      <div className="logo">BeeData H1B</div>
      <div className="nav-links">
        <a href="#process">Process</a>
        <a href="#jobs">Jobs</a>
        <button className="login-btn" onClick={() => setOpenForm("AuthForm")}>Login</button>
      </div>
      <FormView openForm={openForm} setOpenForm={setOpenForm} />
    </nav>
  );
};

export default Navbar;
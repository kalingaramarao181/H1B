import React, { useState } from "react";
import AdminLogin from "./auth/AdminLogin";
import OtpLogin from "./auth/OtpLogin";
import ResetPassword from "./auth/ResetPassword";
import "./styles/AuthForm.css";

const AuthForm = ({ setOpenForm }) => {
  const [role, setRole] = useState("user"); // user | admin
  const [view, setView] = useState("login"); // login | reset

  const onLoginSuccess = (userData) => {
    console.log(userData);
    
  }

  return (
    <div className="auth-wrapper">

      {view === "login" && (
        <>
          <h2 className="auth-title">
            Welcome
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="auth-select"
            >
              <option value="user">Login as User (OTP)</option>
              <option value="admin">Login as Admin</option>
            </select>
          </h2>

          {role === "admin" ? (
            <AdminLogin
              setOpenForm={setOpenForm}
              onLoginSuccess={onLoginSuccess}
            />
          ) : (
            <OtpLogin
              setOpenForm={setOpenForm}
              onLoginSuccess={onLoginSuccess}
            />
          )}

          <p
            className="auth-link"
            onClick={() => setView("reset")}
          >
            Forgot Password?
          </p>
        </>
      )}

      {view === "reset" && (
        <ResetPassword setView={setView} />
      )}

    </div>
  );
};

export default AuthForm;
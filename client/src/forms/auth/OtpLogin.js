import React, { useState } from "react";
import { sendOtp } from "../../api/authApi";
import OtpVerify from "./OtpVerify";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

const OtpLogin = ({ setOpenForm, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    

    try {
      const res = await sendOtp(email);
      Cookies.set("otpToken", res.data.token);
      setIsOtpSent(true);
      toast.success("OTP Sent");

    } catch (error) {
      console.log(error);
      
    } finally {
      setLoading(false);
    }

  };

  if (isOtpSent)
    return (
      <OtpVerify
        email={email}
        setOpenForm={setOpenForm}
        onLoginSuccess={onLoginSuccess}
      />
    );

  return (
    <form onSubmit={handleSendOtp} className="auth-form">
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button className="auth-btn">{loading ? (
          <span className="btn-loader"></span>
        ) : (
          "Get OTP"
        )}</button>
    </form>
  );
};

export default OtpLogin;
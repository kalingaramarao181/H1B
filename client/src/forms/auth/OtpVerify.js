import React, { useState } from "react";
import { verifyOtp } from "../../api/authApi";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const OtpVerify = ({ email, setOpenForm, onLoginSuccess }) => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleVerify = async () => {
    setLoading(true);

    try {
      const res = await verifyOtp(
        email,
        otp.join(""),
        Cookies.get("otpToken")
      );

      // ✅ Get token from backend response
      const { token, user } = res.data;

      // ✅ Store JWT token in cookies
      Cookies.set("authToken", token, {
        expires: 1, // 1 day
        secure: true,
        sameSite: "Strict",
      });

      // Optional: store user info
      Cookies.set("userData", JSON.stringify(user));

      // Update parent state
      onLoginSuccess(user);

      toast.success("Login Successful");

      // Close modal
      setOpenForm(null);

      // ✅ Redirect to /user page
      navigate("/user");

    } catch (error) {
      toast.error("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-wrapper">
      <p>Enter OTP</p>

      <div className="otp-container">
        {otp.map((val, index) => (
          <input
            key={index}
            maxLength="1"
            value={val}
            onChange={(e) => {
              const newOtp = [...otp];
              newOtp[index] = e.target.value.replace(/[^0-9]/g, "");
              setOtp(newOtp);

              // 🔥 Auto focus next input
              if (e.target.value && e.target.nextSibling) {
                e.target.nextSibling.focus();
              }
            }}
          />
        ))}
      </div>

      <button onClick={handleVerify} className="auth-btn">
        {loading ? (
          <span className="btn-loader"></span>
        ) : (
          "Verify & Login"
        )}
      </button>
    </div>
  );
};

export default OtpVerify;
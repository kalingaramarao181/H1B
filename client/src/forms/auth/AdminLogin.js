import React, { useState } from "react";
import { loginUser } from "../../api/authApi";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const AdminLogin = ({ setOpenForm, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    

    try {
      const res = await loginUser({ email, password });


      // ✅ Extract token and user from response
      const { token, user } = res.data;

      console.log(token, user);
      

      // ✅ Store JWT in cookies
      Cookies.set("adminToken", token, {
        expires: 1, // 1 day
        secure: true,
        sameSite: "Strict",
      });

      // Optional: store user info
      Cookies.set("adminData", JSON.stringify(user));

      // Update parent state
      onLoginSuccess(user);

      toast.success("Admin Login Successful");

      setOpenForm(null);

      // ✅ Redirect to Dashboard

    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    console.log("Clicked This");
    }

    finally {
      setLoading(false);
      navigate("/dashboard");

    console.log("Clicked This");

    }
  };

  return (
    <form onSubmit={handleLogin} className="auth-form">
      <input
        type="email"
        placeholder="Admin Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Admin Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button className="auth-btn">
        {loading ? <span className="btn-loader"></span> : "Login"}
      </button>
    </form>
  );
};

export default AdminLogin;
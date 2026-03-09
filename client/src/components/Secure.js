import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getResources } from "../api/authApi";

const Secure = () => {
  const token = Cookies.get("jwtToken");
  const location = useLocation();
  const [allowed, setAllowed] = useState(null);
  const [openForm, setOpenForm] = useState(null);

  useEffect(() => {
    const verifyAccess = async () => {

      if (!token) {
        setOpenForm("signin");
        setAllowed(false);
        return;
      }

      try {
        const decodedToken = jwtDecode(token);
        const currentTime = Date.now() / 1000;

        if (decodedToken.exp < currentTime) {
          alert("Session expired. Please log in again.");
          Cookies.remove("jwtToken");
          setOpenForm("signin");
          setAllowed(false);
          return;
        }

        const resources = await getResources();
        const allowedNames = new Set(
          resources.map((r) => r.name.toLowerCase())
        );

        const currentPath = location.pathname.toLowerCase();

        const routeToResource = {
          "/": "home",
          "/dashboard": "dashboard", // ✅ Added
          "/category/:categoryid": "category",
          "/adds": "car ads",
          "/ads/:adid": "ad details",
        };

        // ✅ Support nested dashboard routes
        const resourceName =
          currentPath.startsWith("/dashboard")
            ? "dashboard"
            : routeToResource[currentPath];

        if (resourceName && !allowedNames.has(resourceName)) {
          setAllowed(false);
        } else {
          setAllowed(true);
        }

      } catch (error) {
        console.error("Access verification failed:", error);
        Cookies.remove("jwtToken");
        setOpenForm("signin");
        setAllowed(false);
      }
    };

    verifyAccess();
  }, [token, location.pathname]);

  return (
    <>
      {allowed ? (
        <Outlet />
      ) : openForm === "signin" ? null : (
        <Navigate to="/" replace />
      )}
    </>
  );
};

export default Secure;
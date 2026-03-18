import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { verifyToken } from "../utils/api";
import LoadingSpinner from "./LoadingSpinner";

export default function ProtectedRoute({ children }) {
  // 3 possible states:
  // "checking" → still verifying token
  // "ok"       → token is valid, show the page
  // "fail"     → no token or expired, redirect to login
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    // No token at all → go to login immediately
    if (!token) {
      setStatus("fail");
      return;
    }

    // Token exists → verify with backend
    verifyToken()
      .then(() => setStatus("ok"))
      .catch(() => {
        localStorage.removeItem("adminToken");
        setStatus("fail");
      });
  }, []);

  if (status === "checking")
    return <LoadingSpinner message="Verifying session..." />;

  if (status === "fail")
    return <Navigate to="/admin/login" replace />;

  // Token is valid — show the protected page
  return children;
}
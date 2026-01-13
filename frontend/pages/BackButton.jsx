import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./BackButton.css";

export default function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  
  const hideOn = [
    "/",         
    "/login",
    // "/register",
    "/thankyou",
    "/exam",
  
  ];

  if (hideOn.includes(location.pathname)) return null;

  return (
    <button className="back-btn" onClick={() => navigate(-1)}>
      ⬅ Back
    </button>
  );
}

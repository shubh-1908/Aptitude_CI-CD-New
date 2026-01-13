import React from "react";
import "./Thankyou.css";
import { useNavigate } from "react-router-dom";

export default function Thankyou() {
  const navigate = useNavigate();

  return (
    <div className="thank-container">
      
      <lottie-player
        src="https://assets4.lottiefiles.com/packages/lf20_jbrw3hcz.json"
        background="transparent"
        speed="1"
        style={{ width: "220px", height: "220px" }}
        autoplay
      ></lottie-player>

      <h1 className="thank-title">🎉 Thank You!</h1>
      <p className="thank-msg">
        Your exam has been submitted successfully.
      </p>

      <button className="thank-btn" onClick={() => navigate("/")}>
        Go to Home
      </button>
    </div>
  );
}

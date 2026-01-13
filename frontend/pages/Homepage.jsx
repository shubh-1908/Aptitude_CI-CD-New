// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./HomePage.css";

// // USING THE UPLOADED FILE PATH AS THE IMAGE URL
// // Example online image (Unsplash) — replace with your hosted URL
// const BANNER_URL = "https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D.png";


// export default function HomePage() {
//   const navigate = useNavigate();

//   return (
//     <div className="home-wrapper">
//       <div className="top-tag">
//         <span className="tag-icon">🎓</span>
//         Powered by DreamsGuider
//       </div>

//       <div className="home-container">

//         <div className="left-box">
//           <h1 className="main-title">
//             Welcome to the <br />
//             <span className="highlight">Aptitude Test</span> Portal
//           </h1>

//           <p className="sub-text">
//             Prove your skills. Get hired by our company.
//           </p>

//           <div className="button-row">
//             <button className="start-btn" onClick={() => navigate("/login")}>
//               Start Exam
//             </button>

//             <button className="login-btn" onClick={() => navigate("/login")}>
//               Already Registered? Login
//             </button>
//           </div>

//           <div className="stats-row">
//             <div className="stat-item">
//               <h2>5000+</h2>
//               <p>Students Tested</p>
//             </div>

//             <div className="stat-item">
//               <h2>95%</h2>
//               <p>Success Rate</p>
//             </div>

//             <div className="stat-item">
//               <h2>50+</h2>
//               <p>Partner Companies</p>
//             </div>
//           </div>
//         </div>

//         <div className="right-box">
//           {/* use the local uploaded file path here */}
//           <img src={BANNER_URL} className="banner-img" alt="exam banner" />

//           <div className="duration-card">
//             <div className="duration-icon">🎓</div>
//             <div>
//               <p className="duration-title">Test Duration</p>
//               <p className="duration-time">30 Minutes</p>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }
import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./HomePage.css";

// Example image URL (replace any time)
const BANNER_URL =
  "https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D.png";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">

      {/* ⭐ ADMIN LOGIN — TOP RIGHT BUTTON */}
      <div className="admin-top-right">
        <Link to="/admin" className="admin-link-btn">
          Admin Login
        </Link>
      </div>

      {/* ⭐ SMALL TOP TAG */}
      <div className="top-tag">
        <span className="tag-icon">🎓</span>
        Powered by DreamsGuider
      </div>

      <div className="home-container">

        {/* ⭐ LEFT SIDE CONTENT */}
        <div className="left-box">

          <h1 className="main-title">
            Welcome to the <br />
            <span className="highlight">Aptitude Test</span> Portal
          </h1>

          <p className="sub-text">
            Prove your skills. Get hired by our company.
          </p>

          <div className="button-row">
            <button className="start-btn" onClick={() => navigate("/register")}>
              Start Exam
            </button>

            <button className="login-btn" onClick={() => navigate("/login")}>
              Already Registered? Login
            </button>
          </div>

          <div className="stats-row">
            <div className="stat-item">
              <h2>5000+</h2>
              <p>Students Tested</p>
            </div>

            <div className="stat-item">
              <h2>95%</h2>
              <p>Success Rate</p>
            </div>

            <div className="stat-item">
              <h2>50+</h2>
              <p>Partner Companies</p>
            </div>
          </div>
        </div>

        {/* ⭐ RIGHT SIDE BANNER */}
        <div className="right-box">
          <img src={BANNER_URL} className="banner-img" alt="exam banner" />

          {/* <div className="duration-card">
            <div className="duration-icon">🎓</div>
            <div>
              <p className="duration-title">Test Duration</p>
              <p className="duration-time">30 Minutes</p>
            </div>
          </div> */}
        </div>

      </div>
    </div>
  );
}

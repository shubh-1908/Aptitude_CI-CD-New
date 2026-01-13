

// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import axios from "axios";
// import "./login.css";

// const LoginPage = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       console.log("🔵LOGIN REQUEST SENDING:", {
//         email: form.email,
//         password: form.password,
//       });

//       const res = await axios.post("/api/auth/login", {
//         email: form.email,
//         password: form.password,
//       });

//       console.log("🟢 LOGIN RESPONSE RECEIVED:", res.data);

//       // Save token and role
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       // ⭐ SAVE STUDENT INFO (VERY IMPORTANT)
//       localStorage.setItem("studentId", res.data.user.id);
//       localStorage.setItem("studentName", res.data.user.name);
//       localStorage.setItem("studentEmail", res.data.user.email);

//       console.log("🟡 LOCAL STORAGE SAVED:", {
//         studentId: res.data.user.id,
//         studentName: res.data.user.name,
//         studentEmail: res.data.user.email
//       });

//       alert("Login Successful!");

//       if (res.data.role === "admin") {
//         navigate("/admin");
//       } else {
//         navigate("/exam");
//       }

//     } catch (err) {
//       console.error("❌ LOGIN ERROR:", err);
//       alert("Invalid Credentials!");
//     }
//   };

//   return (
//     <div className="container">
//       <h1>Login to Continue</h1>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           onChange={handleChange}
//           required
//         />

//         <button type="submit" className="btn">
//           Login
//         </button>
//       </form>

//       {/* <div style={{ marginTop: "20px" }}>
//         <Link to="/admin" className="admin-link">
//           Admin Login
//         </Link>
//       </div> */}
//     </div>
//   );
// };

// export default LoginPage;


// import React, { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import axios from "axios";
// import "./login.css";

// const LoginPage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [isAdminLogin, setIsAdminLogin] = useState(false);

//   useEffect(() => {
//     setIsAdminLogin(location.pathname === "/admin-login");
//   }, [location.pathname]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post(
//         "/api/auth/login",
//         form
//       );

//       if (isAdminLogin && res.data.role !== "admin") {
//         alert("Admin only login allowed");
//         return;
//       }

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);
//       localStorage.setItem("studentId", res.data.user.id);
//       localStorage.setItem("studentName", res.data.user.name);
//       localStorage.setItem("studentEmail", res.data.user.email);

//       if (res.data.role === "admin") {
//         navigate("/admin");
//       } else {
//         navigate("/exam");
//       }

//     } catch {
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <div className="container">
//       <h1>Login to Continue</h1>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           onChange={handleChange}
//           required
//         />

//         <button type="submit" className="btn">Login</button>
//       </form>
//     </div>
//   );
// };

// export default LoginPage;

import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./login.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  // ✅ ALWAYS RESET AUTH WHEN LOGIN PAGE OPENS
  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("studentId");
    localStorage.removeItem("studentName");
    localStorage.removeItem("studentEmail");

    setIsAdminLogin(location.pathname === "/admin-login");
  }, [location.pathname]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "/api/auth/login",
        {
          email: form.email.trim(),
          password: form.password.trim(),
        }
      );

      // ❌ Block student trying admin login
      if (isAdminLogin && res.data.role !== "admin") {
        alert("Admin login only!");
        return;
      }

      // ✅ Save auth
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("studentId", res.data.user.id);
      localStorage.setItem("studentName", res.data.user.name);
      localStorage.setItem("studentEmail", res.data.user.email);

      // ✅ Correct redirect
      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/exam");
      }

    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <h1>{isAdminLogin ? "Admin Login" : "Student Login"}</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder={isAdminLogin ? "Admin Email" : "Email"}
          required
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          onChange={handleChange}
        />

        <button type="submit" className="btn">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;

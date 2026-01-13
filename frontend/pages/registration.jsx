

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import "./registration.css";

// export default function RegisterPage() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await axios.post("/api/auth/register", {
//         name: form.name,
//         email: form.email,
//         password: form.password,
//         role: "student",
//       });

//       alert("Registration Successful!");
//       navigate("/exam");

//     } catch (err) {
//       alert("Registration Failed!");
//     }
//   };

//   return (
//     <div className="container">
//       <h1>Welcome to Aptitude Test Portal</h1>
//       <p>Register to begin your exam.</p>

//       <form onSubmit={handleSubmit}>
//         <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
//         <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
//         <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

//         <button type="submit" className="btn">Start Exam</button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./registration.css";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      // ⭐ 1) Register student
      const res = await axios.post("/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: "student",
      });

      // ⭐ 2) AUTO-LOGIN — save student details
      console.log("🟩 REGISTER SUCCESS:", res.data.user);

      localStorage.setItem("studentId", res.data.user.id);
      localStorage.setItem("studentName", res.data.user.name);
      localStorage.setItem("studentEmail", res.data.user.email);

      alert("Registration Successful!");

      // ⭐ 3) Redirect to exam
      navigate("/exam");

    } catch (err) {
      console.error("❌ REGISTER ERROR:", err);
      alert("Registration Failed!");
    }
  };

  return (
    <div className="container">
      <h1>Welcome to Aptitude Test Portal</h1>
      <p>Register to begin your exam.</p>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit" className="btn">Start Exam</button>
      </form>
    </div>
  );
}

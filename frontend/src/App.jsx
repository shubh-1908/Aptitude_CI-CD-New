// import { useNavigate, Routes, Route } from "react-router-dom";
// import { useState, useEffect } from "react";


// import HomePage from "../pages/Homepage.jsx";
// import LoginPage from "../pages/LoginPage.jsx";
// import ExamPage from "../pages/ExamPage.jsx";
// import ResultPage from "../pages/ResultPage.jsx";
// import RegisterPage from "../pages/registration.jsx";

// import AdminDashboard from "../pages/AdminDashboard.jsx";
// import Students from "../pages/student.jsx";
// import LiveCamera from "../pages/LiveCamera.jsx";
// import UploadQuestions from "../pages/UploadQuestions.jsx";
// import AdminWarnings from "../pages/AdminWarnings.jsx";
// import ThankYou from "../pages/thankyou.jsx";

// // ⭐ FIXED: Correct BackButton path
// import BackButton from "../pages/BackButton.jsx";

// const App = () => {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   // LOAD USER IF LOGGED IN
//   useEffect(() => {
//     const loggedUser = localStorage.getItem("user");
//     if (loggedUser) {
//       setUser(JSON.parse(loggedUser));
//     }
//   }, []);

//   // LOGIN → EXAM PAGE
//   const handleLogin = (userData) => {
//     localStorage.setItem("user", JSON.stringify(userData));
//     setUser(userData);
//     navigate("/exam");
//   };

//   // LOGOUT → HOME
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/");
//   };

//   return (
//     <>
//       {/* ⭐ UNIVERSAL BACK BUTTON */}
//       <BackButton />

//       <Routes>

//         {/* USER AREA */}
//         <Route path="/" element={<HomePage />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
//         <Route path="/exam" element={<ExamPage />} />
//         <Route path="/result" element={<ResultPage />} />
//         <Route path="/thankyou" element={<ThankYou />} />
        

//         {/* ADMIN AREA */}
//         <Route path="/admin" element={<AdminDashboard />}>

//           {/* ⭐ DEFAULT PAGE = STUDENTS */}
//           <Route index element={<Students />} />

//           <Route path="students" element={<Students />} />
//           <Route path="live-camera" element={<LiveCamera />} />
//           <Route path="upload-questions" element={<UploadQuestions />} />
//           <Route path="AdminWarnings" element={<AdminWarnings />} />
          
//         </Route>

//       </Routes>
//     </>
//   );
// };

// export default App;

import { useNavigate, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import HomePage from "../pages/Homepage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import ExamPage from "../pages/ExamPage.jsx";
import ResultPage from "../pages/ResultPage.jsx";
import RegisterPage from "../pages/registration.jsx";
import ThankYou from "../pages/thankyou.jsx";

import AdminDashboard from "../pages/AdminDashboard.jsx";
import Students from "../pages/student.jsx";
import LiveCamera from "../pages/LiveCamera.jsx";
import UploadQuestions from "../pages/UploadQuestions.jsx";
import AdminWarnings from "../pages/AdminWarnings.jsx";

import BackButton from "../pages/BackButton.jsx";
import AdminProtectedRoute from "./routes/AdminProtectedRoute.jsx";

const App = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    navigate("/exam");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <>
      <BackButton />

      <Routes>

        {/* USER AREA */}
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/admin-login" element={<LoginPage />} />
        <Route path="/exam" element={<ExamPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/thankyou" element={<ThankYou />} />

        {/* ADMIN AREA (PROTECTED) */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<Students />} />
          <Route path="students" element={<Students />} />
          <Route path="live-camera" element={<LiveCamera />} />
          <Route path="upload-questions" element={<UploadQuestions />} />
          <Route path="AdminWarnings" element={<AdminWarnings />} />
        </Route>

      </Routes>
    </>
  );
};

export default App;

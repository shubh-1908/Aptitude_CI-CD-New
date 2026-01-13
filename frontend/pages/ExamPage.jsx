
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./Exampage.css";
// import { useNavigate } from "react-router-dom";

// export default function ExamPage() {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [score, setScore] = useState(0);
//   const [submitted, setSubmitted] = useState(false);
//   const [warningCount, setWarningCount] = useState(0);

//   // ⭐ TIMER STATE
//   const [timeLeft, setTimeLeft] = useState(0);

//   const navigate = useNavigate();

//   // ⭐ GET TIMER FROM BACKEND
//   useEffect(() => {
//     axios.get("/api/exam/get-timer")
//       .then(res => {
//         const minutes = res.data.minutes;
//         setTimeLeft(minutes * 60); 
//       })
//       .catch(err => console.error("Timer error:", err));
//   }, []);

//   // ⭐ TIMER COUNTDOWN
//   useEffect(() => {
//     let interval;

//     axios.get("/api/exam/get-timer")
//       .then(res => {
//         const minutes = res.data.minutes;
//         setTimeLeft(minutes * 60);

//         interval = setInterval(() => {
//           setTimeLeft(prev => {
//             if (prev <= 1) {
//               clearInterval(interval);
//               handleSubmit(); 
//               return 0;
//             }
//             return prev - 1;
//           });
//         }, 1000);
//       });

//     return () => clearInterval(interval);
//   }, []);  

//   // ⭐ START EXAM + LOAD QUESTIONS
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");

//     axios.post("/api/student/start-exam", { user_id });

//     axios.get("/api/exam/questions")
//       .then((res) => {
//         // ⭐ PATCH 1 — Add chosen field
//         const q = res.data.map(q => ({
//           ...q,
//           chosen: null
//         }));
//         setQuestions(q);
//       });
//   }, []);

//   // ⭐ CHECK FORCE END EVERY 2 SECONDS
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");

//     const interval = setInterval(() => {
//       axios.get(`/api/student/check-force/${user_id}`)
//         .then(res => {
//           if (res.data.force == 1) {
//             alert("❌ Admin has forcefully ended your exam!");
//             handleSubmit();   // ensure score saving
//           }
//         })
//         .catch(err => console.error(err));
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   // ⭐ TAB SWITCH WARNING
//   useEffect(() => {
//     const handler = () => {
//       if (document.visibilityState === "hidden") {
//         setWarningCount(prev => {
//           const newCount = prev + 1;
//           alert(`⚠ You switched the tab! Warning ${newCount}/3`);

//           axios.post("/api/student/warning", {
//             user_id: localStorage.getItem("studentId"),
//             reason: "Tab Switch",
//           });

//           if (newCount >= 3) {
//             alert("❌ You switched the tab 3 times! Your exam is automatically submitted.");
//             handleSubmit();
//           }

//           return newCount;
//         });
//       }
//     };

//     document.addEventListener("visibilitychange", handler);
//     return () => document.removeEventListener("visibilitychange", handler);
//   }, []);

//   // ⭐ FINAL SUBMIT FIXED
//   const handleSubmit = async () => {
//     if (submitted) return;
//     setSubmitted(true);

//     // ⭐ PATCH 2 — Calculate REAL FINAL SCORE
//     let finalScore = 0;
//     questions.forEach(q => {
//       if (q.chosen === q.correct) {
//         finalScore++;
//       }
//     });

//     const user_id = localStorage.getItem("studentId");

//     await axios.post("/api/student/end-exam", { user_id });

//     await axios.post("/api/student/add", {
//       user_id,
//       score: finalScore,   // ⭐ fixed score!
//     });

//     navigate("/ThankYou");
//   };

//   // ⭐ NEXT QUESTION + save chosen answer
//   const nextQuestion = () => {
//     // ⭐ PATCH 3 — store answer
//     setQuestions(prev => {
//       const updated = [...prev];
//       updated[current].chosen = selected;
//       return updated;
//     });

//     if (selected === questions[current].correct) {
//       setScore(score + 1);
//     }

//     if (current < questions.length - 1) {
//       setCurrent(current + 1);
//       setSelected(null);
//     }
//   };

//   const prevQuestion = () => {
//     if (current > 0) {
//       setCurrent(current - 1);
//       setSelected(null);
//     }
//   };

//   if (!questions.length)
//     return <h2>Loading Questions...</h2>;

//   const formatTime = () => {
//     const m = Math.floor(timeLeft / 60);
//     const s = timeLeft % 60;
//     return `${m}:${s < 10 ? "0" + s : s}`;
//   };

//   return (
//     <div className="exam-container">

//       <h3 style={{ color: "red", marginBottom: "10px" }}>
//         ⏳ Time Left: {formatTime()}
//       </h3>

//       <h2>Question {current + 1}/{questions.length}</h2>

//       <p>{questions[current].question}</p>

//       <div className="options">
//         {questions[current].options.map((op, i) => (
//           <button
//             key={i}
//             className={`option-btn ${selected === op ? "selected" : ""}`}
//             onClick={() => setSelected(op)}
//           >
//             {op}
//           </button>
//         ))}
//       </div>

//       <div className="action-buttons">
//         <button className="nav-btn" onClick={prevQuestion} disabled={current === 0}>
//           ⬅ Previous
//         </button>

//         <button className="nav-btn" onClick={nextQuestion}>
//           Next ➡
//         </button>

//         <button className="finish-btn" onClick={handleSubmit}>
//           Finish Exam
//         </button>
//       </div>
//     </div>
//   );
// }
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./Exampage.css";
// import { useNavigate } from "react-router-dom";

// export default function ExamPage() {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [warningCount, setWarningCount] = useState(0);
//   const [submitted, setSubmitted] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(0);

//   const navigate = useNavigate();

//   // ⭐ FINAL SUBMIT
//   const handleSubmit = async () => {
//     if (submitted) return;
//     setSubmitted(true);

//     // ⭐ LAST ANSWER SAVE
//     const updated = [...questions];
//     if (updated[current]) {
//       updated[current].chosen = selected;
//     }

//     // ⭐ FINAL SCORE
//     let finalScore = 0;
//     updated.forEach(q => {
//       if (q.chosen === q.correct) finalScore++;
//     });

//     const user_id = localStorage.getItem("studentId");

//     await axios.post("/api/student/end-exam", { user_id });
//     await axios.post("/api/student/add", {
//       user_id,
//       score: finalScore,
//     });

//     navigate("/ThankYou");
//   };

//   // ⭐ TIMER
//   useEffect(() => {
//     axios
//       .get("/api/exam/get-timer")
//       .then((res) => setTimeLeft(res.data.minutes * 60));

//     const interval = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(interval);
//           handleSubmit(); // AUTO SUBMIT
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   // ⭐ LOAD QUESTIONS
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");
//     axios.post("/api/student/start-exam", { user_id });

//     axios.get("/api/exam/questions").then((res) => {
//       const q = res.data.map((q) => ({ ...q, chosen: null }));
//       setQuestions(q);
//     });
//   }, []);

//   // ⭐ FORCE END
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");

//     const interval = setInterval(() => {
//       axios
//         .get(`/api/student/check-force/${user_id}`)
//         .then((res) => {
//           if (res.data.force == 1) {
//             alert("❌ Admin ended your exam!");
//             handleSubmit();
//           }
//         });
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   // ⭐ TAB WARNING
//   useEffect(() => {
//     const handler = () => {
//       if (document.visibilityState === "hidden") {
//         setWarningCount((prev) => {
//           const count = prev + 1;

//           alert(`⚠ Warning ${count}/3 - Do not switch tabs!`);

//           axios.post("/api/student/warning", {
//             user_id: localStorage.getItem("studentId"),
//             reason: "Tab Switch",
//           });

//           if (count >= 3) {
//             alert("❌ Exam auto-submitted due to 3 warnings!");
//             handleSubmit();
//           }

//           return count;
//         });
//       }
//     };

//     document.addEventListener("visibilitychange", handler);
//     return () => document.removeEventListener("visibilitychange", handler);
//   }, []);

//   // ⭐ NEXT
//   const nextQuestion = () => {
//     setQuestions((prev) => {
//       const updated = [...prev];
//       updated[current].chosen = selected;
//       return updated;
//     });

//     if (current < questions.length - 1) {
//       setCurrent(current + 1);
//       setSelected(null);
//     }
//   };

//   // ⭐ PREVIOUS
//   const prevQuestion = () => {
//     if (current > 0) {
//       setCurrent(current - 1);
//       setSelected(null);
//     }
//   };

//   if (!questions.length) return <h2>Loading Questions...</h2>;

//   const formatTime = () => {
//     const m = Math.floor(timeLeft / 60);
//     const s = timeLeft % 60;
//     return `${m}:${s < 10 ? "0" + s : s}`;
//   };

//   return (
//     <div className="exam-container">
//       <h3 style={{ color: "red" }}>⏳ Time Left: {formatTime()}</h3>

//       <h2>Question {current + 1}/{questions.length}</h2>

//       <p>{questions[current].question}</p>

//       <div className="options">
//         {questions[current].options.map((op, i) => (
//           <button
//             key={i}
//             className={`option-btn ${selected === op ? "selected" : ""}`}
//             onClick={() => {
//               setSelected(op);

//               // ⭐ IMPORTANT FIX — chosen update here also
//               setQuestions((prev) => {
//                 const updated = [...prev];
//                 updated[current].chosen = op;
//                 return updated;
//               });
//             }}
//           >
//             {op}
//           </button>
//         ))}
//       </div>

//       <div className="action-buttons">
//         <button
//           className="nav-btn"
//           onClick={prevQuestion}
//           disabled={current === 0}
//         >
//           ⬅ Previous
//         </button>

//         <button className="nav-btn" onClick={nextQuestion}>
//           Next ➡
//         </button>

//         <button className="finish-btn" onClick={handleSubmit}>
//           Finish Exam
//         </button>
//       </div>
//     </div>
//   );
// }
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./Exampage.css";
// import { useNavigate } from "react-router-dom";

// export default function ExamPage() {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [submitted, setSubmitted] = useState(false);
//   const [warningCount, setWarningCount] = useState(0);
//   const [timeLeft, setTimeLeft] = useState(0);

//   const navigate = useNavigate();

//   // ⭐ FINAL SUBMIT
//   const handleSubmit = async () => {
//     if (submitted) return;
//     setSubmitted(true);

//     // ⭐ SAVE LAST ANSWER
//     const updated = [...questions];
//     if (updated[current]) {
//       updated[current].chosen = selected;
//     }

//     // ⭐ FINAL SCORE CALCULATION
//     let finalScore = 0;
//     updated.forEach(q => {
//       if (q.chosen === q.correct) {
//         finalScore++;
//       }
//     });

//     const user_id = localStorage.getItem("studentId");

//     await axios.post("/api/student/end-exam", { user_id });
//     await axios.post("/api/student/add", {
//       user_id,
//       score: finalScore,
//     });

//     navigate("/ThankYou");
//   };

//   // ⭐ TIMER
//   useEffect(() => {
//     axios.get("/api/exam/get-timer")
//       .then(res => setTimeLeft(res.data.minutes * 60));

//     const interval = setInterval(() => {
//       setTimeLeft(prev => {
//         if (prev <= 1) {
//           clearInterval(interval);
//           handleSubmit();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   // ⭐ LOAD QUESTIONS
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");
//     axios.post("/api/student/start-exam", { user_id });

//     axios.get("/api/exam/questions")
//       .then(res => {
//         const q = res.data.map(q => ({
//           ...q,
//           chosen: null
//         }));
//         setQuestions(q);
//       });
//   }, []);

//   // ⭐ FORCE END
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");

//     const interval = setInterval(() => {
//       axios.get(`/api/student/check-force/${user_id}`)
//         .then(res => {
//           if (res.data.force == 1) {
//             alert("❌ Admin ended your exam!");
//             handleSubmit();
//           }
//         });
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   // ⭐ TAB WARNING
//   useEffect(() => {
//     const handler = () => {
//       if (document.visibilityState === "hidden") {
//         setWarningCount(prev => {
//           const n = prev + 1;

//           alert(`⚠ Tab Warning ${n}/3`);

//           axios.post("/api/student/warning", {
//             user_id: localStorage.getItem("studentId"),
//             reason: "Tab Switch",
//           });

//           if (n >= 3) {
//             alert("❌ Auto submitted!");
//             handleSubmit();
//           }

//           return n;
//         });
//       }
//     };

//     document.addEventListener("visibilitychange", handler);
//     return () => document.removeEventListener("visibilitychange", handler);
//   }, []);

//   // ⭐ NEXT QUESTION
//   const nextQuestion = () => {
//     setQuestions(prev => {
//       const updated = [...prev];
//       updated[current].chosen = selected;
//       return updated;
//     });

//     if (current < questions.length - 1) {
//       setCurrent(current + 1);
//       setSelected(null);
//     }
//   };

//   // ⭐ PREVIOUS QUESTION
//   const prevQuestion = () => {
//     if (current > 0) {
//       setCurrent(current - 1);
//       setSelected(null);
//     }
//   };

//   if (!questions.length) return <h2>Loading...</h2>;

//   // ⭐ TIMER FORMAT
//   const formatTime = () => {
//     const m = Math.floor(timeLeft / 60);
//     const s = timeLeft % 60;
//     return `${m}:${s < 10 ? "0" + s : s}`;
//   };

//   return (
//     <div className="exam-container">

//       <h3 style={{ color: "red" }}>⏳ Time Left: {formatTime()}</h3>

//       <h2>Question {current + 1}/{questions.length}</h2>

//       <p>{questions[current].question}</p>

//       <div className="options">
//         {questions[current].options.map((op, i) => (
//           <button
//             key={i}
//             className={`option-btn ${selected === op ? "selected" : ""}`}
//             onClick={() => {
//               setSelected(op);

//               // ⭐ THIS IS THE MAIN FIX
//               setQuestions(prev => {
//                 const updated = [...prev];
//                 updated[current].chosen = op;
//                 return updated;
//               });
//             }}
//           >
//             {op}
//           </button>
//         ))}
//       </div>

//       <div className="action-buttons">

//         <button
//           className="nav-btn"
//           onClick={prevQuestion}
//           disabled={current === 0}
//         >
//           ⬅ Previous
//         </button>

//         <button className="nav-btn" onClick={nextQuestion}>
//           Next ➡
//         </button>

//         <button className="finish-btn" onClick={handleSubmit}>
//           Finish Exam
//         </button>
//       </div>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./Exampage.css";
// import { useNavigate } from "react-router-dom";

// export default function ExamPage() {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [warningCount, setWarningCount] = useState(0);
//   const [submitted, setSubmitted] = useState(false);
//   const [timeLeft, setTimeLeft] = useState(0);

//   const navigate = useNavigate();

//   /* =====================================================
//         ⭐ AUTO SAVE SELECTED ANSWER
//   ===================================================== */
//   const autoSaveAnswer = () => {
//     setQuestions(prev => {
//       const updated = [...prev];
//       if (updated[current]) {
//         updated[current].chosen = selected;
//       }
//       return updated;
//     });
//   };

//   /* =====================================================
//         ⭐ FINAL SUBMIT (NO ERRORS)
//   ===================================================== */
//   const handleSubmit = async () => {
//     if (submitted) return;
//     setSubmitted(true);

//     // Save last answer
//     const updated = [...questions];
//     if (updated[current]) {
//       updated[current].chosen = selected;
//     }

//     // Final score calculation
//     let finalScore = 0;
//     updated.forEach(q => {
//       if (q.chosen === q.correct) finalScore++;
//     });

//     const user_id = localStorage.getItem("studentId");

//     await axios.post("/api/student/end-exam", { user_id });

//     await axios.post("/api/student/add", {
//       user_id,
//       score: finalScore,
//     });

//     navigate("/ThankYou");
//   };

//   /* =====================================================
//         ⭐ TIMER AUTO SUBMIT
//   ===================================================== */
//   useEffect(() => {
//     axios
//       .get("/api/exam/get-timer")
//       .then(res => setTimeLeft(res.data.minutes * 60));

//     const interval = setInterval(() => {
//       setTimeLeft(prev => {
//         if (prev <= 1) {
//           clearInterval(interval);

//           autoSaveAnswer();  // save answer
//           setTimeout(() => handleSubmit(), 50);

//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   /* =====================================================
//         ⭐ LOAD QUESTIONS
//   ===================================================== */
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");
//     axios.post("/api/student/start-exam", { user_id });

//     axios.get("/api/exam/questions").then(res => {
//       const q = res.data.map(q => ({ ...q, chosen: null }));
//       setQuestions(q);
//     });
//   }, []);

//   /* =====================================================
//         ⭐ FORCE END AUTO SUBMIT
//   ===================================================== */
//   useEffect(() => {
//     const user_id = localStorage.getItem("studentId");

//     const interval = setInterval(() => {
//       axios
//         .get(`/api/student/check-force/${user_id}`)
//         .then(res => {
//           if (res.data.force == 1) {
//             alert("❌ Admin ended your exam!");
//             autoSaveAnswer();
//             setTimeout(() => handleSubmit(), 50);
//           }
//         });
//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   /* =====================================================
//         ⭐ TAB SWITCH WARNING AUTO SUBMIT
//   ===================================================== */
//   useEffect(() => {
//     const handler = () => {
//       if (document.visibilityState === "hidden") {
//         setWarningCount(prev => {
//           const count = prev + 1;

//           alert(`⚠ Warning ${count}/3`);

//           axios.post("/api/student/warning", {
//             user_id: localStorage.getItem("studentId"),
//             reason: "Tab Switch",
//           });

//           if (count >= 3) {
//             alert("❌ Auto-submitted due to 3 warnings!");
//             autoSaveAnswer();
//             setTimeout(() => handleSubmit(), 50);
//           }

//           return count;
//         });
//       }
//     };

//     document.addEventListener("visibilitychange", handler);
//     return () => document.removeEventListener("visibilitychange", handler);
//   }, []);

//   /* =====================================================
//         ⭐ NEXT QUESTION
//   ===================================================== */
//   const nextQuestion = () => {
//     setQuestions(prev => {
//       const updated = [...prev];
//       updated[current].chosen = selected;
//       return updated;
//     });

//     if (current < questions.length - 1) {
//       setCurrent(current + 1);
//       setSelected(null);
//     }
//   };

//   /* =====================================================
//         ⭐ PREVIOUS
//   ===================================================== */
//   const prevQuestion = () => {
//     if (current > 0) {
//       setCurrent(current - 1);
//       setSelected(null);
//     }
//   };

//   if (!questions.length) return <h2>Loading Questions...</h2>;

//   const formatTime = () => {
//     const m = Math.floor(timeLeft / 60);
//     const s = timeLeft % 60;
//     return `${m}:${s < 10 ? "0" + s : s}`;
//   };

//   return (
//     <div className="exam-container">
//       <h3 style={{ color: "red" }}>⏳ Time Left: {formatTime()}</h3>

//       <h2>
//         Question {current + 1}/{questions.length}
//       </h2>

//       <p>{questions[current].question}</p>

//       <div className="options">
//         {questions[current].options.map((op, i) => (
//           <button
//             key={i}
//             className={`option-btn ${selected === op ? "selected" : ""}`}
//             onClick={() => {
//               setSelected(op);

//               setQuestions(prev => {
//                 const updated = [...prev];
//                 updated[current].chosen = op;
//                 return updated;
//               });
//             }}
//           >
//             {op}
//           </button>
//         ))}
//       </div>

//       <div className="action-buttons">
//         <button
//           className="nav-btn"
//           onClick={prevQuestion}
//           disabled={current === 0}
//         >
//           ⬅ Previous
//         </button>

//         <button className="nav-btn" onClick={nextQuestion}>
//           Next ➡
//         </button>

//         <button
//           className="finish-btn"
//           onClick={() => {
//             autoSaveAnswer();
//             setTimeout(() => handleSubmit(), 50);
//           }}
//         >
//           Finish Exam
//         </button>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Exampage.css";
import { useNavigate } from "react-router-dom";

export default function ExamPage() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [warningCount, setWarningCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  const navigate = useNavigate();

  /* =====================================================
        ⭐ AUTO SAVE SELECTED ANSWER
  ===================================================== */
  const autoSaveAnswer = () => {
    setQuestions(prev => {
      const updated = [...prev];
      if (updated[current]) {
        updated[current].chosen = selected;
      }
      return updated;
    });
  };

  /* =====================================================
        ⭐ FINAL SUBMIT — ATTEMPTED QUESTIONS ONLY
  ===================================================== */
  const handleSubmit = async () => {
    if (submitted) return;
    setSubmitted(true);

    const updated = [...questions];
    if (updated[current]) updated[current].chosen = selected;

    let finalScore = 0;

    updated.forEach(q => {
      if (q.chosen !== null && q.chosen === q.correct) {
        finalScore++;
      }
    });

    const user_id = localStorage.getItem("studentId");

    await axios.post("/api/student/end-exam", { user_id });

    await axios.post("/api/student/add", {
      user_id,
      score: finalScore,
    });

    navigate("/ThankYou");
  };

  /* =====================================================
        ⭐ TIMER AUTO SUBMIT
  ===================================================== */
  useEffect(() => {
    axios.get("/api/exam/get-timer")
      .then(res => setTimeLeft(res.data.minutes * 60));

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          autoSaveAnswer();
          setTimeout(() => handleSubmit(), 200);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  /* =====================================================
        ⭐ LOAD QUESTIONS
  ===================================================== */
  useEffect(() => {
    const user_id = localStorage.getItem("studentId");
    axios.post("/api/student/start-exam", { user_id });

    axios.get("/api/exam/questions").then(res => {
      const q = res.data.map(q => ({ ...q, chosen: null }));
      setQuestions(q);
    });
  }, []);

  /* =====================================================
        ⭐ FORCE END AUTO SUBMIT
  ===================================================== */
  useEffect(() => {
    const user_id = localStorage.getItem("studentId");

    const interval = setInterval(() => {
      axios.get(`/api/student/check-force/${user_id}`)
        .then(res => {
          if (res.data.force == 1) {
            alert("❌ Admin ended your exam!");
            autoSaveAnswer();
            setTimeout(() => handleSubmit(), 200);
          }
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  /* =====================================================
        ⭐ TAB SWITCH WARNING
  ===================================================== */
  useEffect(() => {
    const handler = () => {
      if (document.visibilityState === "hidden") {
        setWarningCount(prev => {
          const count = prev + 1;

          alert(`⚠ Warning ${count}/3`);

          axios.post("/api/student/warning", {
            user_id: localStorage.getItem("studentId"),
            reason: "Tab Switch",
          });

          if (count >= 3) {
            alert("❌ Auto submitted due to 3 warnings!");
            autoSaveAnswer();
            setTimeout(() => handleSubmit(), 200);
          }

          return count;
        });
      }
    };

    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  /* =====================================================
        ⭐ NEXT QUESTION
  ===================================================== */
  const nextQuestion = () => {
    setQuestions(prev => {
      const updated = [...prev];
      updated[current].chosen = selected;
      return updated;
    });

    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    }
  };

  /* =====================================================
        ⭐ PREVIOUS
  ===================================================== */
  const prevQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setSelected(null);
    }
  };

  if (!questions.length) return <h2>Loading...</h2>;

  const formatTime = () => {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    return `${m}:${s < 10 ? "0" + s : s}`;
  };

  return (
    <div className="exam-container">
      <h3 style={{ color: "red" }}>⏳ Time Left: {formatTime()}</h3>

      <h2>Question {current + 1}/{questions.length}</h2>

      <p>{questions[current].question}</p>

      <div className="options">
        {questions[current].options.map((op, i) => (
          <button
            key={i}
            className={`option-btn ${selected === op ? "selected" : ""}`}
            onClick={() => {
              setSelected(op);

              setQuestions(prev => {
                const updated = [...prev];
                updated[current].chosen = op;
                return updated;
              });
            }}
          >
            {op}
          </button>
        ))}
      </div>

      <div className="action-buttons">
        <button className="nav-btn" onClick={prevQuestion} disabled={current === 0}>
          ⬅ Previous
        </button>

        <button className="nav-btn" onClick={nextQuestion}>
          Next ➡
        </button>

        <button
          className="finish-btn"
          onClick={() => {
            autoSaveAnswer();
            setTimeout(() => handleSubmit(), 200);
          }}
        >
          Finish Exam
        </button>
      </div>
    </div>
  );
}

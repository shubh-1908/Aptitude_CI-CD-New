
// // import express from "express";
// // import pool from "../config/db.js";

// // import { 
// //   fetchQuestions, 
// //   getTotalQuestions, 
// //   deleteAllQuestions 
// // } from "../controllers/examController.js";

// // const router = express.Router();

// // /* -----------------------------------------
// //    ⭐ GET ALL QUESTIONS
// // ------------------------------------------ */
// // router.get("/questions", fetchQuestions);

// // /* -----------------------------------------
// //    ⭐ GET TOTAL QUESTIONS
// // ------------------------------------------ */
// // router.get("/total", getTotalQuestions);

// // /* -----------------------------------------
// //    ⭐ DELETE ALL QUESTIONS
// // ------------------------------------------ */
// // router.delete("/delete-all", deleteAllQuestions);

// // /* -----------------------------------------
// //    ⭐ GET EXAM DURATION (From student_exam_timer)
// // ------------------------------------------ */
// // router.get("/time", async (req, res) => {
// //   try {
// //     const [rows] = await pool.query(
// //       "SELECT total_duration FROM student_exam_timer WHERE id = 1"
// //     );

// //     if (!rows) {
// //       return res.json({ duration: 0 });
// //     }

// //     res.json({ duration: rows.total_duration });

// //   } catch (err) {
// //     console.error("Error fetching exam duration:", err);
// //     res.status(500).json({ message: "Failed to fetch duration" });
// //   }
// // });

// // export default router;
// // src/routes/examRoutes.js
// import express from "express";
// import pool from "../config/db.js";
// import {
//   fetchQuestions,
//   getTotalQuestions,
//   deleteAllQuestions
// } from "../controllers/examController.js";

// const router = express.Router();

// router.get("/questions", fetchQuestions);
// router.get("/total", getTotalQuestions);
// router.delete("/delete-all", deleteAllQuestions);

// // ⭐ GET DURATION
// router.get("/time", async (req, res) => {
//   try {
//     const [rows] = await pool.query(
//       "SELECT total_duration FROM student_exam_timer WHERE id = 1"
//     );

//     if (!rows.length) return res.json({ duration: 0 });

//     res.json({ duration: rows[0].total_duration });
//   } catch (err) {
//     console.error("DURATION ERROR:", err);
//     res.status(500).json({ message: "Failed to fetch duration" });
//   }
// });

// export default router;
// // src/routes/examRoutes.js
// import express from "express";
// import pool from "../config/db.js";

// import {
//   fetchQuestions,
//   getTotalQuestions,
//   deleteAllQuestions,
//   getExamTimer,
//   setExamTimer,
//   resetExamTimer
// } from "../controllers/examController.js";

// const router = express.Router();

// /* -----------------------------------------
//    ⭐ GET ALL QUESTIONS
// ------------------------------------------ */
// router.get("/questions", fetchQuestions);

// /* -----------------------------------------
//    ⭐ GET TOTAL QUESTIONS COUNT
// ------------------------------------------ */
// router.get("/total", getTotalQuestions);

// /* -----------------------------------------
//    ⭐ DELETE ALL QUESTIONS
// ------------------------------------------ */
// router.delete("/delete-all", deleteAllQuestions);

// /* -----------------------------------------
//    ⭐ TIMER APIs
// ------------------------------------------ */
// router.get("/get-timer", getExamTimer);
// router.post("/set-timer", setExamTimer);
// router.post("/reset-timer", resetExamTimer);



// export default router;
// import express from "express";
// import {
//   fetchQuestions,
//   getTotalQuestions,
//   deleteAllQuestions,
//   getExamTimer,
//   setExamTimer,
//   resetExamTimer
// } from "../controllers/examController.js";

// const router = express.Router();

// /* QUESTIONS */
// router.get("/questions", fetchQuestions);
// router.get("/total", getTotalQuestions);
// router.delete("/delete-all", deleteAllQuestions);

// /* GLOBAL TIMER */
// router.get("/get-timer", getExamTimer);
// router.post("/set-timer", setExamTimer);
// router.post("/reset-timer", resetExamTimer);

// // export default router;
// import express from "express";
// import { 
//   fetchQuestions, 
//   getTotalQuestions, 
//   deleteAllQuestions,
//   getExamTimer,
//   setExamTimer,
//   resetExamTimer
// } from "../controllers/examController.js";

// const router = express.Router();

// // QUESTIONS
// router.get("/questions", fetchQuestions);
// router.get("/total", getTotalQuestions);
// router.delete("/delete-all", deleteAllQuestions);

// // ⭐ TIMER ROUTES — FIXED PATH
// router.get("/get-timer", getExamTimer);
// router.post("/set-timer", setExamTimer);
// router.post("/reset-timer", resetExamTimer);

// export default router;
import express from "express";

import { 
  fetchQuestions, 
  getTotalQuestions, 
  deleteAllQuestions,
  getExamTimer,
  setExamTimer,
  resetExamTimer
} from "../controllers/examController.js";

const router = express.Router();

// QUESTIONS
router.get("/questions", fetchQuestions);
router.get("/total", getTotalQuestions);
router.delete("/delete-all", deleteAllQuestions);

// TIMER ROUTES (⭐ VERY IMPORTANT)
router.get("/get-timer", getExamTimer);
router.post("/set-timer", setExamTimer);
router.post("/reset-timer", resetExamTimer);

export default router;

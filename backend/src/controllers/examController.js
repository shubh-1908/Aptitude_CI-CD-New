
// // import pool from "../config/db.js";

// // // ⭐ FETCH QUESTIONS (Correct Option सहित)
// // export const fetchQuestions = async (req, res) => {
// //   try {
// //     const [rows] = await pool.query(
// //       `SELECT 
// //         id,
// //         examid,
// //         question,
// //         optionA,
// //         optionB,
// //         optionC,
// //         optionD,
// //         correctOption
// //        FROM questions`
// //     );

// //     // ⭐ format for frontend
// //     const formatted = rows.map((q) => ({
// //       id: q.id,
// //       examid: q.examid,
// //       question: q.question,
// //       options: [q.optionA, q.optionB, q.optionC, q.optionD],
// //       answer: q.correctOption   // ⭐ main fix
// //     }));

// //     res.json(formatted);

// //   } catch (err) {
// //     console.error("FETCH QUESTIONS ERROR:", err);
// //     res.status(500).json({ error: err.message });
// //   }
// // };
// // src/controllers/examController.js

// // src/controllers/examController.js
// // import pool from "../config/db.js";


// // // ⭐ Fetch Questions (with correctOption)
// // export const fetchQuestions = async (req, res) => {
// //   try {
// //     const [rows] = await pool.query(`
// //       SELECT id, question, optionA, optionB, optionC, optionD, correctOption 
// //       FROM questions
// //     `);

// //     const formatted = rows.map(q => ({
// //       id: q.id,
// //       question: q.question,
// //       options: [q.optionA, q.optionB, q.optionC, q.optionD],
// //       correct: q.correctOption   // ⭐ use correctOption directly
// //     }));

// //     res.json(formatted);

// //   } catch (err) {
// //     console.error("❌ FETCH QUESTIONS ERROR:", err);
// //     res.status(500).json({ error: "Failed to fetch questions" });
// //   }
// // };
// // export const deleteAllQuestions = async (req, res) => {
// //   try {
// //     await pool.query("DELETE FROM questions");

// //     res.json({ message: "All old test questions deleted successfully!" });
// //   } catch (err) {
// //     console.error("❌ DELETE QUESTIONS ERROR:", err);
// //     res.status(500).json({ error: "Failed to delete questions" });
// //   }
// // };


// // // ⭐ Get total number of questions
// // export const getTotalQuestions = async (req, res) => {
// //   try {
// //     const [rows] = await pool.query(`
// //       SELECT COUNT(*) AS total FROM questions
// //     `);

// //     res.json({ total: rows[0].total });

// //   } catch (err) {
// //     console.error("❌ TOTAL QUESTIONS ERROR:", err);
// //     res.status(500).json({ error: "Failed to count questions" });
// //   }
// // };
// import pool from "../config/db.js";

// // ⭐ Fetch Questions
// export const fetchQuestions = async (req, res) => {
//   try {
//     const [rows] = await pool.query(`
//       SELECT id, question, optionA, optionB, optionC, optionD, correctOption 
//       FROM questions
//     `);

//     // ⭐ Correct Option Column FIXED (Excel मध्ये correctoption आहे)
//     const formatted = rows.map(q => ({
//       id: q.id,
//       question: q.question,
//       options: [q.optionA, q.optionB, q.optionC, q.optionD],
//       correct: q.correctOption || q.correctoption  // ← FULL FIX
//     }));

//     res.json(formatted);

//   } catch (err) {
//     console.error("❌ FETCH QUESTIONS ERROR:", err);
//     res.status(500).json({ error: "Failed to fetch questions" });
//   }
// };

// // ⭐ Delete All Questions
// export const deleteAllQuestions = async (req, res) => {
//   try {
//     await pool.query("DELETE FROM questions");
//     res.json({ message: "All old test questions deleted!" });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to delete questions" });
//   }
// };

// // ⭐ Count Questions
// export const getTotalQuestions = async (req, res) => {
//   try {
//     const [rows] = await pool.query(`
//       SELECT COUNT(*) AS total FROM questions
//     `);
//     res.json({ total: rows[0].total });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to count questions" });
//   }
// };
// // GET TIMER
// export const getExamTimer = async (req, res) => {
//   try {
//     const [[row]] = await pool.query(
//       "SELECT exam_timer FROM settings WHERE id = 1"
//     );

//     res.json({ minutes: row.exam_timer });
//   } catch (err) {
//     console.error("❌ GET TIMER ERROR:", err);
//     res.status(500).json({ error: "Failed to get timer" });
//   }
// };

// // SET TIMER
// export const setExamTimer = async (req, res) => {
//   try {
//     const { duration } = req.body;

//     if (!duration)
//       return res.status(400).json({ error: "Missing duration" });

//     await pool.query(
//       "UPDATE settings SET exam_timer = ? WHERE id = 1",
//       [duration]
//     );

//     res.json({ message: "Timer Updated", duration });
//   } catch (err) {
//     console.error("❌ SET TIMER ERROR:", err);
//     res.status(500).json({ error: "Failed to set timer" });
//   }
// };

// // RESET TIMER
// export const resetExamTimer = async (req, res) => {
//   try {
//     await pool.query("UPDATE settings SET exam_timer = 30 WHERE id = 1");

//     res.json({ message: "Timer Reset to 30 minutes" });
//   } catch (err) {
//     console.error("❌ RESET TIMER ERROR:", err);
//     res.status(500).json({ error: "Failed to reset timer" });
//   }
// };
// src/controllers/examController.js
import pool from "../config/db.js";

/* ---------------------------------------------
   ⭐ FETCH QUESTIONS
---------------------------------------------- */
export const fetchQuestions = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT id, question, optionA, optionB, optionC, optionD, correctOption 
      FROM questions
    `);

    const formatted = rows.map(q => ({
      id: q.id,
      question: q.question,
      options: [q.optionA, q.optionB, q.optionC, q.optionD],
      correct: q.correctOption || q.correctoption   // FIX
    }));

    res.json(formatted);

  } catch (err) {
    console.error("❌ FETCH QUESTIONS ERROR:", err);
    res.status(500).json({ error: "Failed to fetch questions" });
  }
};

/* ---------------------------------------------
   ⭐ DELETE ALL QUESTIONS
---------------------------------------------- */
export const deleteAllQuestions = async (req, res) => {
  try {
    await pool.query("DELETE FROM questions");
    res.json({ message: "All old test questions deleted!" });
  } catch (err) {
    console.error("❌ DELETE ERROR:", err);
    res.status(500).json({ error: "Failed to delete questions" });
  }
};

/* ---------------------------------------------
   ⭐ GET TOTAL QUESTION COUNT
---------------------------------------------- */
export const getTotalQuestions = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT COUNT(*) AS total FROM questions");
    res.json({ total: rows[0].total });
  } catch (err) {
    console.error("❌ TOTAL ERROR:", err);
    res.status(500).json({ error: "Failed to count questions" });
  }
};

/* ---------------------------------------------
   ⭐ GET GLOBAL EXAM TIMER
---------------------------------------------- */
export const getExamTimer = async (req, res) => {
  try {
    const [[row]] = await pool.query(
      "SELECT exam_timer FROM settings WHERE id = 1"
    );

    res.json({ minutes: row.exam_timer });

  } catch (err) {
    console.error("❌ GET TIMER ERROR:", err);
    res.status(500).json({ error: "Failed to get timer" });
  }
};

/* ---------------------------------------------
   ⭐ SET GLOBAL EXAM TIMER
---------------------------------------------- */
export const setExamTimer = async (req, res) => {
  try {
    const { duration } = req.body;

    if (!duration)
      return res.status(400).json({ error: "Missing duration!" });

    await pool.query("UPDATE settings SET exam_timer = ? WHERE id = 1", [
      duration,
    ]);

    res.json({ message: "Timer Updated", duration });

  } catch (err) {
    console.error("❌ SET TIMER ERROR:", err);
    res.status(500).json({ error: "Failed to set timer" });
  }
};

/* ---------------------------------------------
   ⭐ RESET GLOBAL EXAM TIMER (back to 30)
---------------------------------------------- */
export const resetExamTimer = async (req, res) => {
  try {
    await pool.query("UPDATE settings SET exam_timer = 30 WHERE id = 1");

    res.json({ message: "Timer reset to 30 minutes" });

  } catch (err) {
    console.error("❌ RESET TIMER ERROR:", err);
    res.status(500).json({ error: "Failed to reset timer" });
  }
};

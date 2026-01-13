
import pool from "../config/db.js";

// ----------------------------------------
// ADD STUDENT RESULT
// ----------------------------------------
// export const addResult = async (req, res) => {
//   try {
//     const { user_id, test_time, score } = req.body;

//     if (!user_id || score == null) {
//       return res.status(400).json({ message: "Missing fields" });
//     }

//     const [[totalQ]] = await pool.query("SELECT COUNT(*) AS total FROM questions");
//     const passMark = Math.ceil(totalQ.total / 2);
//     const status = score >= passMark ? "Pass" : "Fail";

//     await pool.query(
//       `INSERT INTO student_results (user_id, name, email, test_time, score, status)
//        SELECT id, name, email, ?, ?, ?
//        FROM users WHERE id = ?`,
//       [test_time, score, status, user_id]
//     );

//     res.json({ message: "Result added successfully" });

//   } catch (err) {
//     console.error("❌ SAVE RESULT ERROR:", err);
//     res.status(500).json({ error: "Failed to save result" });
//   }
// };

export const addResult = async (req, res) => {
  try {
    const { user_id, test_time, score } = req.body;

    if (!user_id || score == null) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // ⭐ FIX: If test_time not sent → set default
    const finalTestTime = test_time || "00:00";

    const [[totalQ]] = await pool.query("SELECT COUNT(*) AS total FROM questions");
    const passMark = Math.ceil(totalQ.total / 2);
    const status = score >= passMark ? "Pass" : "Fail";

    await pool.query(
      `INSERT INTO student_results (user_id, name, email, test_time, score, status)
       SELECT id, name, email, ?, ?, ?
       FROM users WHERE id = ?`,
      [finalTestTime, score, status, user_id]
    );

    res.json({ message: "Result added successfully" });

  } catch (err) {
    console.error("❌ SAVE RESULT ERROR:", err);
    res.status(500).json({ error: "Failed to save result" });
  }
};


// ----------------------------------------
// GET ALL RESULTS
// ----------------------------------------
export const getAllResults = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT id, user_id, name, email, test_time, score, status, created_at
      FROM student_results
      ORDER BY id DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error("❌ FETCH RESULTS ERROR:", err);
    res.status(500).json({ error: "Failed to fetch results" });
  }
};

// ----------------------------------------
// ADD WARNING
// ----------------------------------------
export const addWarning = async (req, res) => {
  try {
    const { user_id, reason } = req.body;

    if (!user_id) return res.status(400).json({ error: "Missing user_id" });

    await pool.query(
      "INSERT INTO student_warnings (user_id, reason) VALUES (?, ?)",
      [user_id, reason]
    );

    res.json({ message: "Warning saved" });
  } catch (err) {
    console.error("❌ WARNING ERROR:", err);
    res.status(500).json({ error: "Failed to save warning" });
  }
};

// ----------------------------------------
// GET WARNING COUNT + FORCE END STATUS
// ----------------------------------------
export const getWarningCount = async (req, res) => {
  try {
    const { user_id } = req.params;

    const [[warnings]] = await pool.query(
      "SELECT COUNT(*) AS count FROM student_warnings WHERE user_id = ?",
      [user_id]
    );

    const [[forceRow]] = await pool.query(
      "SELECT force_end FROM users WHERE id = ?",
      [user_id]
    );

    let forceValue = 0;

    
    if (forceRow && forceRow.force_end !== null && forceRow.force_end !== undefined) {
      forceValue = Number(forceRow.force_end);
    }

    res.json({
      count: warnings.count,
      force: forceValue
    });

  } catch (err) {
    console.error("❌ WARNING COUNT ERROR:", err);
    res.status(500).json({ error: "Failed to fetch count" });
  }
};

// ----------------------------------------
// GET ALL WARNINGS (ADMIN PANEL)
// ----------------------------------------
export const getAllWarnings = async (req, res) => {
  const [rows] = await pool.query(`
    SELECT w.id, w.user_id, u.name, u.email, w.reason, w.created_at
    FROM student_warnings w
    JOIN users u ON u.id = w.user_id
    ORDER BY w.id DESC
  `);

  res.json(rows);
};

// ----------------------------------------
// ADMIN FORCE END
// ----------------------------------------
export const forceEndExam = async (req, res) => {
  try {
    const { user_id } = req.body;

    await pool.query(
      "UPDATE users SET force_end = 1 WHERE id = ?",
      [user_id]
    );

    res.json({ message: "Exam force ended" });
  } catch (err) {
    console.error("❌ FORCE END ERROR:", err);
  }
};

// ----------------------------------------
// STUDENT CHECK FORCE END
// ----------------------------------------
export const checkForceEnd = async (req, res) => {
  try {
    const { id } = req.params;

    const [[row]] = await pool.query(
      "SELECT force_end FROM users WHERE id = ?",
      [id]
    );

    res.json({ force: row?.force_end || 0 });

  } catch (err) {
    console.error("❌ CHECK FORCE ERROR:", err);
  }
};

// ----------------------------------------
// CLEAR ALL WARNINGS
// ----------------------------------------
export const clearWarnings = async (req, res) => {
  await pool.query("DELETE FROM student_warnings");
  res.json({ message: "All warnings cleared" });
};
export const resetForceEnd = async (req, res) => {
  try {
    const { user_id } = req.body;

    await pool.query(
      "UPDATE users SET force_end = 0 WHERE id = ?",
      [user_id]
    );

    res.json({ message: "Force end reset to 0" });
  } catch (err) {
    console.error("❌ RESET ERROR:", err);
    res.status(500).json({ error: "Failed to reset" });
  }
};
export const startExam = async (req, res) => {
  try {
    const { user_id } = req.body;

    if (!user_id) {
      return res.status(400).json({ error: "Missing user_id" });
    }

    // Reset force_end
    await pool.query("UPDATE users SET force_end = 0 WHERE id = ?", [user_id]);

    // Clear old warnings
    await pool.query("DELETE FROM student_warnings WHERE user_id = ?", [user_id]);

    res.json({ message: "Exam started successfully (force_end reset)" });
  } catch (err) {
    console.error("❌ START EXAM ERROR:", err);
    res.status(500).json({ error: "Failed to start exam" });
  }
};

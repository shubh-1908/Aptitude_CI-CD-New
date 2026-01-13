import express from "express";
import pool from "../config/db.js";

import {
  addResult,
  getAllResults,
  addWarning,
  getWarningCount,
  getAllWarnings,
  forceEndExam,
  checkForceEnd,
  clearWarnings,
  resetForceEnd,
  startExam,
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/add", addResult);
router.get("/all", getAllResults);

router.post("/warning", addWarning);
router.get("/warnings/:user_id", getWarningCount);
router.get("/warnings-list", getAllWarnings);
router.delete("/warnings/clear", clearWarnings);

router.post("/force-end", forceEndExam);
router.post("/force-reset", resetForceEnd);
router.get("/check-force/:id", checkForceEnd);
router.post("/start-exam", startExam);

// ⭐ FIXED END EXAM — now pool is defined
router.post("/end-exam", async (req, res) => {
  try {
    const { user_id } = req.body;

    await pool.query(
      "UPDATE student_exam_timer SET end_time = NOW() WHERE user_id = ?",
      [user_id]
    );

    res.json({ message: "Exam ended" });
  } catch (err) {
    console.error("END EXAM ERROR:", err);
    res.status(500).json({ message: "Failed to end exam" });
  }
});

export default router;

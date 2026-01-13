import pool from "../config/db.js";
import xlsx from "xlsx";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const uploadExcel = async (req, res) => {
  try {
    const duration = req.body.duration;

    if (!req.file) {
      return res.status(400).json({ message: "Excel file missing!" });
    }

    if (!duration) {
      return res.status(400).json({ message: "Test duration missing!" });
    }

    // ⭐ 1) TEST DURATION UPDATE
    await pool.query(
      "UPDATE student_exam_timer SET total_duration = ? WHERE id = 1",
      [duration]
    );

    // ⭐ 2) EXCEL READ
    const filePath = path.join(__dirname, "../../uploads", req.file.filename);
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);

    // ⭐ 3) REMOVE OLD QUESTIONS
    await pool.query("DELETE FROM questions");

    // ⭐ 4) INSERT NEW QUESTIONS
    for (let row of rows) {
      await pool.query(
        "INSERT INTO questions (question, optionA, optionB, optionC, optionD, correctOption) VALUES (?, ?, ?, ?, ?, ?)",
        [
          row.question,
          row.optionA,
          row.optionB,
          row.optionC,
          row.optionD,
          row.correctOption,
        ]
      );
    }

    res.json({ message: "Questions uploaded + time saved!" });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ message: "Upload Failed!" });
  }
};

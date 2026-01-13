import pool from "../config/db.js";

export const createExam = async (title, date) => {
  const result = await pool.query(
    "INSERT INTO exams(title,date) VALUES ($1,$2) RETURNING *",
    [title, date]
  );

  return result.rows[0];
};

export const getExams = async () => {
  const result = await pool.query("SELECT * FROM exams");
  return result.rows;
};

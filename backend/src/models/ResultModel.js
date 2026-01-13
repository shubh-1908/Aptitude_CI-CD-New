import pool from "../config/db.js";

export const saveResult = async (studentId, examId, marks) => {
  const result = await pool.query(
    "INSERT INTO results(studentid,examid,marks) VALUES ($1,$2,$3) RETURNING *",
    [studentId, examId, marks]
  );
  return result.rows[0];
};

export const getResultsByStudent = async (studentId) => {
  const result = await pool.query(
    "SELECT * FROM results WHERE studentid=$1",
    [studentId]
  );
  return result.rows;
};

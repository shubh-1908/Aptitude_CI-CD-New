import pool from "../config/db.js";

export const createStudent = async (data) => {
  const { name, email, className, rollNo, testTime, score } = data;

  // PASS / FAIL logic
  const status = score >= 50 ? "Pass" : "Fail";

  const result = await pool.query(
    `INSERT INTO students
      (name, email, class, roll, testtime, score, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [name, email, className, rollNo, testTime, score, status]
  );

  return result.rows[0];
};

export const getAllStudents = async () => {
  const result = await pool.query("SELECT * FROM students ORDER BY id DESC");
  return result.rows;
};

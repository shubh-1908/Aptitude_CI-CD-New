import pool from "../config/db.js";

export const findUserByEmail = async (email) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    return rows[0] || null;
  } catch (err) {
    console.log("findUserByEmail ERROR:", err);
    return null;
  }
};

export const createUser = async (name, email, password, role) => {
  try {
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, password, role]
    );

    return { id: result.insertId, name, email, role };
  } catch (err) {
    console.log("createUser ERROR:", err);
    throw err;
  }
};

// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { findUserByEmail, createUser } from "../models/UserModel.js";

// export const register = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     const exist = await findUserByEmail(email);
//     if (exist) return res.status(400).json({ message: "User already exists" });

//     const hashed = await bcrypt.hash(password, 10);

//     const user = await createUser(name, email, hashed, role);

//     res.json({ message: "Registered", user });
//   } catch (err) {
//     console.log("REGISTER ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     console.log("LOGIN INPUT:", email, password);

//     const user = await findUserByEmail(email);

//     console.log("USER FOUND:", user);

//     if (!user) return res.status(404).json({ message: "User not found" });

//     const match = await bcrypt.compare(password, user.password);
//     console.log("COMPARE RESULT:", match);

//     if (!match) return res.status(400).json({ message: "Invalid password" });

//     const token = jwt.sign(
//       { id: user.id, role: user.role },
//       process.env.JWT_SECRET
//     );

//     res.json({ message: "Login success", token, role: user.role });
//   } catch (err) {
//     console.log("LOGIN ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// };




import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser } from "../models/UserModel.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exist = await findUserByEmail(email);
    if (exist) return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await createUser(name, email, hashed, role);

    res.json({ message: "Registered", user });
  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await findUserByEmail(email);

//     if (!user) return res.status(404).json({ message: "User not found" });

//     const match = await bcrypt.compare(password, user.password);

//     if (!match) return res.status(400).json({ message: "Invalid password" });

//     const token = jwt.sign(
//       { id: user.id, role: user.role },
//       process.env.JWT_SECRET
//     );

//     // ⭐ SEND BACK USER DETAILS ALSO
//     res.json({
//       message: "Login success",
//       token,
//       role: user.role,
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email
//       }
//     });

//   } catch (err) {
//     console.log("LOGIN ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

export const login = async (req, res) => {
  try {
    const email = req.body.email.trim();
    const password = req.body.password.trim();

    console.log("EMAIL:", email);
    console.log("PASSWORD LENGTH:", password.length);

    const user = await findUserByEmail(email);
    console.log("USER FROM DB:", user);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(password, user.password);
    // console.log("PASSWORD MATCH RESULT:", match);

    if (!match) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET
    );

    return res.json({
      message: "Login success",
      token,
      role: user.role,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    return res.status(500).json({ error: err.message });
  }
};

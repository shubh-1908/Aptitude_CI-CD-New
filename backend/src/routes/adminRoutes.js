// import express from "express";
// import { adminDashboard } from "../controllers/adminController.js";
// import { auth } from "../middleware/authMiddleware.js";

// const router = express.Router();

// router.get("/dashboard", auth, adminDashboard);

// export default router;
import express from "express";
import { adminDashboard } from "../controllers/adminController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", auth, adminDashboard);

export default router;


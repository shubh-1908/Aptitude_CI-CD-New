
import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { uploadExcel } from "../controllers/uploadController.js";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ⭐ Excel Upload Route
router.post("/excel", upload.single("file"), uploadExcel);

export default router;

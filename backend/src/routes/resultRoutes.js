import express from "express";
import { addResult, fetchResultsByStudent } from "../controllers/resultController.js";

const router = express.Router();

router.post("/add", addResult);
router.get("/student/:id", fetchResultsByStudent);

export default router;

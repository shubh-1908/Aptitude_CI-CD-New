import { saveResult, getResultsByStudent } from "../models/ResultModel.js";

export const addResult = async (req, res) => {
  try {
    const { studentId, examId, marks } = req.body;
    const r = await saveResult(studentId, examId, marks);
    res.json(r);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const fetchResultsByStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    const data = await getResultsByStudent(studentId);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

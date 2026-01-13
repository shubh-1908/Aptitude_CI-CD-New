import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ResultPage = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(null);

  const studentId = localStorage.getItem("student_id") || 1; // replace if using real login

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await axios.get(
          `/api/result/student/${studentId}`
        );

        if (res.data.length > 0) {
          // Get latest result
          const latest = res.data[res.data.length - 1];
          setScore(latest.marks);
        } else {
          setScore("No Result Found");
        }
      } catch (err) {
        console.error(err);
        setScore("Error fetching result");
      }
    };

    fetchResult();
  }, []);

  return (
    <div className="container">
      <h1>Your Result</h1>

      {score === null ? (
        <h2>Loading...</h2>
      ) : (
        <h2>Score: {score}</h2>
      )}

      <button className="btn" onClick={() => navigate("/")}>
        Go Home
      </button>
    </div>
  );
};

export default ResultPage;

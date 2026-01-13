
// import { useState } from "react";
// import axios from "axios";
// import "./uploadTest.css";

// export default function UploadQuestions() {
//   const [file, setFile] = useState(null);
//   const [duration, setDuration] = useState(0);

//   const uploadExcel = async () => {
//     if (!file) return alert("Please select an Excel file!");

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await axios.post(
//         "/api/upload/excel",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: "Bearer " + localStorage.getItem("adminToken"),
//           },
//         }
//       );

//       alert(res.data.message);
//       setFile(null);

//     } catch (err) {
//       console.error("Upload error:", err.response?.data || err);
//       alert("Upload failed!");
//     }
//   };

//   const deleteOldQuestions = async () => {
//     if (!window.confirm("Are you sure? Delete all old questions?")) return;

//     try {
//       const res = await axios.delete("/api/exam/delete-all");
//       alert(res.data.message);
//     } catch (err) {
//       alert("Failed to delete old questions!");
//     }
//   };const uploadExcelWithTime = async () => {
//   if (!file) return alert("Please select file!");
//   if (!duration) return alert("Please enter test duration!");

//   const formData = new FormData();
//   formData.append("file", file);
//   formData.append("duration", duration);

//   try {
//     const res = await axios.post(
//       "/api/upload/excel",
//       formData,
//       {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: "Bearer " + localStorage.getItem("adminToken"),
//         },
//       }
//     );

//     alert("Test uploaded + Duration saved!");
//     setFile(null);
//     setDuration("");

//   } catch (err) {
//     alert("Upload failed!");
//   }
// };


//   return (
//     <div className="upload-container">
//       <h2 className="title">Add New Test</h2>
//       <p className="subtitle">Upload questions using Excel (.xlsx)</p>

//       <div className="upload-card">
//         <label className="file-label">
//           <div className="file-box">
//             <span className="file-text">
//               {file ? file.name : "Choose Excel File"}
//             </span>
//           </div>
//           <input
//             type="file"
//             accept=".xlsx"
//             className="file-input"
//             onChange={(e) => setFile(e.target.files[0])}
//           />
//         </label>

//         <button className="upload-btn" onClick={uploadExcel}>
//           ⬆ Upload Test
//         </button>

//         <button className="delete-btn" onClick={deleteOldQuestions}>
//           🗑 Delete Old Questions
//         </button>



//         <input 
//   type="number"
//   className="duration-input"
//   placeholder="Set Test Duration (minutes)"
//   value={duration}
//   onChange={(e) => setDuration(e.target.value)}
// />

// <button 
//   className="upload-btn"
//   onClick={() => uploadExcelWithTime()}
// >
//   ⬆ Upload Test + Time
// </button>

//       </div>
//     </div>
// //   );
// // }
// import { useState } from "react";
// import axios from "axios";
// import "./uploadTest.css";

// export default function UploadQuestions() {
//   const [file, setFile] = useState(null);
//   const [duration, setDuration] = useState("");

//   // ------------------------
//   // SIMPLE EXCEL UPLOAD
//   // ------------------------
//   const uploadExcel = async () => {
//     if (!file) return alert("Please select an Excel file!");

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await axios.post(
//         "/api/upload/excel",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: "Bearer " + localStorage.getItem("adminToken"),
//           },
//         }
//       );

//       alert(res.data.message);
//       setFile(null);

//     } catch (err) {
//       console.error("Upload error:", err.response?.data || err);
//       alert("Upload failed!");
//     }
//   };

//   // ------------------------
//   // DELETE OLD QUESTIONS
//   // ------------------------
//   const deleteOldQuestions = async () => {
//     if (!window.confirm("Are you sure? Delete all old questions?")) return;

//     try {
//       const res = await axios.delete("/api/exam/delete-all");
//       alert(res.data.message);
//     } catch (err) {
//       alert("Failed to delete old questions!");
//     }
//   };

//   // ------------------------
//   // EXCEL UPLOAD + TIMER SAVE
//   // ------------------------
//   const uploadExcelWithTime = async () => {
//     if (!file) return alert("Please select file!");
//     if (!duration) return alert("Please enter test duration!");

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("duration", duration);

//     try {
//       const res = await axios.post(
//         "/api/upload/excel",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: "Bearer " + localStorage.getItem("adminToken"),
//           },
//         }
//       );

//       alert("Test uploaded + Duration saved!");
//       setFile(null);
//       setDuration("");

//     } catch (err) {
//       alert("Upload failed!");
//     }
//   };

//   return (
//     <div className="upload-container">
//       <h2 className="title">Add New Test</h2>
//       <p className="subtitle">Upload questions using Excel (.xlsx)</p>

//       <div className="upload-card">

//         {/* File Input */}
//         <label className="file-label">
//           <div className="file-box">
//             <span className="file-text">
//               {file ? file.name : "Choose Excel File"}
//             </span>
//           </div>
//           <input
//             type="file"
//             accept=".xlsx"
//             className="file-input"
//             onChange={(e) => setFile(e.target.files[0])}
//           />
//         </label>

//         {/* Upload Button */}
//         <button className="upload-btn" onClick={uploadExcel}>
//           ⬆ Upload Test
//         </button>

//         {/* Delete Old Questions */}
//         <button className="delete-btn" onClick={deleteOldQuestions}>
//           🗑 Delete Old Questions
//         </button>

//         {/* TIMER INPUT */}
//         <input
//           type="number"
//           className="duration-input"
//           placeholder="Set Test Duration (minutes)"
//           value={duration}
//           onChange={(e) => setDuration(e.target.value)}
//         />

//         {/* Upload + Time Button */}
//         <button className="upload-btn" onClick={uploadExcelWithTime}>
//           ⬆ Upload Test + Time
//         </button>

//       </div>
//     </div>
// //   );
// // }
// import { useState } from "react";
// import axios from "axios";
// import "./uploadTest.css";

// export default function UploadQuestions() {
//   const [file, setFile] = useState(null);
//   const [duration, setDuration] = useState("");

//   // ------------------------
//   // SIMPLE EXCEL UPLOAD
//   // ------------------------
//   const uploadExcel = async () => {
//     if (!file) return alert("Please select an Excel file!");

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await axios.post(
//         "/api/upload/excel",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: "Bearer " + localStorage.getItem("adminToken"),
//           },
//         }
//       );

//       alert(res.data.message);
//       setFile(null);

//     } catch (err) {
//       console.error("Upload error:", err.response?.data || err);
//       alert("Upload failed!");
//     }
//   };

//   // ------------------------
//   // DELETE OLD QUESTIONS
//   // ------------------------
//   const deleteOldQuestions = async () => {
//     if (!window.confirm("Are you sure? Delete all old questions?")) return;

//     try {
//       const res = await axios.delete("/api/exam/delete-all");
//       alert(res.data.message);
//     } catch (err) {
//       alert("Failed to delete old questions!");
//     }
//   };

//   // ------------------------
//   // EXCEL UPLOAD + TIMER SAVE
//   // ------------------------
//   const uploadExcelWithTime = async () => {
//     if (!file) return alert("Please select file!");
//     if (!duration) return alert("Please enter test duration!");

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("duration", duration);

//     try {
//       const res = await axios.post(
//         "/api/upload/excel",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: "Bearer " + localStorage.getItem("adminToken"),
//           },
//         }
//       );

//       alert("Test uploaded + Duration saved!");
//       setFile(null);
//       setDuration("");

//     } catch (err) {
//       alert("Upload failed!");
//     }
//   };

//   // ------------------------
//   // ONLY SET TIMER
//   // ------------------------
//   const setTimer = async () => {
//     if (!duration) return alert("Enter new timer!");

//     try {
//       await axios.post("/api/exam/set-timer", {
//         duration: duration,
//       });

//       alert("Timer updated!");

//     } catch (err) {
//       alert("Failed to update timer!");
//     }
//   };

//   // ------------------------
//   // RESET TIMER (Back to 30 min)
//   // ------------------------
//   const resetTimer = async () => {
//     try {
//       await axios.post("/api/exam/reset-timer");
//       alert("Timer reset to 30 minutes!");
//     } catch (err) {
//       alert("Failed to reset timer!");
//     }
//   };

//   return (
//     <div className="upload-container">
//       <h2 className="title">Add New Test</h2>
//       <p className="subtitle">Upload questions using Excel (.xlsx)</p>

//       <div className="upload-card">

//         {/* File Input */}
//         <label className="file-label">
//           <div className="file-box">
//             <span className="file-text">
//               {file ? file.name : "Choose Excel File"}
//             </span>
//           </div>
//           <input
//             type="file"
//             accept=".xlsx"
//             className="file-input"
//             onChange={(e) => setFile(e.target.files[0])}
//           />
//         </label>

//         {/* Upload Button */}
//         <button className="upload-btn" onClick={uploadExcel}>
//           ⬆ Upload Test
//         </button>

//         {/* Delete Old Questions */}
//         <button className="delete-btn" onClick={deleteOldQuestions}>
//           🗑 Delete Old Questions
//         </button>

//         {/* TIMER INPUT */}
//         <input
//           type="number"
//           className="duration-input"
//           placeholder="Set Test Duration (minutes)"
//           value={duration}
//           onChange={(e) => setDuration(e.target.value)}
//         />

//         {/* Upload Test + Time */}
//         <button className="upload-btn" onClick={uploadExcelWithTime}>
//           ⬆ Upload Test + Time
//         </button>

//         {/* Set Timer Only */}
//         <button className="upload-btn" onClick={setTimer}>
//           🕒 Set Timer Only
//         </button>

//         {/* Reset Timer */}
//         <button className="delete-btn" onClick={resetTimer}>
//           🔄 Reset Timer (30 min)
//         </button>

//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import axios from "axios";
import "./uploadTest.css";

export default function UploadQuestions() {
  const [file, setFile] = useState(null);
  const [duration, setDuration] = useState("");

  // ------------------------
  // SIMPLE EXCEL UPLOAD
  // ------------------------
  const uploadExcel = async () => {
    if (!file) return alert("Please select an Excel file!");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        "/api/upload/excel",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + localStorage.getItem("adminToken"),
          },
        }
      );

      alert(res.data.message);
      setFile(null);

    } catch (err) {
      alert("Upload failed!");
    }
  };

  // ------------------------
  // DELETE OLD QUESTIONS
  // ------------------------
  const deleteOldQuestions = async () => {
    if (!window.confirm("Are you sure? Delete old questions?")) return;

    try {
      const res = await axios.delete("/api/exam/delete-all");
      alert(res.data.message);
    } catch (err) {
      alert("Failed to delete!");
    }
  };

  // ------------------------
  // UPLOAD EXCEL + TIMER
  // ------------------------
  const uploadExcelWithTime = async () => {
    if (!file) return alert("Please select file!");
    if (!duration) return alert("Please enter test duration!");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("duration", duration);

    try {
      await axios.post("/api/upload/excel", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: "Bearer " + localStorage.getItem("adminToken"),
        },
      });

      // ⭐ SAVE TIMER
      await axios.post("/api/exam/set-timer", {
        duration: duration,
      });

      alert("Test uploaded + Timer saved!");

      setFile(null);
      setDuration("");

    } catch (err) {
      alert("Upload failed!");
    }
  };

  // ------------------------
  // SET ONLY TIMER
  // ------------------------
  const setTimer = async () => {
    if (!duration) return alert("Enter new timer!");

    try {
      await axios.post("/api/exam/set-timer", {
        duration: duration,
      });

      alert("Timer updated!");

    } catch (err) {
      alert("Failed to update timer!");
    }
  };

  // ------------------------
  // RESET TIMER (30 MIN)
  // ------------------------
  const resetTimer = async () => {
    try {
      await axios.post("/api/exam/reset-timer");
      alert("Timer reset to 30 minutes!");
      setDuration("");
    } catch (err) {
      alert("Failed to reset timer!");
    }
  };

  return (
    <div className="upload-container">
      <h2 className="title">Add New Test</h2>
      <p className="subtitle">Upload your Excel question file</p>

      <div className="upload-card">

        {/* FILE INPUT */}
        <label className="file-label">
          <div className="file-box">
            <span className="file-text">
              {file ? file.name : "Choose Excel File (.xlsx)"}
            </span>
          </div>
          <input
            type="file"
            accept=".xlsx"
            className="file-input"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {/* UPLOAD TEST */}
        {/* <button className="upload-btn" onClick={uploadExcel}>
          ⬆ Upload Test
        </button> */}

        {/* DELETE */}
        <button className="delete-btn" onClick={deleteOldQuestions}>
          🗑 Delete Old Questions
        </button>

        {/* TIMER INPUT */}
        <input
          type="number"
          className="duration-input"
          placeholder="Enter Test Duration (minutes)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        {/* UPLOAD + TIME */}
        <button className="upload-btn" onClick={uploadExcelWithTime}>
          ⬆ Upload Test + Save Time
        </button>

        {/* SET TIMER ONLY */}
        {/* <button className="upload-btn" onClick={setTimer}>
          🕒 Set Timer Only
        </button> */}

        {/* RESET TIMER */}
        <button className="delete-btn" onClick={resetTimer}>
          🔄 Reset Timer to 30
        </button>

      </div>
    </div>
  );
}

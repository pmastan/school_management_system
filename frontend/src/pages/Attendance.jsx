import React, { useEffect, useState } from "react";
import axios from "axios";

function Attendance() {
  const [attendance, setAttendance] = useState([]);

  // GET USER ROLE
  const userRole = localStorage.getItem("role");

  // FORM STATE
  const [formData, setFormData] = useState({
    student_id: "",
    attendance_date: "",
    status: "",
  });

  // FETCH ATTENDANCE
  const fetchAttendance = () => {
    axios
      .get("http://localhost:5000/api/attendance")
      .then((res) => setAttendance(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD ATTENDANCE
  const handleSubmit = (e) => {
    e.preventDefault();

    // ONLY ADMIN & TEACHER
    if (userRole !== "admin" && userRole !== "teacher") {
      alert("Only Admin and Teachers Can Add Attendance");
      return;
    }

    axios
      .post("http://localhost:5000/api/attendance", formData)
      .then((res) => {
        alert("Attendance Added Successfully");

        setFormData({
          student_id: "",
          attendance_date: "",
          status: "",
        });

        fetchAttendance();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Attendance</h2>

      {/* ONLY ADMIN & TEACHER CAN SEE FORM */}
      {(userRole === "admin" || userRole === "teacher") && (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
          <input
            type="number"
            name="student_id"
            placeholder="Student ID"
            value={formData.student_id}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="attendance_date"
            value={formData.attendance_date}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="">Select Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <button type="submit">Add Attendance</button>
        </form>
      )}

      {/* ATTENDANCE TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((item) => (
            <tr key={item.id}>
              <td>{item.student_id}</td>
              <td>{item.attendance_date}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;
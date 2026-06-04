import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Attendance.css";

const BASE_URL = "http://localhost:5000";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const userRole = localStorage.getItem("role");

  const [formData, setFormData] = useState({
    student_id: "",
    attendance_date: "",
    status: "",
  });

  // ================= FETCH ATTENDANCE =================
  const fetchAttendance = async () => {
    setLoading(true);

    try {
      const res = await axios.get(`${BASE_URL}/api/attendance`);
      setAttendance(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch attendance");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // ================= INPUT CHANGE =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= ADD / UPDATE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userRole !== "admin" && userRole !== "teacher") {
      alert("Only Admin and Teachers Can Manage Attendance");
      return;
    }

    try {
      if (editId) {
        await axios.put(
          `${BASE_URL}/api/attendance/${editId}`,
          formData
        );

        alert("Attendance Updated Successfully");
      } else {
        await axios.post(
          `${BASE_URL}/api/attendance`,
          formData
        );

        alert("Attendance Added Successfully");
      }

      setFormData({
        student_id: "",
        attendance_date: "",
        status: "",
      });

      setEditId(null);
      setShowForm(false);
      fetchAttendance();
    } catch (err) {
      console.error(err);
      alert("Operation Failed");
    }
  };

  // ================= EDIT =================
  const handleEdit = (record) => {
    setFormData({
      student_id: record.student_id,
      attendance_date:
        record.attendance_date?.split("T")[0] ||
        record.attendance_date,
      status: record.status,
    });

    setEditId(record.id);
    setShowForm(true);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this attendance record?")) return;

    try {
      await axios.delete(`${BASE_URL}/api/attendance/${id}`);

      alert("Attendance Deleted Successfully");
      fetchAttendance();
    } catch (err) {
      console.error(err);
      alert("Delete Failed");
    }
  };

  // ================= OPEN ADD FORM =================
  const handleAddAttendance = () => {
    setEditId(null);

    setFormData({
      student_id: "",
      attendance_date: "",
      status: "",
    });

    setShowForm(true);
  };

  return (
    <div className="attendance-container">
      <h2 className="attendance-title">
        Attendance Management
      </h2>

      {(userRole === "admin" || userRole === "teacher") && (
        <button
          className="add-btn"
          onClick={handleAddAttendance}
        >
          + Add Attendance
        </button>
      )}

      {showForm &&
        (userRole === "admin" || userRole === "teacher") && (
          <form
            onSubmit={handleSubmit}
            className="attendance-form"
          >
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
              <option value="">
                Select Status
              </option>
              <option value="Present">
                Present
              </option>
              <option value="Absent">
                Absent
              </option>
            </select>

            <div className="form-buttons">
              <button type="submit">
                {editId
                  ? "Update Attendance"
                  : "Save Attendance"}
              </button>

              <button
                type="button"
                onClick={() =>
                  setShowForm(false)
                }
              >
                Cancel
              </button>
            </div>
          </form>
        )}

      <h2>Attendance Records</h2>

      {loading ? (
        <p>Loading...</p>
      ) : attendance.length === 0 ? (
        <p>No Attendance Records Found</p>
      ) : (
        <div className="table-container">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student ID</th>
                <th>Date</th>
                <th>Status</th>

                {(userRole === "admin" ||
                  userRole === "teacher") && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {attendance.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.student_id}</td>
                  <td>
                    {item.attendance_date?.split(
                      "T"
                    )[0] ||
                      item.attendance_date}
                  </td>
                  <td>{item.status}</td>

                  {(userRole === "admin" ||
                    userRole ===
                      "teacher") && (
                    <td>
                      <div className="actions">
                        <button
                          onClick={() =>
                            handleEdit(item)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              item.id
                            )
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Attendance;
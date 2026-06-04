import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Students.css";

const BASE_URL = "http://localhost:5000";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  const userRole = localStorage.getItem("role");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    class_name: "",
    address: "",
  });

  // ================= FETCH STUDENTS =================
  const fetchStudents = async () => {
    setLoading(true);

    try {
      const res = await axios.get(`${BASE_URL}/api/students`);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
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

    if (userRole !== "admin") {
      alert("Only Admin Can Manage Students");
      return;
    }

    try {
      if (editId) {
        await axios.put(
          `${BASE_URL}/api/students/${editId}`,
          formData
        );

        alert("Student Updated Successfully");
      } else {
        await axios.post(
          `${BASE_URL}/api/students`,
          formData
        );

        alert("Student Added Successfully");
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        class_name: "",
        address: "",
      });

      setEditId(null);
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Operation Failed");
    }
  };

  // ================= EDIT =================
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      class_name: student.class_name,
      address: student.address,
    });

    setEditId(student.id);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await axios.delete(`${BASE_URL}/api/students/${id}`);

      alert("Student Deleted Successfully");
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Delete Failed");
    }
  };

  return (
    <div className="students-container">
      <h2>
        {editId ? "Edit Student" : "Students Management"}
      </h2>

      {userRole === "admin" && (
        <form onSubmit={handleSubmit} className="student-form">
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="class_name"
            placeholder="Class Name"
            value={formData.class_name}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId ? "Update Student" : "Add Student"}
          </button>
        </form>
      )}

      <h2>All Students</h2>

      {loading ? (
        <p>Loading...</p>
      ) : students.length === 0 ? (
        <p>No Students Found</p>
      ) : (
        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Class</th>
                <th>Address</th>

                {userRole === "admin" && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.class_name}</td>
                  <td>{student.address}</td>

                  {userRole === "admin" && (
                    <td>
                      <div className="actions">
                        <button
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(student.id)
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

export default Students;
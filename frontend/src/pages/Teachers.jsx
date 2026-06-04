import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Teachers.css";

const BASE_URL = "http://localhost:5000";

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  const userRole = localStorage.getItem("role");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    mobile: "",
    address: "",
  });

  // ================= FETCH TEACHERS =================
  const fetchTeachers = async () => {
    setLoading(true);

    try {
      const res = await axios.get(`${BASE_URL}/api/teachers`);
      setTeachers(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch teachers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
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
      alert("Only Admin Can Manage Teachers");
      return;
    }

    try {
      if (editId) {
        await axios.put(
          `${BASE_URL}/api/teachers/${editId}`,
          formData
        );

        alert("Teacher Updated Successfully");
      } else {
        await axios.post(
          `${BASE_URL}/api/teachers`,
          formData
        );

        alert("Teacher Added Successfully");
      }

      setFormData({
        name: "",
        email: "",
        subject: "",
        mobile: "",
        address: "",
      });

      setEditId(null);
      fetchTeachers();
    } catch (err) {
      console.log(err);
      alert("Operation Failed");
    }
  };

  // ================= EDIT =================
  const handleEdit = (teacher) => {
    setFormData({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      mobile: teacher.mobile,
      address: teacher.address,
    });

    setEditId(teacher.id);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;

    try {
      await axios.delete(`${BASE_URL}/api/teachers/${id}`);

      alert("Teacher Deleted Successfully");
      fetchTeachers();
    } catch (err) {
      console.log(err);
      alert("Delete Failed");
    }
  };

  return (
    <div className="teachers-container">
      <h2 className="teachers-title">
        {editId ? "Edit Teacher" : "Teachers Management"}
      </h2>

      {userRole === "admin" && (
        <form onSubmit={handleSubmit} className="teacher-form">
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Enter Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mobile"
            placeholder="Enter Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Enter Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId ? "Update Teacher" : "Add Teacher"}
          </button>
        </form>
      )}

      <h2>All Teachers</h2>

      {loading ? (
        <p>Loading...</p>
      ) : teachers.length === 0 ? (
        <p>No Teachers Found</p>
      ) : (
        <div className="table-container">
          <table className="teacher-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Mobile</th>
                <th>Address</th>

                {userRole === "admin" && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td>{teacher.id}</td>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.subject}</td>
                  <td>{teacher.mobile}</td>
                  <td>{teacher.address}</td>

                  {userRole === "admin" && (
                    <td>
                      <div className="actions">
                        <button
                          onClick={() =>
                            handleEdit(teacher)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(teacher.id)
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

export default Teachers;
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Students.css";

function Students() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    class_name: "",
    address: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios
      .get("http://localhost:5000/api/students")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
      });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, class_name, address } = formData;

    if (!name || !email || !phone || !class_name || !address) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/students", formData);

      alert("Student Added Successfully");

      setFormData({
        name: "",
        email: "",
        phone: "",
        class_name: "",
        address: "",
      });

      fetchStudents();
    } catch (error) {
      console.error("Add Error:", error);
      alert("Failed to Add Student");
    }
  };

  return (
    <div className="students-container">

      {/* FORM SECTION */}
      <h2>Add Student</h2>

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

        <button type="submit">Add Student</button>
      </form>

      <hr />

      {/* TABLE SECTION */}
      <h2>Students List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Class</th>
            <th>Address</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.class_name}</td>
                <td>{student.address}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No Students Found</td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Students;
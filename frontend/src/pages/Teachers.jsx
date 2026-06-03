import React, { useEffect, useState } from "react";
import axios from "axios";

function Teachers() {
  const [teachers, setTeachers] = useState([]);

  // GET USER ROLE FROM LOCALSTORAGE
  // Example: admin / teacher / student
  const userRole = localStorage.getItem("role");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
  });

  // FETCH TEACHERS
  const fetchTeachers = () => {
    axios
      .get("http://localhost:5000/api/teachers")
      .then((res) => setTeachers(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD TEACHER
  const handleSubmit = (e) => {
    e.preventDefault();

    // ONLY ADMIN CAN ADD
    if (userRole !== "admin") {
      alert("Only Admin Can Add Teachers");
      return;
    }

    axios
      .post("http://localhost:5000/api/teachers", formData)
      .then((res) => {
        alert("Teacher Added Successfully");

        setFormData({
          name: "",
          email: "",
          subject: "",
        });

        fetchTeachers();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Teachers</h2>

      {/* ONLY ADMIN CAN SEE FORM */}
      {userRole === "admin" && (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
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

          <button type="submit">Add Teacher</button>
        </form>
      )}

      {/* TEACHERS TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
          </tr>
        </thead>

        <tbody>
          {teachers.map((teacher) => (
            <tr key={teacher.id}>
              <td>{teacher.id}</td>
              <td>{teacher.name}</td>
              <td>{teacher.email}</td>
              <td>{teacher.subject}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Teachers;
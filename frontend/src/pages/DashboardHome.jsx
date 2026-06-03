// src/pages/DashboardHome.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function DashboardHome() {

  const [dashboardData, setDashboardData] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    attendancePercentage: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchDashboardData();

  }, []);
  const navigate = useNavigate();
  // FETCH DASHBOARD DATA
  const fetchDashboardData = async () => {

    try {

      const token = localStorage.getItem("token");

      // FETCH STUDENTS
      const studentsRes = await axios.get(
        "http://localhost:5000/api/students",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // FETCH TEACHERS
      const teachersRes = await axios.get(
        "http://localhost:5000/api/teachers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // GET COUNTS
      const totalStudents = studentsRes.data.length;
      const totalTeachers = teachersRes.data.length;

      // ATTENDANCE CALCULATION
      // EXAMPLE:
      // IF STUDENT HAS status = "Present"

      let presentCount = 0;

      studentsRes.data.forEach((student) => {
        if (student.attendance === "Present") {
          presentCount++;
        }
      });

      const attendancePercentage =
        totalStudents > 0
          ? ((presentCount / totalStudents) * 100).toFixed(0)
          : 0;

      // SET DATA
      setDashboardData({
        totalStudents,
        totalTeachers,
        attendancePercentage,
      });

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  // LOADING
  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  return (
    <div className="dashboard-home">

      <h1>Dashboard</h1>

      <div className="cards">

        {/* TOTAL STUDENTS */}

        <div
          className="card"
          onClick={() => navigate("/dashboard/students")}
          style={{ cursor: "pointer" }}
        >
          <h2>{dashboardData.totalStudents}</h2>
          <p>Total Students</p>
        </div>

        {/* TOTAL TEACHERS */}
        <div
          className="card"
          onClick={() => navigate("/dashboard/teachers")}
          style={{ cursor: "pointer" }}
        >
          <h2>{dashboardData.totalTeachers}</h2>
          <p>Total Teachers</p>
        </div>




        <div
          className="card"
          onClick={() => navigate("/dashboard/attendance")}
          style={{ cursor: "pointer" }}
        >
        <h2>{dashboardData.attendancePercentage}%</h2>
          <p> Attendance</p>
        </div>
    </div>

    </div >
  );
}





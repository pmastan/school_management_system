import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">My Dashboard</h2>

      <NavLink to="/dashboard" end>Dashboard</NavLink>
       <NavLink to="/dashboard/teachers">Teachers</NavLink>
    <NavLink to="/dashboard/students">Students</NavLink>
    <NavLink to="/dashboard/attendance">Attendance</NavLink>
      <NavLink to="/dashboard/settings">Settings</NavLink>
    </div>
  );
}
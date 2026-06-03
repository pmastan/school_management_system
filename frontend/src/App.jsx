import { Routes, Route } from "react-router-dom";

import DashboardLayout from "./layout/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import Teachers from "./pages/Teachers";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Settings from "./pages/Settings";

import Login from "./pages/Login";

export default function App() {
  return (
    <Routes>

      {/* LOGIN PAGE DEFAULT */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />

      {/* DASHBOARD */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="students" element={<Students />} />
         <Route path="attendance" element={<Attendance />} />
        <Route path="settings" element={<Settings />} />
      </Route>

    </Routes>
  );
}
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Outlet } from "react-router-dom";

import "./DashboardLayout.css";
export default function DashboardLayout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Topbar />
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
import { useNavigate } from "react-router-dom";

export default function Topbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    // NAVIGATE TO LOGIN PAGE
    navigate("/login");
  };

  return (
    <div className="topbar">
      <h3>Admin Panel</h3>

      <button className="btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
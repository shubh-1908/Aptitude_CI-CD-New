import { Link, Outlet, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  
const handleLogout = () => {
  localStorage.clear();
  navigate("/");
};


  return (
    <div className="admin-layout">

      {/* LEFT SIDEBAR */}
      <aside className="sidebar">

        <nav className="menu">
          
          {/* ⭐FIXED: small 's' */}
          <Link to="/admin/students" className="menu-item">Students</Link>

          <Link to="/admin/upload-questions" className="menu-item">Upload Questions</Link>
          <Link to="/admin/live-camera" className="menu-item">Live Camera</Link>
          <Link to="/admin/AdminWarnings" className="menu-item">AdminWarnings</Link>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* RIGHT PANEL */}
      <div className="main-content">

        {/* TOP BAR */}
        <header className="topbar">
          <h1 className="topbar-title">Admin Dashboard</h1>

          <div className="topbar-profile">
            <div className="profile-circle">AD</div>
            <div>
              <p className="profile-name">Admin User</p>
              <p className="profile-email">admin@techhire.com</p>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="content-area">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

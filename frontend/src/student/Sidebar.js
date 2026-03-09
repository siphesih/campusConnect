// src/Admin/Sidebar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../student/campusConnect.css"; // ✅ ensures consistent styling

const Sidebar = () => {
  const location = useLocation();

  // ✅ Highlight active route
  const isActive = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <div className="sidebar d-none d-lg-block">
      <nav className="sidebar-nav">
        <Link className={isActive("/dashboard")} to="/dashboard">
          Dashboard
        </Link>
        <Link className={isActive("/academic-support")} to="/academic-support">
          Academic Support
        </Link>
        <Link className={isActive("/announcements")} to="/announcements">
          Announcements
        </Link>
        <Link className={isActive("/track-requests")} to="/track-requests">
          My Requests
        </Link>
        <Link className={isActive("/feedback")} to="/feedback">
          Feedback
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;

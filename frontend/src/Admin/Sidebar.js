import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./campusConnect.css";

const Sidebar = ({ userType = "admin" }) => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  // For admin, we'll use hash links to scroll to sections
  const handleNavClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sidebar d-none d-lg-block">
      <nav className="sidebar-nav">
        <a 
          className={location.hash === '#dashboard' ? "nav-link active" : "nav-link"}
          onClick={() => handleNavClick('dashboard')}
          href="#dashboard"
        >
          Dashboard
        </a>
        <a 
          className={location.hash === '#users-section' ? "nav-link active" : "nav-link"}
          onClick={() => handleNavClick('users-section')}
          href="#users-section"
        >
          Users
        </a>
        <a 
          className={location.hash === '#requests-section' ? "nav-link active" : "nav-link"}
          onClick={() => handleNavClick('requests-section')}
          href="#requests-section"
        >
          Service Requests
        </a>
        <a 
          className={location.hash === '#announcements-section' ? "nav-link active" : "nav-link"}
          onClick={() => handleNavClick('announcements-section')}
          href="#announcements-section"
        >
          Announcements
        </a>
        <a 
          className={location.hash === '#feedback-section' ? "nav-link active" : "nav-link"}
          onClick={() => handleNavClick('feedback-section')}
          href="#feedback-section"
        >
          Feedback
        </a>
        <a 
          className={location.hash === '#statistics-section' ? "nav-link active" : "nav-link"}
          onClick={() => handleNavClick('statistics-section')}
          href="#statistics-section"
        >
          Statistics
        </a>
      </nav>
    </div>
  );
};

export default Sidebar;
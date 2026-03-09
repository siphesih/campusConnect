// Navbar.jsx (in Admin folder)
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";
import Login from "../Login/Login";

const Navbar = ({ userRole, userName = "John", onLogout, onLoginSuccess }) => {
  const [showLogin, setShowLogin] = useState(false);

  const openLogin = () => setShowLogin(true);
  const closeLogin = () => setShowLogin(false);

  const handleLoginSuccess = (userData) => {
    // Call the parent's onLoginSuccess
    if (onLoginSuccess) {
      onLoginSuccess(userData);
    }
    closeLogin();
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">CampusConnect</Link>
        </div>

        <ul className="navbar-menu">
          {userRole ? (
            // LOGGED IN - Show greeting
            <li className="user-greeting">
              <span>Hi {userName}! ({userRole})</span>
              <button onClick={onLogout} className="logout-btn">Logout</button>
            </li>
          ) : (
            // NOT LOGGED IN - Show Register and Login
            <>
              <li><Link to="/register">Register</Link></li>
              <li>
                <button onClick={openLogin} className="login-btn">Login</button>
              </li>
            </>
          )}
        </ul>
      </nav>

      {/* Login modal */}
      {showLogin && (
        <Login 
          onClose={closeLogin} 
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
};

export default Navbar;
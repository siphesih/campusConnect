// Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import Navbar from "../Admin/Navbar";
import Home from "../Landing/Home";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("student"); // default role

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      username: e.target.username.value,
      password: e.target.password.value,
      role,
    };

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message);
        // Redirect based on role
        if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard"); // or student dashboard if exists
        }
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("login-overlay")) {
      navigate("/"); // click outside goes home
    }
  };

  const handleClose = () => {
    navigate("/"); // click × goes home
  };

  return (
    <div>
      <Navbar />
      <Home />

      <div className="login-overlay" onClick={handleOverlayClick}>
        <div className="login-popup" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={handleClose}>
            ×
          </button>

          <div className="login-header">
            <div className="shield-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              </svg>
            </div>
            <h1>
              Login <span>Account</span>
            </h1>
            <p>CampusConnect Portal</p>
          </div>

          <div className="login-body">
            <form onSubmit={handleSubmit}>
              <label>Username:</label>
              <input
                name="username"
                type="text"
                className="form-control"
                placeholder="Enter username"
                required
              />

              <label>Password:</label>
              <input
                name="password"
                type="password"
                className="form-control"
                placeholder="Enter password"
                required
              />

              <label>Select Role:</label>
              <select
                className="form-control"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>

              <button type="submit" className="btn-login" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

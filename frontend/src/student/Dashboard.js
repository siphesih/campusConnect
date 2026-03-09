// src/student/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar"; // ✅ Reusable sidebar
import "./campusConnect.css";

// ✅ Replace these paths with your actual ones later
import TotalIcon from "./Total_requests.png";
import PendingIcon from "./pending.png";
import ApprovedIcon from "./approved.png";
import CompletedIcon from "./Completed.png";

const Dashboard = () => {
  const [user, setUser] = useState({ name: "Student" });
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    completed: 0,
  });
  const [announcements, setAnnouncements] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // ✅ Replace with real API calls later
    setUser({ name: "John Doe" });
    setStats({ total: 12, pending: 3, approved: 5, completed: 4 });
    setAnnouncements([
      {
        title: "Semester Break",
        content: "Semester break starts next week...",
        date: "2026-02-12",
        type: "info",
      },
      {
        title: "Library Update",
        content: "Library will be closed for maintenance...",
        date: "2026-02-10",
        type: "warning",
      },
    ]);
    setRequests([
      {
        subject: "Transcript Request",
        type: "Academic",
        dateCreated: "2026-02-08",
        status: "pending",
      },
      {
        subject: "Counselling Session",
        type: "Support",
        dateCreated: "2026-02-07",
        status: "approved",
      },
    ]);
  }, []);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString();
  };

  const getStatusBadge = (status) => {
    let colorClass = "";
    switch (status) {
      case "pending":
        colorClass = "badge-warning";
        break;
      case "approved":
        colorClass = "badge-success";
        break;
      case "completed":
        colorClass = "badge-primary";
        break;
      default:
        colorClass = "badge-secondary";
    }
    return <span className={`badge ${colorClass}`}>{status}</span>;
  };

  return (
    <div>
      

      <div className="container-fluid dashboard-container">
        <div className="row">
          {/* ✅ Sidebar now imported */}
          <div className="col-lg-2">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col-lg-10 main-content">
            <div className="page-header">
              <h2>
                Welcome back, <span>{user.name.split(" ")[0]}</span>!
              </h2>
              <p>Here is an overview of your campus services and activities.</p>
            </div>

            {/* Stats Cards */}
            <div className="row mb-4">
              <div className="col-md-3 col-sm-6 mb-3">
                <div className="stat-card">
                  <img
                    src={TotalIcon}
                    alt="Total Requests"
                    className="stat-image"
                  />
                  <div className="stat-value">{stats.total}</div>
                  <div className="stat-label">Total Requests</div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-3">
                <div className="stat-card">
                  <img
                    src={PendingIcon}
                    alt="Pending"
                    className="stat-image"
                  />
                  <div className="stat-value">{stats.pending}</div>
                  <div className="stat-label">Pending</div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-3">
                <div className="stat-card">
                  <img
                    src={ApprovedIcon}
                    alt="Approved"
                    className="stat-image"
                  />
                  <div className="stat-value">{stats.approved}</div>
                  <div className="stat-label">Approved</div>
                </div>
              </div>

              <div className="col-md-3 col-sm-6 mb-3">
                <div className="stat-card">
                  <img
                    src={CompletedIcon}
                    alt="Completed"
                    className="stat-image"
                  />
                  <div className="stat-value">{stats.completed}</div>
                  <div className="stat-label">Completed</div>
                </div>
              </div>
            </div>

            <div className="row">
              {/* Announcements */}
              <div className="col-lg-7 mb-4">
                <div className="content-card">
                  <div className="card-header">
                    <h5>Recent Announcements</h5>
                  </div>
                  <div className="card-body">
                    {announcements.length === 0 ? (
                      <p>No announcements available</p>
                    ) : (
                      announcements.map((a, idx) => (
                        <div key={idx} className="announcement-item">
                          <div className="announcement-date">
                            {formatDate(a.date)}
                          </div>
                          <h6>{a.title}</h6>
                          <p>{a.content.substring(0, 100)}...</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Actions & Requests */}
              <div className="col-lg-5 mb-4">
                <div className="content-card mb-4">
                  <div className="card-header">
                    <h5>Quick Actions</h5>
                  </div>
                  <div className="card-body d-grid gap-2">
                    <Link to="/academic-support" className="btn btn-primary">
                      Request Academic Support
                    </Link>
                    <Link
                      to="/track-requests"
                      className="btn btn-outline-primary"
                    >
                      Track My Requests
                    </Link>
                    <Link to="/feedback" className="btn btn-outline-secondary">
                      Submit Feedback
                    </Link>
                  </div>
                </div>

                <div className="content-card">
                  <div className="card-header">
                    <h5>Recent Requests</h5>
                  </div>
                  <div className="card-body">
                    {requests.length === 0 ? (
                      <p>No requests yet. Create your first request!</p>
                    ) : (
                      requests.map((r, idx) => (
                        <div
                          key={idx}
                          className="list-group-item d-flex justify-content-between align-items-start"
                        >
                          <div>
                            <h6>{r.subject}</h6>
                            <small>
                              {r.type} - {formatDate(r.dateCreated)}
                            </small>
                          </div>
                          {getStatusBadge(r.status)}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Main Content */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
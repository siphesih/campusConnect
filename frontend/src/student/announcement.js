import React, { useEffect, useState } from "react";
import Navbar from "../Admin/Navbar";
import Sidebar from "./Sidebar";
import "./campusConnect.css";

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/announcements");
        if (!response.ok) throw new Error("Failed to fetch announcements");
        const data = await response.json();
        setAnnouncements(data);
      } catch (err) {
        console.error("Error fetching announcements:", err);
        setError("Unable to load announcements. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchAnnouncements();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getTagClass = (title) => {
    const t = title?.toLowerCase() || "";
    if (t.includes("urgent")) return "urgent";
    if (t.includes("event")) return "event";
    return "notice";
  };

  return (
    <div>
      <Navbar />
      <div className="container-fluid dashboard-container">
        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-2">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col-lg-10 main-content">
            <div className="page-header">
              <h2>📢 Campus Announcements</h2>
              <p>Stay informed about the latest updates, notices, and events.</p>
            </div>

            {loading && (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-3">Loading announcements...</p>
              </div>
            )}

            {error && (
              <div className="alert alert-danger text-center">{error}</div>
            )}

            {!loading && announcements.length === 0 && (
              <div className="empty-state">
                <i className="bi bi-megaphone" style={{ fontSize: "3rem" }}></i>
                <h5>No Announcements Yet</h5>
                <p>Announcements will appear here once published by administrators.</p>
              </div>
            )}

            {!loading && announcements.length > 0 && (
              <div className="content-card">
                <div className="card-header">
                  <h5>Latest Announcements</h5>
                </div>
                <div className="card-body p-0">
                  {announcements.map((item) => (
                    <div key={item.id} className="announcement-item">
                      <div className="announcement-date">
                        Published: {formatDate(item.published_date)}{" "}
                        {item.expiry_date && (
                          <span className="text-muted ms-2">
                            | Expires: {formatDate(item.expiry_date)}
                          </span>
                        )}
                      </div>
                      <h6>{item.title}</h6>
                      <p>{item.content}</p>
                      <span
                        className={`announcement-tag ${getTagClass(item.title)}`}
                      >
                        {getTagClass(item.title).toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;

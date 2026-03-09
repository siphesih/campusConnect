// src/student/AcademicSupport.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../Admin/Navbar";
import Sidebar from "./Sidebar";
import "./campusConnect.css";

const AcademicSupport = () => {
  const [formData, setFormData] = useState({
    requestType: "",
    subject: "",
    preferredDate: "",
    preferredTime: "",
    description: "",
    urgency: "Normal",
  });

  const [alert, setAlert] = useState(null);

  // ✅ Set minimum date to today
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setFormData((prev) => ({ ...prev, preferredDate: today }));
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  // ✅ UPDATED: Async API call to backend
  const createRequest = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/support-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1, // 👈 if you have login, replace this with the logged-in user ID
          requestType: formData.requestType,
          subject: formData.subject,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          description: formData.description,
          urgency: formData.urgency,
        }),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error submitting support request:", error);
      return { success: false, message: "Network error. Please try again later." };
    }
  };

  // ✅ UPDATED: handleSubmit now uses async/await
  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await createRequest();

    if (result.success) {
      setAlert({
        type: "success",
        message:
          "Your support request has been submitted successfully! You can track its status in the 'My Requests' section.",
      });
      setFormData({
        requestType: "",
        subject: "",
        preferredDate: formData.preferredDate,
        preferredTime: "",
        description: "",
        urgency: "Normal",
      });
    } else {
      setAlert({
        type: "danger",
        message: result.message || "Failed to submit request. Please try again.",
      });
    }
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-2 sidebar d-none d-lg-block">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col-lg-10 main-content">
            <div className="page-header">
              <h2>Request Academic Support</h2>
              <p>
                Submit a request for tutoring sessions, academic consultations,
                or other learning assistance.
              </p>
            </div>

            <div className="row">
              {/* Left: Form */}
              <div className="col-lg-8">
                <div className="content-card">
                  <div className="card-header">
                    <h5>New Support Request</h5>
                  </div>
                  <div className="card-body">
                    {alert && (
                      <div className={`alert alert-${alert.type}`} role="alert">
                        {alert.message}
                      </div>
                    )}

                    <form onSubmit={handleSubmit}>
                      {/* Request Type */}
                      <div className="mb-3">
                        <label htmlFor="requestType" className="form-label">
                          Request Type
                        </label>
                        <select
                          className="form-select"
                          id="requestType"
                          value={formData.requestType}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select request type</option>
                          <option value="Tutoring">Tutoring Session</option>
                          <option value="Consultation">Academic Consultation</option>
                          <option value="Study Group">Study Group Request</option>
                          <option value="Writing Help">Writing Assistance</option>
                          <option value="Lab Support">Laboratory Support</option>
                          <option value="Research Help">Research Assistance</option>
                        </select>
                      </div>

                      {/* Subject */}
                      <div className="mb-3">
                        <label htmlFor="subject" className="form-label">
                          Subject/Course
                        </label>
                        <select
                          className="form-select"
                          id="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select subject area</option>
                          <option value="Mathematics">Mathematics</option>
                          <option value="Physics">Physics</option>
                          <option value="Chemistry">Chemistry</option>
                          <option value="Biology">Biology</option>
                          <option value="Computer Science">Computer Science</option>
                          <option value="Programming">Programming</option>
                          <option value="Statistics">Statistics</option>
                          <option value="Economics">Economics</option>
                          <option value="Accounting">Accounting</option>
                          <option value="English">English Language</option>
                          <option value="Business Studies">Business Studies</option>
                          <option value="Psychology">Psychology</option>
                          <option value="Engineering">Engineering</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      {/* Date */}
                      <div className="mb-3">
                        <label htmlFor="preferredDate" className="form-label">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          id="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      {/* Time */}
                      <div className="mb-3">
                        <label htmlFor="preferredTime" className="form-label">
                          Preferred Time
                        </label>
                        <select
                          className="form-select"
                          id="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select preferred time</option>
                          <option value="Morning (8AM-12PM)">Morning (8AM-12PM)</option>
                          <option value="Afternoon (12PM-4PM)">Afternoon (12PM-4PM)</option>
                          <option value="Evening (4PM-8PM)">Evening (4PM-8PM)</option>
                        </select>
                      </div>

                      {/* Description */}
                      <div className="mb-3">
                        <label htmlFor="description" className="form-label">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          id="description"
                          rows="4"
                          placeholder="Please describe what you need help with..."
                          value={formData.description}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      {/* Urgency */}
                      <div className="mb-3">
                        <label htmlFor="urgency" className="form-label">
                          Urgency Level
                        </label>
                        <select
                          className="form-select"
                          id="urgency"
                          value={formData.urgency}
                          onChange={handleChange}
                        >
                          <option value="Normal">Normal</option>
                          <option value="High">High - Need help soon</option>
                          <option value="Urgent">
                            Urgent - Exam/Assignment coming up
                          </option>
                        </select>
                      </div>

                      {/* Buttons */}
                      <div className="d-flex gap-2">
                        <button type="submit" className="btn btn-primary">
                          Submit Request
                        </button>
                        <button
                          type="reset"
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            setFormData({
                              requestType: "",
                              subject: "",
                              preferredDate: formData.preferredDate,
                              preferredTime: "",
                              description: "",
                              urgency: "Normal",
                            })
                          }
                        >
                          Clear Form
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>

              {/* Right Info Panel */}
              <div className="col-lg-4">
                {/* (Unchanged informational section) */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AcademicSupport;

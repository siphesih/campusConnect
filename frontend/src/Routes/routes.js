// routes.js
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// ✅ Import all your pages/components
//import Navbar from "../Admin/Navbar";
import Home from "../Landing/Home";
import Login from "../Login/adminLogin";
import Admin from "../Admin/Admin";
import Register from "../Login/Register";
import Dashboard from "../student/Dashboard";
import AcademicSupport from "../student/AcademicSupport";
import Announcements from "../student/announcement";

// ✅ Centralized routing component


const AppRoutes = () => {
  return (
    <Routes>
      {/* Home Page (with Navbar) */}
      <Route
        path="/"
        element={ 
          <>
            <Home />
          </>
        }
      />

      {/* Login Page (standalone with Home+Navbar background popup) */}
      <Route path="/login" element={<Login />} />

      {/* Admin Dashboard */}
      <Route path="/admin" element={<Admin />} />

      {/* Fallback route - redirect to Home */}
      <Route path="*" element={<Navigate to="/" replace />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/academic-support" element={<AcademicSupport />} />

      <Route path="/announcements" element={<Announcements />} />

    </Routes>
  );
};

export default AppRoutes;

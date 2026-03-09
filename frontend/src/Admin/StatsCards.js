// components/admin/StatsCards.jsx
import React from 'react';

const StatsCards = ({ stats, totalRequests }) => {
  return (
    <div className="row g-4 mb-5">
      <div className="col-6 col-lg-3">
        <div className="stat-card">
          <div className="stat-icon blue">
            <i className="bi bi-people-fill"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{totalRequests}</div>
            <div className="stat-label">Total Requests</div>
            <span className="stat-change positive">
              <i className="bi bi-arrow-up"></i> Active requests
            </span>
          </div>
        </div>
      </div>
      <div className="col-6 col-lg-3">
        <div className="stat-card">
          <div className="stat-icon red">
            <i className="bi bi-clipboard-check"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending Requests</div>
            <span className="stat-change negative">
              <i className="bi bi-clock"></i> Awaiting action
            </span>
          </div>
        </div>
      </div>
      <div className="col-6 col-lg-3">
        <div className="stat-card">
          <div className="stat-icon dark">
            <i className="bi bi-clock-history"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.inProgress}</div>
            <div className="stat-label">In Progress</div>
            <span className="stat-change positive">
              <i className="bi bi-gear"></i> Being handled
            </span>
          </div>
        </div>
      </div>
      <div className="col-6 col-lg-3">
        <div className="stat-card">
          <div className="stat-icon blue">
            <i className="bi bi-check-circle"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.resolved}</div>
            <div className="stat-label">Resolved</div>
            <span className="stat-change positive">
              <i className="bi bi-star-fill"></i> Completed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
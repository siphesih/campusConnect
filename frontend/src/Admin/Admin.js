// Admin.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [serviceRequests, setServiceRequests] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [users, setUsers] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State for modals
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);
  
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    published_date: '',
    expiry_date: '',
    status: 'Active'
  });
  
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    user_type: 'student',
    contact: '',
    status: 'active'
  });
  
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState('');

  // Fetch functions
  const fetchServiceRequests = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:5000/api/support-requests');
      if (!response.ok) throw new Error('Failed to fetch service requests');
      const data = await response.json();
      setServiceRequests(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching service requests:', err);
    }
  }, []);

  const fetchAnnouncements = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:5000/api/announcements");
      if (!response.ok) throw new Error("Failed to fetch announcements");
      const data = await response.json();
      setAnnouncements(data);
    } catch (err) {
      console.error("Error fetching announcements:", err);
    }
  }, []);

  // Fetch users with proper field mapping
  const fetchUsers = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:5000/api/users");
      if (!response.ok) throw new Error("Failed to fetch users");
      const data = await response.json();
      
      // Map backend fields to frontend expected fields
      const mappedUsers = data.map(user => ({
        id: user.id,
        name: user.username,
        email: user.email,
        user_type: user.role,
        contact: user.contact || '',
        status: user.status || 'active',
        created_at: user.created_at
      }));
      
      setUsers(mappedUsers);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  }, []);

  const fetchFeedback = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:5000/api/feedback");
      if (!response.ok) throw new Error("Failed to fetch feedback");
      const data = await response.json();
      setFeedback(data);
    } catch (err) {
      console.error("Error fetching feedback:", err);
    }
  }, []);

  // Fetch all data from backend
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchServiceRequests(),
        fetchAnnouncements(),
        fetchUsers(),
        fetchFeedback()
      ]);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  }, [fetchServiceRequests, fetchAnnouncements, fetchUsers, fetchFeedback]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // Handle add/edit user
  const handleAddUser = async (e) => {
    e.preventDefault();
    setModalLoading(true);
    setModalError('');

    try {
      // Map frontend fields to backend expected fields
      const userData = {
        username: newUser.name,
        email: newUser.email,
        role: newUser.user_type,
        contact: newUser.contact,
        status: newUser.status
      };

      // Only include password if provided
      if (newUser.password) {
        userData.password = newUser.password;
      }

      const url = editingUser 
        ? `http://localhost:5000/api/users/${editingUser.id}`
        : 'http://localhost:5000/api/users';
      
      const method = editingUser ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const responseData = await response.json();
      
      if (!response.ok) {
        throw new Error(
          responseData.message || 
          (editingUser ? 'Failed to update user' : 'Failed to create user')
        );
      }

      await fetchUsers();
      
      setShowUserModal(false);
      setEditingUser(null);
      setNewUser({
        name: '',
        email: '',
        password: '',
        user_type: 'student',
        contact: '',
        status: 'active'
      });
      
      alert(editingUser ? 'User updated successfully!' : 'User created successfully!');
      
    } catch (err) {
      setModalError(err.message);
      console.error('Error:', err);
    } finally {
      setModalLoading(false);
    }
  };

  // Handle edit user
  const handleEditUser = (user) => {
    setEditingUser(user);
    setNewUser({
      name: user.name,
      email: user.email,
      password: '',
      user_type: user.user_type || 'student',
      contact: user.contact || '',
      status: user.status || 'active'
    });
    setShowUserModal(true);
  };

  // Handle delete user
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: 'DELETE',
      });

      const responseData = await response.json();
      
      if (!response.ok) {
        throw new Error(responseData.message || 'Failed to delete user');
      }
      
      await fetchUsers();
      alert('User deleted successfully!');
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Failed to delete user');
    }
  };

  // Handle add/edit announcement
  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    setModalLoading(true);
    setModalError('');

    try {
      const url = editingAnnouncement 
        ? `http://localhost:5000/api/announcements/${editingAnnouncement.id}`
        : 'http://localhost:5000/api/announcements';
      
      const method = editingAnnouncement ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAnnouncement),
      });

      if (!response.ok) {
        throw new Error(
          editingAnnouncement 
            ? 'Failed to update announcement' 
            : 'Failed to create announcement'
        );
      }

      await fetchAnnouncements();
      
      setShowAnnouncementModal(false);
      setEditingAnnouncement(null);
      setNewAnnouncement({
        title: '',
        content: '',
        published_date: '',
        expiry_date: '',
        status: 'Active'
      });
      
      alert(
        editingAnnouncement 
          ? 'Announcement updated successfully!' 
          : 'Announcement created successfully!'
      );
      
    } catch (err) {
      setModalError(err.message);
      console.error('Error:', err);
    } finally {
      setModalLoading(false);
    }
  };

  // Handle delete announcement
  const handleDeleteAnnouncement = async (id) => {
    if (!window.confirm('Are you sure you want to delete this announcement?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/announcements/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete announcement');
      
      await fetchAnnouncements();
      alert('Announcement deleted successfully!');
    } catch (err) {
      console.error('Error deleting announcement:', err);
      alert('Failed to delete announcement');
    }
  };

  // Handle edit announcement
  const handleEditAnnouncement = (announcement) => {
    setEditingAnnouncement(announcement);
    setNewAnnouncement({
      title: announcement.title,
      content: announcement.content,
      published_date: announcement.published_date?.split('T')[0] || '',
      expiry_date: announcement.expiry_date?.split('T')[0] || '',
      status: announcement.status
    });
    setShowAnnouncementModal(true);
  };

  // Handle delete service request
  const handleDeleteRequest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service request?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/support-requests/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete request');
      
      await fetchServiceRequests();
      alert('Service request deleted successfully!');
    } catch (err) {
      console.error('Error deleting request:', err);
      alert('Failed to delete request');
    }
  };

  // Handle update request status
  const handleUpdateRequestStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/support-requests/${id}/status`, 
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) throw new Error('Failed to update status');
      
      await fetchServiceRequests();
      alert('Status updated successfully!');
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status');
    }
  };

  // Handle delete feedback
  const handleDeleteFeedback = async (id) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/feedback/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete feedback');
      
      await fetchFeedback();
      alert('Feedback deleted successfully!');
    } catch (err) {
      console.error('Error deleting feedback:', err);
      alert('Failed to delete feedback');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAnnouncement(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUserInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogout = () => {
    navigate('/login');
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Helper function to get status badge class
  const getStatusBadgeClass = (status) => {
    switch(status?.toLowerCase()) {
      case 'pending':
        return 'badge-status pending';
      case 'in-progress':
      case 'in progress':
        return 'badge-status in-progress';
      case 'resolved':
        return 'badge-status resolved';
      default:
        return 'badge-status pending';
    }
  };

  // Helper function to get priority badge class
  const getPriorityBadgeClass = (priority) => {
    switch(priority?.toLowerCase()) {
      case 'high':
        return 'badge-status pending';
      case 'medium':
        return 'badge-status in-progress';
      case 'low':
        return 'badge-status resolved';
      default:
        return 'badge-status pending';
    }
  };

  // Calculate statistics
  const getRequestStats = () => {
    const total = serviceRequests.length;
    const pending = serviceRequests.filter(req => 
      req.status?.toLowerCase() === 'pending' || !req.status
    ).length;
    const inProgress = serviceRequests.filter(req => 
      req.status?.toLowerCase() === 'in-progress' || 
      req.status?.toLowerCase() === 'in progress'
    ).length;
    const resolved = serviceRequests.filter(req => 
      req.status?.toLowerCase() === 'resolved'
    ).length;
    
    return { total, pending, inProgress, resolved };
  };

  const stats = getRequestStats();

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="navbar navbar-admin sticky-top">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="navbar-brand">
            <i className="bi bi-shield-check"></i>
            CampusConnect <span style={{color: 'var(--tut-red)'}}>Admin</span>
            <span className="badge-admin">Super Admin</span>
          </div>
          <button onClick={handleLogout} className="btn-logout">
            <i className="bi bi-box-arrow-right"></i>
            Logout
          </button>
        </div>
      </nav>

      {/* ===== MAIN CONTENT ===== */}
      <div className="admin-main">
        <div className="container">

          {/* ===== STAT CARDS ===== */}
          <div className="row g-4 mb-5">
            <div className="col-6 col-lg-3">
              <div className="stat-card">
                <div className="stat-icon blue">
                  <i className="bi bi-people-fill"></i>
                </div>
                <div className="stat-content">
                  <div className="stat-value">{users.length}</div>
                  <div className="stat-label">Total Users</div>
                  <span className="stat-change positive">
                    <i className="bi bi-arrow-up"></i> Registered users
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
                  <div className="stat-value">{serviceRequests.length}</div>
                  <div className="stat-label">Total Requests</div>
                  <span className="stat-change positive">
                    <i className="bi bi-arrow-up"></i> Active requests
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

          {/* ===== TABBED PANEL ===== */}
          <div className="admin-tabs">
            <ul className="nav nav-tabs" id="adminTabs" role="tablist">
              <li className="nav-item" role="presentation">
                <button 
                  className="nav-link active" 
                  id="users-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#users" 
                  type="button" 
                  role="tab"
                >
                  <i className="bi bi-people tab-icon"></i>
                  Users
                  {users.length > 0 && (
                    <span className="badge bg-primary ms-2">{users.length}</span>
                  )}
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button 
                  className="nav-link" 
                  id="requests-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#requests" 
                  type="button" 
                  role="tab"
                >
                  <i className="bi bi-clipboard-data tab-icon"></i>
                  Service Requests
                  {serviceRequests.length > 0 && (
                    <span className="badge bg-danger ms-2">{serviceRequests.length}</span>
                  )}
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button 
                  className="nav-link" 
                  id="announcements-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#announcements" 
                  type="button" 
                  role="tab"
                >
                  <i className="bi bi-megaphone tab-icon"></i>
                  Announcements
                  {announcements.length > 0 && (
                    <span className="badge bg-success ms-2">{announcements.length}</span>
                  )}
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button 
                  className="nav-link" 
                  id="feedback-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#feedback" 
                  type="button" 
                  role="tab"
                >
                  <i className="bi bi-chat-square-text tab-icon"></i>
                  Feedback
                  {feedback.length > 0 && (
                    <span className="badge bg-info ms-2">{feedback.length}</span>
                  )}
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button 
                  className="nav-link" 
                  id="stats-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#statistics" 
                  type="button" 
                  role="tab"
                >
                  <i className="bi bi-bar-chart tab-icon"></i>
                  Statistics
                </button>
              </li>
            </ul>

            <div className="tab-content" id="adminTabContent">

              {/* ===== USERS TAB ===== */}
              <div className="tab-pane fade show active" id="users" role="tabpanel">
                <div className="panel-header">
                  <div className="panel-icon">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <div>
                    <h5>User Management</h5>
                    <div className="panel-subtitle">
                      Manage all registered users and their permissions
                    </div>
                  </div>
                  <div className="ms-auto">
                    <button
                      className="btn-action edit"
                      onClick={() => {
                        setEditingUser(null);
                        setNewUser({
                          name: '',
                          email: '',
                          password: '',
                          user_type: 'student',
                          contact: '',
                          status: 'active',
                        });
                        setShowUserModal(true);
                      }}
                    >
                      <i className="bi bi-plus-circle"></i> Add User
                    </button>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="table table-admin">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Email</th>
                        <th>Contact</th>
                        <th>Registered</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.length > 0 ? (
                        users.map((user) => (
                          <tr key={user.id}>
                            <td>{user.name || 'Unnamed'}</td>
                            <td>
                              <span
                                className={`badge ${
                                  user.user_type === 'admin' 
                                    ? 'bg-danger' 
                                    : 'bg-primary'
                                }`}
                              >
                                {user.user_type || 'Student'}
                              </span>
                            </td>
                            <td>{user.email}</td>
                            <td>{user.contact || 'N/A'}</td>
                            <td>{user.created_at ? formatDate(user.created_at) : 'N/A'}</td>
                            <td>
                              <span
                                className={`badge ${
                                  user.status === 'active' 
                                    ? 'bg-success' 
                                    : 'bg-secondary'
                                }`}
                              >
                                {user.status || 'Active'}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex gap-2">
                                <button
                                  className="btn-action edit"
                                  title="Edit"
                                  onClick={() => handleEditUser(user)}
                                >
                                  <i className="bi bi-pencil"></i>
                                </button>
                                <button
                                  className="btn-action delete"
                                  title="Delete"
                                  onClick={() => handleDeleteUser(user.id)}
                                >
                                  <i className="bi bi-trash"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="empty-state">
                            <i className="bi bi-people" style={{ fontSize: '3rem' }}></i>
                            <div>No users found in the system</div>
                            <small className="text-muted d-block mt-2">
                              Add your first user to get started
                            </small>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ===== SERVICE REQUESTS TAB ===== */}
              <div className="tab-pane fade" id="requests" role="tabpanel">
                <div className="panel-header">
                  <div
                    className="panel-icon"
                    style={{
                      background: 'linear-gradient(135deg, var(--tut-red-medium) 0%, rgba(232, 53, 79, 0.1) 100%)',
                      color: 'var(--tut-red)',
                    }}
                  >
                    <i className="bi bi-clipboard-check"></i>
                  </div>
                  <div>
                    <h5>Service Requests</h5>
                    <div className="panel-subtitle">
                      Track and manage all service requests from students
                    </div>
                  </div>
                  <div className="ms-auto">
                    <button 
                      className="btn-action edit" 
                      onClick={fetchServiceRequests}
                    >
                      <i className="bi bi-arrow-repeat"></i> Refresh
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3">Loading service requests...</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-admin">
                      <thead>
                        <tr>
                          <th>Request ID</th>
                          <th>Student</th>
                          <th>Service Type</th>
                          <th>Subject</th>
                          <th>Status</th>
                          <th>Date Submitted</th>
                          <th>Priority</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {serviceRequests.length > 0 ? (
                          serviceRequests.map((request) => {
                            const user = users.find(
                              (u) => u.id?.toString() === request.user_id?.toString()
                            ) || null;

                            return (
                              <tr key={request.id}>
                                <td>
                                  <strong>#{request.id}</strong>
                                </td>
                                <td>
                                  {user ? user.name : `User #${request.user_id}`}
                                </td>
                                <td>{request.request_type}</td>
                                <td>{request.subject}</td>
                                <td>
                                  <select
                                    className={`form-select form-select-sm ${getStatusBadgeClass(
                                      request.status
                                    )}`}
                                    value={request.status || 'pending'}
                                    onChange={(e) =>
                                      handleUpdateRequestStatus(
                                        request.id, 
                                        e.target.value
                                      )
                                    }
                                  >
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="resolved">Resolved</option>
                                    <option value="cancelled">Cancelled</option>
                                  </select>
                                </td>
                                <td>{formatDate(request.created_at)}</td>
                                <td>
                                  <span className={getPriorityBadgeClass(request.urgency)}>
                                    {request.urgency || 'Normal'}
                                  </span>
                                </td>
                                <td>
                                  <div className="d-flex gap-2">
                                    <button
                                      className="btn-action edit"
                                      title="View Details"
                                    >
                                      <i className="bi bi-eye"></i>
                                    </button>
                                    <button
                                      className="btn-action delete"
                                      title="Delete"
                                      onClick={() => handleDeleteRequest(request.id)}
                                    >
                                      <i className="bi bi-trash"></i>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan="8" className="empty-state">
                              <i className="bi bi-clipboard" style={{ fontSize: '3rem' }}></i>
                              <div>No service requests found</div>
                              <small className="text-muted d-block mt-2">
                                Requests will appear here when submitted
                              </small>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* ===== ANNOUNCEMENTS TAB ===== */}
              <div className="tab-pane fade" id="announcements" role="tabpanel">
                <div className="panel-header">
                  <div 
                    className="panel-icon" 
                    style={{
                      background: 'linear-gradient(135deg, var(--tut-black-medium) 0%, rgba(34, 34, 34, 0.1) 100%)',
                      color: 'var(--tut-black)'
                    }}
                  >
                    <i className="bi bi-megaphone"></i>
                  </div>
                  <div>
                    <h5>Announcements</h5>
                    <div className="panel-subtitle">
                      Create and manage campus announcements
                    </div>
                  </div>
                  <div className="ms-auto">
                    <button 
                      className="btn-action edit" 
                      onClick={() => {
                        setEditingAnnouncement(null);
                        setNewAnnouncement({
                          title: '',
                          content: '',
                          published_date: '',
                          expiry_date: '',
                          status: 'Active'
                        });
                        setShowAnnouncementModal(true);
                      }}
                    >
                      <i className="bi bi-plus-circle"></i>
                      New Announcement
                    </button>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="table table-admin">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Content Preview</th>
                        <th>Published Date</th>
                        <th>Expiry Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {announcements.length > 0 ? (
                        announcements.map((item) => (
                          <tr key={item.id}>
                            <td>{item.title}</td>
                            <td>{item.content.substring(0, 50)}...</td>
                            <td>
                              {item.published_date 
                                ? formatDate(item.published_date) 
                                : 'N/A'
                              }
                            </td>
                            <td>
                              {item.expiry_date 
                                ? formatDate(item.expiry_date) 
                                : 'N/A'
                              }
                            </td>
                            <td>
                              <span 
                                className={`badge ${
                                  item.status === 'Active' 
                                    ? 'bg-success' 
                                    : 'bg-secondary'
                                }`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex gap-2">
                                <button 
                                  className="btn-action edit" 
                                  title="Edit" 
                                  onClick={() => handleEditAnnouncement(item)}
                                >
                                  <i className="bi bi-pencil"></i>
                                </button>
                                <button 
                                  className="btn-action delete" 
                                  title="Delete" 
                                  onClick={() => handleDeleteAnnouncement(item.id)}
                                >
                                  <i className="bi bi-trash"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="empty-state">
                            <i className="bi bi-megaphone" style={{fontSize: '3rem'}}></i>
                            <div>No announcements found</div>
                            <small className="text-muted d-block mt-2">
                              Create your first announcement to inform students
                            </small>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ===== FEEDBACK TAB ===== */}
              <div className="tab-pane fade" id="feedback" role="tabpanel">
                <div className="panel-header">
                  <div className="panel-icon">
                    <i className="bi bi-chat-left-text"></i>
                  </div>
                  <div>
                    <h5>Feedback & Reviews</h5>
                    <div className="panel-subtitle">
                      View and respond to student feedback
                    </div>
                  </div>
                  <div className="ms-auto">
                    <button 
                      className="btn-action edit" 
                      onClick={fetchFeedback}
                    >
                      <i className="bi bi-arrow-repeat"></i>
                      Refresh
                    </button>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="table table-admin">
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Subject</th>
                        <th>Rating</th>
                        <th>Comment</th>
                        <th>Date Submitted</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feedback.length > 0 ? (
                        feedback.map((item) => (
                          <tr key={item.id}>
                            <td>
                              {item.student_name || 
                               users.find(u => u.id === item.user_id)?.name || 
                               'Anonymous'}
                            </td>
                            <td>{item.subject}</td>
                            <td>
                              {[...Array(5)].map((_, i) => (
                                <i 
                                  key={i} 
                                  className={`bi bi-star${
                                    i < item.rating ? '-fill' : ''
                                  }`} 
                                  style={{
                                    color: i < item.rating ? '#FFD700' : '#ccc'
                                  }}
                                ></i>
                              ))}
                            </td>
                            <td>{item.comment?.substring(0, 50)}...</td>
                            <td>{formatDate(item.created_at)}</td>
                            <td>
                              <span 
                                className={`badge ${
                                  item.status === 'resolved' 
                                    ? 'bg-success' 
                                    : 'bg-warning'
                                }`}
                              >
                                {item.status || 'Pending'}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex gap-2">
                                <button 
                                  className="btn-action edit" 
                                  title="View Details"
                                >
                                  <i className="bi bi-eye"></i>
                                </button>
                                <button 
                                  className="btn-action delete" 
                                  title="Delete" 
                                  onClick={() => handleDeleteFeedback(item.id)}
                                >
                                  <i className="bi bi-trash"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="empty-state">
                            <i className="bi bi-chat" style={{fontSize: '3rem'}}></i>
                            <div>No feedback found</div>
                            <small className="text-muted d-block mt-2">
                              Student feedback will appear here
                            </small>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ===== STATISTICS TAB ===== */}
              <div className="tab-pane fade" id="statistics" role="tabpanel">
                <div className="panel-header">
                  <div 
                    className="panel-icon" 
                    style={{
                      background: 'linear-gradient(135deg, var(--tut-red-medium) 0%, rgba(232, 53, 79, 0.1) 100%)',
                      color: 'var(--tut-red)'
                    }}
                  >
                    <i className="bi bi-bar-chart"></i>
                  </div>
                  <div>
                    <h5>Analytics Dashboard</h5>
                    <div className="panel-subtitle">
                      System insights and performance metrics
                    </div>
                  </div>
                  <div className="ms-auto">
                    <button className="btn-action edit">
                      <i className="bi bi-calendar-week"></i>
                      This Month
                    </button>
                  </div>
                </div>
                
                <div className="row g-4">
                  <div className="col-lg-6">
                    <div className="stat-box">
                      <div className="stat-title">
                        <i 
                          className="bi bi-clipboard-data" 
                          style={{color: 'var(--tut-red)'}}
                        ></i>
                        Service Request Status
                      </div>
                      <div className="stat-grid">
                        <div className="stat-item red">
                          <div className="stat-number">{stats.pending}</div>
                          <div className="stat-label">Pending</div>
                        </div>
                        <div className="stat-item dark">
                          <div className="stat-number">{stats.inProgress}</div>
                          <div className="stat-label">In Progress</div>
                        </div>
                        <div className="stat-item blue">
                          <div className="stat-number">{stats.resolved}</div>
                          <div className="stat-label">Resolved</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-lg-6">
                    <div className="stat-box">
                      <div className="stat-title">
                        <i 
                          className="bi bi-people" 
                          style={{color: 'var(--tut-blue)'}}
                        ></i>
                        User Distribution
                      </div>
                      <div className="stat-grid">
                        <div className="stat-item blue">
                          <div className="stat-number">
                            {users.filter(u => u.user_type === 'student').length}
                          </div>
                          <div className="stat-label">Students</div>
                        </div>
                        <div className="stat-item red">
                          <div className="stat-number">
                            {users.filter(u => u.user_type === 'admin').length}
                          </div>
                          <div className="stat-label">Admins</div>
                        </div>
                        <div className="stat-item dark">
                          <div className="stat-number">{users.length}</div>
                          <div className="stat-label">Total</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-12">
                    <div className="stat-box">
                      <div className="stat-title">
                        <i 
                          className="bi bi-activity" 
                          style={{color: 'var(--tut-black)'}}
                        ></i>
                        System Overview
                      </div>
                      <div className="row text-center">
                        <div className="col-3">
                          <div 
                            className="stat-number" 
                            style={{color: 'var(--tut-blue)'}}
                          >
                            {serviceRequests.length}
                          </div>
                          <div className="stat-label">Total Requests</div>
                        </div>
                        <div className="col-3">
                          <div 
                            className="stat-number" 
                            style={{color: 'var(--tut-red)'}}
                          >
                            {serviceRequests.filter(r => 
                              r.urgency?.toLowerCase() === 'high'
                            ).length}
                          </div>
                          <div className="stat-label">High Priority</div>
                        </div>
                        <div className="col-3">
                          <div 
                            className="stat-number" 
                            style={{color: 'var(--tut-green)'}}
                          >
                            {announcements.length}
                          </div>
                          <div className="stat-label">Announcements</div>
                        </div>
                        <div className="col-3">
                          <div 
                            className="stat-number" 
                            style={{color: 'var(--tut-black)'}}
                          >
                            {serviceRequests.length > 0 
                              ? Math.round((stats.resolved / serviceRequests.length) * 100) 
                              : 0}%
                          </div>
                          <div className="stat-label">Resolution Rate</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ===== ANNOUNCEMENT MODAL ===== */}
      {showAnnouncementModal && (
        <div 
          className="modal fade show" 
          style={{display: 'block'}} 
          tabIndex="-1" 
          role="dialog"
        >
          <div className="modal-dialog modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i 
                    className="bi bi-megaphone me-2" 
                    style={{color: 'var(--tut-red)'}}
                  ></i>
                  {editingAnnouncement ? 'Edit Announcement' : 'Create New Announcement'}
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => {
                    setShowAnnouncementModal(false);
                    setEditingAnnouncement(null);
                  }}
                  disabled={modalLoading}
                ></button>
              </div>
              <form onSubmit={handleAddAnnouncement}>
                <div className="modal-body">
                  {modalError && (
                    <div className="alert alert-danger" role="alert">
                      {modalError}
                    </div>
                  )}
                  
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">
                      Title <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      name="title"
                      value={newAnnouncement.title}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter announcement title"
                      disabled={modalLoading}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="content" className="form-label">
                      Content <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control"
                      id="content"
                      name="content"
                      rows="5"
                      value={newAnnouncement.content}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter announcement content"
                      disabled={modalLoading}
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="published_date" className="form-label">
                        Published Date <span className="text-danger">*</span>
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        id="published_date"
                        name="published_date"
                        value={newAnnouncement.published_date}
                        onChange={handleInputChange}
                        required
                        disabled={modalLoading}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="expiry_date" className="form-label">
                        Expiry Date
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        id="expiry_date"
                        name="expiry_date"
                        value={newAnnouncement.expiry_date}
                        onChange={handleInputChange}
                        disabled={modalLoading}
                      />
                      <small className="text-muted">
                        Leave empty for no expiry
                      </small>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="status" className="form-label">Status</label>
                    <select
                      className="form-select"
                      id="status"
                      name="status"
                      value={newAnnouncement.status}
                      onChange={handleInputChange}
                      disabled={modalLoading}
                    >
                      <option value="Active">Active</option>
                      <option value="Draft">Draft</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                </div>
                
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => {
                      setShowAnnouncementModal(false);
                      setEditingAnnouncement(null);
                    }}
                    disabled={modalLoading}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={modalLoading}
                    style={{
                      backgroundColor: 'var(--tut-red)',
                      borderColor: 'var(--tut-red)'
                    }}
                  >
                    {modalLoading ? (
                      <>
                        <span 
                          className="spinner-border spinner-border-sm me-2" 
                          role="status" 
                          aria-hidden="true"
                        ></span>
                        {editingAnnouncement ? 'Updating...' : 'Creating...'}
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        {editingAnnouncement ? 'Update Announcement' : 'Create Announcement'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ===== USER MODAL ===== */}
      {showUserModal && (
        <div 
          className="modal fade show" 
          style={{display: 'block'}} 
          tabIndex="-1" 
          role="dialog"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i 
                    className="bi bi-person-plus me-2" 
                    style={{color: 'var(--tut-red)'}}
                  ></i>
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => {
                    setShowUserModal(false);
                    setEditingUser(null);
                  }}
                  disabled={modalLoading}
                ></button>
              </div>
              <form onSubmit={handleAddUser}>
                <div className="modal-body">
                  {modalError && (
                    <div className="alert alert-danger" role="alert">
                      {modalError}
                    </div>
                  )}
                  
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={newUser.name}
                      onChange={handleUserInputChange}
                      required
                      placeholder="Enter full name"
                      disabled={modalLoading}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={newUser.email}
                      onChange={handleUserInputChange}
                      required
                      placeholder="Enter email address"
                      disabled={modalLoading}
                    />
                  </div>

                  {!editingUser && (
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">
                        Password <span className="text-danger">*</span>
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={newUser.password}
                        onChange={handleUserInputChange}
                        required={!editingUser}
                        placeholder="Enter password"
                        disabled={modalLoading}
                      />
                    </div>
                  )}

                  <div className="mb-3">
                    <label htmlFor="user_type" className="form-label">
                      User Type
                    </label>
                    <select
                      className="form-select"
                      id="user_type"
                      name="user_type"
                      value={newUser.user_type}
                      onChange={handleUserInputChange}
                      disabled={modalLoading}
                    >
                      <option value="student">Student</option>
                      <option value="admin">Admin</option>
                      <option value="staff">Staff</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="contact" className="form-label">
                      Contact Number
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="contact"
                      name="contact"
                      value={newUser.contact}
                      onChange={handleUserInputChange}
                      placeholder="Enter contact number"
                      disabled={modalLoading}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="status" className="form-label">Status</label>
                    <select
                      className="form-select"
                      id="status"
                      name="status"
                      value={newUser.status}
                      onChange={handleUserInputChange}
                      disabled={modalLoading}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                </div>
                
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => {
                      setShowUserModal(false);
                      setEditingUser(null);
                    }}
                    disabled={modalLoading}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={modalLoading}
                    style={{
                      backgroundColor: 'var(--tut-red)',
                      borderColor: 'var(--tut-red)'
                    }}
                  >
                    {modalLoading ? (
                      <>
                        <span 
                          className="spinner-border spinner-border-sm me-2" 
                          role="status" 
                          aria-hidden="true"
                        ></span>
                        {editingUser ? 'Updating...' : 'Creating...'}
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        {editingUser ? 'Update User' : 'Create User'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal backdrop */}
      {(showAnnouncementModal || showUserModal) && (
        <div className="modal-backdrop fade show"></div>
      )}

      {/* ===== FOOTER ===== */}
      <footer className="footer-admin">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-md-start text-center mb-3 mb-md-0">
              &copy; 2026 Tshwane University of Technology | Faculty of ICT
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Admin;
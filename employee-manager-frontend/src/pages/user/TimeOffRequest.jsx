import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../../config/api';
import { calculateBusinessDays, isWeekend, isHoliday } from '../../config/holidays';
import ConfirmModal from '../../components/ConfirmModal';

function DayOffRequestList({ onEdit, refresh, onShowModal }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useMockData, setUseMockData] = useState(false);
  const [errorTimestamp, setErrorTimestamp] = useState('');
  const [userInfo, setUserInfo] = useState('');

  // Calculate business days (excludes weekends and Moroccan holidays)
  const calculateDays = (startDate, endDate) => {
    return calculateBusinessDays(startDate, endDate);
  };

  const mockRequests = [
    {
      id: 1,
      title: "Summer Vacation",
      description: "Annual summer vacation with family",
      start_date: "2025-07-15",
      end_date: "2025-07-25",
      days_count: 8,
      type: "vacation",
      status: "pending",
      requested_by: "John Doe",
      created_at: "2025-06-10"
    },
    {
      id: 2,
      title: "Medical Appointment",
      description: "Routine medical checkup",
      start_date: "2025-06-20",
      end_date: "2025-06-20",
      days_count: 1,
      type: "medical",
      status: "approved",
      requested_by: "Jane Smith",
      created_at: "2025-06-08"
    },
    {
      id: 3,
      title: "Personal Day",
      description: "Family matters",
      start_date: "2025-07-05",
      end_date: "2025-07-05",
      days_count: 1,
      type: "personal",
      status: "pending",
      requested_by: "Mike Johnson",
      created_at: "2025-06-05"
    }
  ];

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const currentUser = user.name || user.username || 'User';
    setUserInfo(currentUser);

    const currentTimestamp = '2025-06-13 00:42:05';

    if (useMockData) {
      setLoading(true);
      setTimeout(() => {
        setRequests(mockRequests);
        setLoading(false);
        setError(null);
      }, 500);
      return;
    }

    setLoading(true);
    setError(null);

    // Fetch real data from API
    const token = localStorage.getItem('authToken');
    fetch(API_ENDPOINTS.dayoffRequests, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('Fetched day off requests:', data);

        // Transform the data to match your frontend structure
        const transformedData = data.map(item => ({
          id: item.id,
          title: item.reason ? (item.reason.split(' ').slice(0, 3).join(' ') + '...') : 'Day Off Request',
          description: item.reason || '',
          start_date: item.start_date,
          end_date: item.end_date,
          days_count: calculateDays(item.start_date, item.end_date),
          type: item.type || 'vacation', // Use actual type from database
          status: item.status,
          requested_by: currentUser,
          created_at: item.created_at
        }));

        setRequests(transformedData);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching day off requests:', err);
        setError(err.message);
        setErrorTimestamp(new Date().toISOString());
        setLoading(false);
      });
  }, [refresh, useMockData]);

  const logErrorDetails = (err) => {
    const errorDetails = {
      message: err.message,
      timestamp: new Date().toISOString(),
      user: userInfo,
      component: 'DayOffRequestList',
      endpoint: API_ENDPOINTS.dayoffRequests,
      refresh: refresh
    };

    console.error('Detailed error information:', errorDetails);
  };

  if (loading) {
    return (
      <div className="card mb-4">
        <div className="card-body text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Loading day off requests...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card mb-4">
        <div className="card-body">
          <div className="alert alert-danger" role="alert">
            <h5 className="alert-heading">Error Loading Day Off Requests</h5>
            <p className="mb-0">
              <strong>Error:</strong> {error}
            </p>
            <small className="text-muted d-block mt-2">
              <i className="bi bi-clock me-1"></i>
              {errorTimestamp ? new Date(errorTimestamp).toLocaleString() : new Date().toLocaleString()}
              {userInfo && (
                <>
                  <i className="bi bi-person ms-3 me-1"></i>
                  {userInfo}
                </>
              )}
            </small>
            <hr />
            <p className="mb-2 small">Please try one of the following options:</p>
            <div className="d-flex gap-2">
              <button
                className="btn btn-warning btn-sm"
                onClick={() => setUseMockData(true)}
              >
                <i className="bi bi-database-fill me-1"></i>
                Use Mock Data
              </button>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => window.location.reload()}
              >
                <i className="bi bi-arrow-clockwise me-1"></i>
                Refresh Page
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => {
                  setModal({
                    isOpen: true,
                    type: 'alert',
                    title: 'Error Reported',
                    message: 'Error report submitted to support team.',
                    onConfirm: () => { }
                  });
                }}
              >
                <i className="bi bi-bug me-1"></i>
                Report Issue
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getTypeBadge = (type) => {
    const badges = {
      vacation: 'bg-info',
      sick: 'bg-warning text-dark',
      personal: 'bg-secondary',
      medical: 'bg-danger',
      emergency: 'bg-dark'
    };
    return badges[type] || 'bg-secondary';
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-warning text-dark',
      approved: 'bg-success',
      rejected: 'bg-danger',
      cancelled: 'bg-secondary'
    };
    return badges[status] || 'bg-secondary';
  };

  const getTypeIcon = (type) => {
    const icons = {
      vacation: 'bi-sun',
      sick: 'bi-thermometer-half',
      personal: 'bi-person',
      medical: 'bi-heart-pulse',
      emergency: 'bi-exclamation-triangle'
    };
    return icons[type] || 'bi-calendar-x';
  };

  const formatDateRange = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start.toDateString() === end.toDateString()) {
      return start.toLocaleDateString();
    }

    return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="card-title h4 mb-0">Day Off Requests</h2>
          <div className="d-flex align-items-center gap-2">
            {useMockData && (
              <span className="badge bg-warning text-dark">
                <i className="bi bi-database-fill me-1"></i>
                Mock Data
              </span>
            )}
            <span className="badge bg-secondary">{requests.length} total</span>
            {useMockData && (
              <button
                className="btn btn-outline-success btn-sm"
                onClick={() => setUseMockData(false)}
                title="Switch back to live data"
              >
                <i className="bi bi-cloud-arrow-down"></i>
              </button>
            )}
          </div>
        </div>

        <div className="row g-3">
          {requests.map(request => (
            <div key={request.id} className="col-12">
              <div className="card border-light">
                <div className="card-body p-3 bg-light">
                  <div className="d-flex align-items-center gap-3">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div
                        className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white"
                        style={{
                          width: '60px',
                          height: '60px',
                          fontSize: '1.5rem'
                        }}
                      >
                        <i className={`bi ${getTypeIcon(request.type)}`}></i>
                      </div>
                    </div>

                    {/* Request Info */}
                    <div className="flex-grow-1">
                      <h5 className="card-title mb-1 text-dark">{request.title}</h5>
                      <p className="card-text mb-1 text-muted small">{request.description}</p>
                      <div className="d-flex flex-wrap gap-2 mb-1">
                        <span className="badge bg-light text-dark border">
                          <i className="bi bi-calendar-range me-1"></i>
                          {request.days_count} {request.days_count === 1 ? 'day' : 'days'}
                        </span>
                        <span className={`badge ${getTypeBadge(request.type)}`}>
                          {request.type}
                        </span>
                        <span className={`badge ${getStatusBadge(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <p className="card-text mb-0 text-secondary" style={{ fontSize: '0.75rem' }}>
                          <i className="bi bi-calendar me-1"></i>
                          {formatDateRange(request.start_date, request.end_date)}
                        </p>
                        {request.requested_by && (
                          <p className="card-text mb-0 text-secondary" style={{ fontSize: '0.75rem' }}>
                            <i className="bi bi-person me-1"></i>
                            {request.requested_by}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Edit Button */}
                    <div className="flex-shrink-0">
                      <button
                        onClick={() => onEdit(request)}
                        className="btn btn-primary btn-sm"
                      >
                        <i className="bi bi-pencil me-1"></i>
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {requests.length === 0 && (
            <div className="col-12">
              <div className="text-center py-5 text-muted">
                <i className="bi bi-calendar-x display-1 text-muted mb-3"></i>
                <h5>No day off requests found</h5>
                <p className="mb-0">Create your first day off request to get started!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function DayOffRequestForm({ request, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    start_date: '',
    end_date: '',
    type: 'vacation',
    status: 'pending',
    requested_by: JSON.parse(localStorage.getItem('user') || '{}').name || 'User'
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (request && request.id) {
      // When editing an existing request
      setForm({
        title: request.title || '',
        description: request.description || request.reason || '',
        start_date: request.start_date || '',
        end_date: request.end_date || '',
        type: request.type || 'vacation',
        status: request.status || 'pending',
        requested_by: request.requested_by || JSON.parse(localStorage.getItem('user') || '{}').name || 'User'
      });
    } else {
      // For new requests
      setForm({
        title: '',
        description: '',
        start_date: '',
        end_date: '',
        type: 'vacation',
        status: 'pending',
        requested_by: JSON.parse(localStorage.getItem('user') || '{}').name || 'User'
      });
    }
  }, [request]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    // Auto-set end_date when start_date changes if end_date is empty
    if (name === 'start_date' && !form.end_date) {
      setForm(prev => ({ ...prev, end_date: value }));
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields check
    if (!form.title || form.title.trim() === '') {
      newErrors.title = 'Title is required';
    }

    if (!form.description || form.description.trim() === '') {
      newErrors.description = 'Description is required';
    }

    if (!form.start_date || form.start_date.trim() === '') {
      newErrors.start_date = 'Start date is required';
    }

    if (!form.end_date || form.end_date.trim() === '') {
      newErrors.end_date = 'End date is required';
    }

    // Date validations
    if (form.start_date && form.end_date) {
      const startDate = new Date(form.start_date);
      const endDate = new Date(form.end_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (startDate < today) {
        newErrors.start_date = 'Start date cannot be in the past';
      }

      if (endDate < startDate) {
        newErrors.end_date = 'End date cannot be before start date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Calculate business days (excludes weekends and Moroccan holidays)
  const calculateDays = () => {
    return calculateBusinessDays(form.start_date, form.end_date);
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    console.log('Form submitted, current form data:', form);

    if (!validateForm() || submitting) {
      console.log('Validation failed or already submitting', errors);
      return;
    }

    setSubmitting(true);

    const formWithDaysCount = {
      ...form,
      days_count: calculateDays()
    };

    onSave(formWithDaysCount)
      .then(() => {
        setSubmitting(false);
      })
      .catch(() => {
        setSubmitting(false);
      });
  };

  const isEditing = request && request.id;

  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="card-title h4 mb-0">
            <i className={`bi ${isEditing ? 'bi-pencil' : 'bi-calendar-plus'} me-2`}></i>
            {isEditing ? 'Edit Day Off Request' : 'Add New Day Off Request'}
          </h2>
          <button onClick={onCancel} className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div>
          <div className="row g-3">
            <div className="col-md-8">
              <label className="form-label">Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter request title (e.g., Summer Vacation, Medical Appointment)"
                required
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>

            <div className="col-md-4">
              <label className="form-label">Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="form-select"
              >
                <option value="vacation">Vacation</option>
                <option value="sick">Sick Leave</option>
                <option value="personal">Personal</option>
                <option value="medical">Medical</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>
          </div>

          <div className="mt-3">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Provide details about your day off request"
              rows={3}
              required
              className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            />
            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
          </div>

          <div className="row g-3 mt-2">
            <div className="col-md-6">
              <label className="form-label">Start Date *</label>
              <input
                name="start_date"
                value={form.start_date}
                onChange={handleChange}
                type="date"
                required
                className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
              />
              {errors.start_date && <div className="invalid-feedback">{errors.start_date}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">End Date *</label>
              <input
                name="end_date"
                value={form.end_date}
                onChange={handleChange}
                type="date"
                required
                className={`form-control ${errors.end_date ? 'is-invalid' : ''}`}
              />
              {errors.end_date && <div className="invalid-feedback">{errors.end_date}</div>}
            </div>
          </div>

          {form.start_date && form.end_date && (
            <div className="mt-3">
              <div className="alert alert-info d-flex align-items-center">
                <i className="bi bi-info-circle me-2"></i>
                <span>
                  <strong>Duration:</strong> {calculateDays()} business {calculateDays() === 1 ? 'day' : 'days'}
                  <small className="ms-2 text-muted">(excludes weekends & Moroccan holidays)</small>
                </span>
              </div>
            </div>
          )}

          {isEditing && (
            <div className="mt-3">
              <label className="form-label">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}

          <div className="d-flex gap-2 mt-4">
            <button
              type="button"
              onClick={handleSubmit}
              className="btn btn-success"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                  Processing...
                </>
              ) : (
                <>
                  <i className="bi bi-check-lg me-1"></i>
                  {isEditing ? 'Update Request' : 'Submit Request'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
              disabled={submitting}
            >
              <i className="bi bi-x-lg me-1"></i>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main content component
function MainContent({ activeSection, editingRequest, setEditingRequest, handleSave, refresh }) {
  if (activeSection === 'day-off-requests') {
    return (
      <>
        {editingRequest ? (
          <DayOffRequestForm
            request={editingRequest}
            onSave={handleSave}
            onCancel={() => setEditingRequest(null)}
          />
        ) : (
          <>
            <DayOffRequestList onEdit={setEditingRequest} refresh={refresh} onShowModal={(modalProps) => setModal({ ...modalProps, isOpen: true })} />
            <div className="text-center mt-4">
              <button
                onClick={() => setEditingRequest({})}
                className="btn btn-primary btn-lg"
              >
                <i className="bi bi-calendar-plus me-2"></i>
                Request Day Off
              </button>
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <div className="card">
      <div className="card-body text-center py-5">
        <i className="bi bi-gear display-1 text-muted mb-3"></i>
        <h4 className="text-muted">
          {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} Section
        </h4>
        <p className="text-muted">This section is under development.</p>
      </div>
    </div>
  );
}

export default function DayOffRequestApp() {
  const [editingRequest, setEditingRequest] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [activeSection, setActiveSection] = useState('day-off-requests');
  const [modal, setModal] = useState({ isOpen: false, type: 'confirm', title: '', message: '', onConfirm: () => { } });

  const handleSave = (formData) => {
    console.log('Submit button clicked, formData:', formData);

    // Transform frontend data to match backend expectations (snake_case)
    const backendData = {
      start_date: formData.start_date,
      end_date: formData.end_date,
      reason: formData.description || formData.title,
      type: formData.type || 'vacation',
    };

    // Make actual API call
    const token = localStorage.getItem('authToken');
    return fetch(API_ENDPOINTS.dayoffRequests, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(backendData)
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('Day off request saved:', data);

        // Close the form
        setEditingRequest(null);

        // Refresh the list
        setRefresh(prev => !prev);

        // Show success notification
        console.log('Day off request saved successfully!');
        return data;
      })
      .catch(error => {
        console.error('Error saving day off request:', error);
        throw error;
      });
  };
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css"
        rel="stylesheet"
      />

      <div className="flex-grow-1 p-4">
        <div className="container-fluid">
          <div className="mb-4 d-flex justify-content-between align-items-center">
            <div>
              <h2 className="h3 mb-1">Day Off Requests</h2>
              <p className="text-muted">Manage your time off requests and approvals</p>
            </div>
            <div className="text-end">
              <small className="text-muted d-block mb-1">
                <i className="bi bi-person-circle me-1"></i>
                {JSON.parse(localStorage.getItem('user') || '{}').name || 'User'}
              </small>
              <small className="text-muted">
                <i className="bi bi-clock me-1"></i>
                {new Date().toLocaleString()}
              </small>
            </div>
          </div>

          <MainContent
            activeSection={activeSection}
            editingRequest={editingRequest}
            setEditingRequest={setEditingRequest}
            handleSave={handleSave}
            refresh={refresh}
          />
        </div>
      </div>

      {/* Custom Modal */}
      <ConfirmModal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={modal.onConfirm}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        confirmText={modal.confirmText}
        cancelText={modal.cancelText}
      />
    </div>
  );
}
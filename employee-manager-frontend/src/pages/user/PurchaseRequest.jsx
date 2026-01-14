import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../../config/api';
import ConfirmModal from '../../components/ConfirmModal';

function PurchaseRequestList({ onEdit, refresh, onShowModal }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useMockData, setUseMockData] = useState(false);
  const [errorTimestamp, setErrorTimestamp] = useState('');
  const [userInfo, setUserInfo] = useState('');

  const mockRequests = [
    {
      id: 1,
      item_name: "Laptop - Dell XPS 15",
      description: "High-performance laptop for development team",
      amount: 2500,
      needed_by: "2025-07-15",
      category: "electronics",
      priority: "high",
      status: "pending",
      requested_by: "John Doe",
      created_at: "2025-06-10"
    },
    {
      id: 2,
      item_name: "Office Chairs",
      description: "Ergonomic office chairs for new employees",
      amount: 800,
      needed_by: "2025-06-30",
      category: "office",
      priority: "medium",
      status: "approved",
      requested_by: "Jane Smith",
      created_at: "2025-06-08"
    },
    {
      id: 3,
      item_name: "Conference Room Projector",
      description: "4K projector for main conference room",
      amount: 1200,
      needed_by: "2025-08-01",
      category: "electronics",
      priority: "low",
      status: "pending",
      requested_by: "Mike Johnson",
      created_at: "2025-06-05"
    }
  ];

  useEffect(() => {
    // Set current user information whenever an error might occur
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const currentUser = user.name || user.username || 'User';
    setUserInfo(currentUser);

    // Set timestamp information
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

    // Get token from localStorage, if it exists
    const token = localStorage.getItem('authToken');

    // Prepare headers with authentication
    const headers = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    };

    // Add Authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    fetch(API_ENDPOINTS.purchaseRequests, {
      headers: headers,
      // Include credentials for cookie-based auth if you're using that approach
      credentials: 'include'
    })
      .then(res => {
        if (!res.ok) {
          // For 401 errors, give specific message
          if (res.status === 401) {
            throw new Error('Authentication required. Please login first.');
          }
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setRequests(data);
        } else {
          // Handle if the response is not an array (might be an object with data property)
          setRequests(data.data || []);
          console.log('Received data format:', data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching purchase requests:', err);
        setError(err.message);
        setErrorTimestamp(currentTimestamp);
        setLoading(false);

        // Log error details to console for debugging
        logErrorDetails({
          ...err,
          timestamp: currentTimestamp,
          user: currentUser
        });
      });
  }, [refresh, useMockData]);
  const logErrorDetails = (err) => {
    const errorDetails = {
      message: err.message,
      timestamp: new Date().toISOString(),
      user: userInfo,
      component: 'PurchaseRequestList',
      endpoint: API_ENDPOINTS.purchaseRequests,
      refresh: refresh
    };

    console.error('Detailed error information:', errorDetails);

    // In a real app, you might send this to your backend error tracking system
  };

  if (loading) {
    return (
      <div className="card mb-4">
        <div className="card-body text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Loading purchase requests...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card mb-4">
        <div className="card-body">
          <div className="alert alert-danger" role="alert">
            <h5 className="alert-heading">Error Loading Purchase Requests</h5>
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

  const getPriorityBadge = (priority) => {
    const badges = {
      high: 'bg-danger',
      medium: 'bg-warning text-dark',
      low: 'bg-secondary'
    };
    return badges[priority] || 'bg-secondary';
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-warning text-dark',
      approved: 'bg-success',
      rejected: 'bg-danger',
      completed: 'bg-primary'
    };
    return badges[status] || 'bg-secondary';
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="card-title h4 mb-0">Purchase Requests</h2>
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
                        <i className="bi bi-cart-plus"></i>
                      </div>
                    </div>

                    {/* Request Info */}
                    <div className="flex-grow-1">
                      <h5 className="card-title mb-1 text-dark">{request.item_name}</h5>
                      <p className="card-text mb-1 text-muted small">{request.description}</p>
                      <div className="d-flex flex-wrap gap-2 mb-1">
                        <span className="badge bg-light text-dark border">
                          ${request.amount}
                        </span>
                        <span className="badge bg-info text-dark">
                          {request.category}
                        </span>
                        <span className={`badge ${getPriorityBadge(request.priority)}`}>
                          {request.priority} priority
                        </span>
                        <span className={`badge ${getStatusBadge(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <p className="card-text mb-0 text-secondary" style={{ fontSize: '0.75rem' }}>
                          <i className="bi bi-calendar me-1"></i>
                          Needed by: {new Date(request.needed_by).toLocaleDateString()}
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
                <i className="bi bi-cart-plus display-1 text-muted mb-3"></i>
                <h5>No purchase requests found</h5>
                <p className="mb-0">Create your first purchase request to get started!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PurchaseRequestForm({ request, onSave, onCancel }) {
  const [form, setForm] = useState({
    item_name: '',
    description: '',
    amount: '',
    needed_by: '',
    category: '',
    priority: 'medium',
    status: 'pending',
    requested_by: JSON.parse(localStorage.getItem('user') || '{}').name || 'User'
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (request && Object.keys(request).length > 0) {
      setForm({
        ...request,
        item_name: request.item_name || request.title || '',
        requested_by: request.requested_by || JSON.parse(localStorage.getItem('user') || '{}').name || 'User'
      });
    } else {
      setForm({
        item_name: '',
        description: '',
        amount: '',
        needed_by: '',
        category: '',
        priority: 'medium',
        status: 'pending',
        requested_by: JSON.parse(localStorage.getItem('user') || '{}').name || 'User'
      });
    }
  }, [request]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  // In your PurchaseRequestForm component, update the validateForm function:

  const validateForm = () => {
    const newErrors = {};

    // Required fields check
    if (!form.item_name || form.item_name.trim() === '') {
      newErrors.item_name = 'Item name is required';
    }

    if (!form.description || form.description.trim() === '') {
      newErrors.description = 'Description is required';
    }

    if (!form.amount || isNaN(parseFloat(form.amount)) || parseFloat(form.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }

    if (!form.needed_by || form.needed_by.trim() === '') {
      newErrors.needed_by = 'Date needed is required';
    }

    if (!form.category || form.category.trim() === '') {
      newErrors.category = 'Category is required';
    }

    // Additional validations
    if (form.needed_by) {
      const neededDate = new Date(form.needed_by);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (neededDate < today) {
        newErrors.needed_by = 'Date needed cannot be in the past';
      }
    }

    // Set errors state
    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    // If called from an event, prevent default
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    console.log('Form submitted, current form data:', form); // Debug log

    if (!validateForm() || submitting) {
      console.log('Validation failed or already submitting', errors);
      return;
    }

    setSubmitting(true);
    console.log('Submission started...');

    onSave(form)
      .then(() => {
        // Reset submission state on success
        setSubmitting(false);
      })
      .catch(() => {
        // Reset submission state on error
        setSubmitting(false);
      });
  };

  const isEditing = request && request.id;

  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="card-title h4 mb-0">
            <i className={`bi ${isEditing ? 'bi-pencil' : 'bi-cart-plus'} me-2`}></i>
            {isEditing ? 'Edit Purchase Request' : 'Add New Purchase Request'}
          </h2>
          <button onClick={onCancel} className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div>
          <div className="row g-3">
            <div className="col-md-8">
              <label className="form-label">Item Name *</label>
              <input
                name="item_name"
                value={form.item_name}
                onChange={handleChange}
                placeholder="Enter item name"
                required
                className={`form-control ${errors.item_name ? 'is-invalid' : ''}`}
              />
              {errors.item_name && <div className="invalid-feedback">{errors.item_name}</div>}
            </div>

            <div className="col-md-4">
              <label className="form-label">Amount *</label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                />
                {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
              </div>
            </div>
          </div>

          <div className="mt-3">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Provide detailed description of the item/service needed"
              rows={3}
              required
              className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            />
            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
          </div>

          <div className="row g-3 mt-2">
            <div className="col-md-6">
              <label className="form-label">Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className={`form-select ${errors.category ? 'is-invalid' : ''}`}
              >
                <option value="">Select category</option>
                <option value="electronics">Electronics</option>
                <option value="office">Office Supplies</option>
                <option value="furniture">Furniture</option>
                <option value="software">Software</option>
                <option value="equipment">Equipment</option>
                <option value="maintenance">Maintenance</option>
                <option value="other">Other</option>
              </select>
              {errors.category && <div className="invalid-feedback">{errors.category}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="form-select"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="row g-3 mt-2">
            <div className="col-md-6">
              <label className="form-label">Date Needed *</label>
              <input
                name="needed_by"
                value={form.needed_by}
                onChange={handleChange}
                type="date"
                required
                className={`form-control ${errors.needed_by ? 'is-invalid' : ''}`}
              />
              {errors.needed_by && <div className="invalid-feedback">{errors.needed_by}</div>}
            </div>

            {isEditing && (
              <div className="col-md-6">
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
                  <option value="completed">Completed</option>
                </select>
              </div>
            )}
          </div>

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
  if (activeSection === 'purchase-requests') {
    return (
      <>
        {editingRequest ? (
          <PurchaseRequestForm
            request={editingRequest}
            onSave={handleSave}
            onCancel={() => setEditingRequest(null)}
          />
        ) : (
          <>
            <PurchaseRequestList onEdit={setEditingRequest} refresh={refresh} onShowModal={(modalProps) => setModal({ ...modalProps, isOpen: true })} />
            <div className="text-center mt-4">
              <button
                onClick={() => setEditingRequest({})}
                className="btn btn-primary btn-lg"
              >
                <i className="bi bi-cart-plus me-2"></i>
                Add New Purchase Request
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

export default function App() {
  const [editingRequest, setEditingRequest] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [activeSection, setActiveSection] = useState('purchase-requests');
  const [modal, setModal] = useState({ isOpen: false, type: 'confirm', title: '', message: '', onConfirm: () => { } });

  // User info is already set from login, no need to initialize

  const handleSave = (formData) => {
    console.log('Submit button clicked, formData:', formData);

    // Convert frontend field names to backend field names
    const backendFormData = {
      title: formData.item_name,
      description: formData.description,
      amount: parseFloat(formData.amount || 0),
      needed_by: formData.needed_by,
      category: formData.category || '',
      priority: formData.priority || 'medium',
    };

    console.log('Converted formData for backend:', backendFormData);

    // Determine if we're editing or creating a new request
    const isEditing = editingRequest && editingRequest.id;
    const url = isEditing
      ? `${API_ENDPOINTS.purchaseRequests}/${editingRequest.id}`
      : API_ENDPOINTS.purchaseRequests;
    const method = isEditing ? 'PUT' : 'POST';

    console.log(`Making ${method} request to ${url}`);

    const token = localStorage.getItem('authToken');
    // Make the API request
    return fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
        'X-Username': JSON.parse(localStorage.getItem('user') || '{}').username || 'user'
      },
      body: JSON.stringify(backendFormData),
    })
      .then(async res => {
        console.log('Response status:', res.status);

        // For 422 errors, get the validation error details
        if (res.status === 422) {
          const errorData = await res.json();
          console.error('Validation errors:', errorData);

          // Format validation errors for display
          let errorMessage = 'Validation failed:\n';
          if (errorData.errors) {
            Object.keys(errorData.errors).forEach(field => {
              errorMessage += `- ${field}: ${errorData.errors[field].join(', ')}\n`;
            });
          } else if (errorData.message) {
            errorMessage += errorData.message;
          }

          throw new Error(errorMessage);
        }

        if (!res.ok) {
          const errorText = await res.text();
          console.error('Error response text:', errorText);
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        return res.json();
      })
      .then(data => {
        console.log('Success response:', data);

        // Close the form
        setEditingRequest(null);

        // Refresh the list
        setRefresh(prev => !prev);

        // Show success notification
        console.log('Purchase request saved successfully!');
        return data;
      })
      .catch(err => {
        console.error('Error saving purchase request:', err);
        setEditingRequest(null);
        setRefresh(prev => !prev);
        throw err;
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
              <h2 className="h3 mb-1">
                {activeSection === 'purchase-requests' ? 'Purchase Requests' :
                  activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </h2>
              <p className="text-muted">
                {activeSection === 'purchase-requests' ? 'Manage purchase requests and approvals' :
                  `Manage your ${activeSection} here`}
              </p>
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

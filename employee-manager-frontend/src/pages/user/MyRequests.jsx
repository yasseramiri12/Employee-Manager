import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../../config/api';
import ConfirmModal from '../../components/ConfirmModal';

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [notification, setNotification] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [modal, setModal] = useState({ isOpen: false, type: 'confirm', title: '', message: '', onConfirm: () => { } });

  // Helper function to show notifications
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Fetch requests from API
  const fetchRequests = async () => {
    setLoading(true);
    setError(null);
    setRequests([]);

    try {
      const API_BASE_URL =
        window.location.hostname === 'localhost' ?
          'http://localhost:8000' :
          '';

      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE_URL}/api/my-requests`, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Cache-Control': 'no-cache, no-store',
          'Pragma': 'no-cache'
        },
        credentials: 'include'
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log('Fetched data:', data);

      const uniqueRequests = removeDuplicates(data);
      console.log('After removing duplicates:', uniqueRequests.length, 'items remain');

      setRequests(uniqueRequests);
    } catch (err) {
      console.error('Error fetching requests:', err);
      setError('Failed to load requests: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const removeDuplicates = (data) => {
    if (!Array.isArray(data)) return [];

    const uniqueMap = new Map();

    return data.filter(item => {
      const key = `${item.type}-${item.title}-${item.start_date}-${item.end_date}`;

      if (!uniqueMap.has(key)) {
        uniqueMap.set(key, true);
        return true;
      }

      console.log('Found duplicate:', item);
      return false;
    });
  };

  const handleDelete = async (id, type) => {
    setModal({
      isOpen: true,
      type: 'confirm',
      title: 'Delete Request',
      message: 'Are you sure you want to delete this request?',
      onConfirm: async () => {
        try {
          setDeletingId(`${type}-${id}`);

          const API_BASE_URL =
            window.location.hostname === 'localhost' ?
              'http://localhost:8000' :
              '';

          const endpoint = type === 'day_off'
            ? `${API_BASE_URL}/api/day-off-requests/${id}`
            : `${API_BASE_URL}/api/purchase-requests/${id}`;

          console.log(`Attempting to delete request at endpoint: ${endpoint}`);

          const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

          const token = localStorage.getItem('authToken');
          const response = await fetch(endpoint, {
            method: 'DELETE',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
              'X-CSRF-TOKEN': csrfToken || '',
              'X-Requested-With': 'XMLHttpRequest',
              'X-Debug-Info': JSON.stringify({
                type: type,
                id: id,
                timestamp: new Date().toISOString(),
                user: JSON.parse(localStorage.getItem('user') || '{}').username || 'user'
              })
            },
            credentials: 'include'
          });

          console.log(`Delete response status: ${response.status}`);

          const responseText = await response.text();
          console.log(`Delete response text: ${responseText}`);

          let responseData;
          try {
            responseData = responseText ? JSON.parse(responseText) : {};
          } catch (e) {
            console.warn('Response is not valid JSON:', responseText);
            responseData = { message: 'Request processed but server returned non-JSON response' };
          }

          if (!response.ok) {
            throw new Error(`Error ${response.status}: ${responseData.error || response.statusText}`);
          }

          setRequests(prev => prev.filter(req => !(req.id === id && req.type === type)));
          showNotification('Request deleted successfully');

          setTimeout(fetchRequests, 1000);

        } catch (err) {
          console.error('Error deleting request:', err);
          showNotification('Failed to delete request: ' + err.message, 'error');
        } finally {
          setDeletingId(null);
        }
      }
    });
  };

  useEffect(() => {
    clearAllCachedData();
    fetchRequests();
  }, []);

  const clearAllCachedData = () => {
    try {
      localStorage.removeItem('requestsData');
      sessionStorage.removeItem('requestsData');

      if (window.caches) {
        caches.keys().then(names => {
          names.forEach(name => {
            caches.delete(name);
          });
        });
      }

      console.log('Cleared all cached data');
    } catch (e) {
      console.warn('Error clearing cache:', e);
    }
  };

  const filteredRequests = requests.filter(req => {
    if (filterType === 'all') return true;
    return req.type === filterType;
  });

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (e) {
      return dateString;
    }
  };

  const hardRefresh = () => {
    clearAllCachedData();
    setRequests([]);
    setLoading(true);
    fetchRequests();
    showNotification('Refreshing data...');
  };

  return (
    <div className="my-requests-container">
      {/* Enhanced Notification */}
      {notification && (
        <div
          className={`alert alert-${notification.type === 'error' ? 'danger' : 'success'} alert-dismissible fade show shadow-sm`}
          role="alert"
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 1050,
            maxWidth: '400px',
            borderLeft: `4px solid ${notification.type === 'error' ? '#dc3545' : '#198754'}`
          }}
        >
          <div className="d-flex align-items-center">
            <i className={`bi ${notification.type === 'error' ? 'bi-exclamation-triangle-fill' : 'bi-check-circle-fill'} me-2`}></i>
            <span className="fw-medium">{notification.message}</span>
          </div>
          <button
            type="button"
            className="btn-close"
            onClick={() => setNotification(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      {/* Enhanced Error State */}
      {error && (
        <div className="alert alert-danger shadow-sm mb-4" role="alert" style={{ borderLeft: '4px solid #dc3545' }}>
          <div className="d-flex align-items-center mb-2">
            <i className="bi bi-exclamation-triangle-fill fs-5 me-2"></i>
            <h5 className="alert-heading mb-0">Error Loading Requests</h5>
          </div>
          <p className="mb-3">{error}</p>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={hardRefresh}
          >
            <i className="bi bi-arrow-clockwise me-1"></i>
            Force Refresh
          </button>
        </div>
      )}

      {/* Fixed Filter Tabs - Using flexbox instead of btn-group */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-2">
          <div className="d-flex" style={{ width: '100%' }}>
            {[
              { key: 'all', label: 'All Requests', icon: 'bi-list-ul', count: requests.length },
              { key: 'day_off', label: 'Day Off', icon: 'bi-calendar-plus', count: requests.filter(r => r.type === 'day_off').length },
              { key: 'purchase', label: 'Purchase', icon: 'bi-cart-plus', count: requests.filter(r => r.type === 'purchase').length }
            ].map(filter => (
              <button
                key={filter.key}
                className={`btn ${filterType === filter.key ? 'btn-primary' : 'btn-outline-primary'} position-relative flex-grow-1 mx-1`}
                onClick={() => setFilterType(filter.key)}
              >
                <i className={`${filter.icon} me-1`}></i>
                {filter.label}
                {filter.count > 0 && (
                  <span className={`badge ${filterType === filter.key ? 'bg-light text-primary' : 'bg-primary'} ms-1`}>
                    {filter.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Loading State */}
      {loading && (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <h5 className="text-muted">Loading your requests...</h5>
            <p className="text-muted small">Please wait while we fetch your data</p>
          </div>
        </div>
      )}

      {/* Enhanced Empty State */}
      {!loading && !error && filteredRequests.length === 0 && (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <i className="bi bi-inbox display-1 text-muted mb-4"></i>
            <h3 className="text-muted mb-3">No requests found</h3>
            <p className="text-muted mb-4">
              {filterType === 'all'
                ? "You haven't made any requests yet."
                : `You haven't made any ${filterType === 'day_off' ? 'day off' : 'purchase'} requests yet.`}
            </p>

            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="card bg-light border-0">
                  <div className="card-body p-4">
                    <h6 className="card-title mb-3">Getting Started</h6>
                    <p className="small text-muted mb-4">Create new requests to get started with your employee management</p>

                    <div className="d-flex gap-2 justify-content-center">
                      <a href="#/day-off" className="btn btn-primary btn-sm">
                        <i className="bi bi-calendar-plus me-1"></i>
                        Request Day Off
                      </a>
                      <a href="#/purchase" className="btn btn-success btn-sm">
                        <i className="bi bi-cart-plus me-1"></i>
                        Submit Purchase Request
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Request Cards */}
      {!loading && !error && filteredRequests.length > 0 && (
        <div className="row g-4">
          {filteredRequests.map((request, index) => (
            <div key={`${request.type}-${request.id}-${index}`} className="col-12">
              <div className="card border-0 shadow-sm h-100 hover-shadow" style={{ transition: 'all 0.3s ease' }}>
                <div className="card-body p-4">
                  <div className="row align-items-start">
                    <div className="col-md-8">
                      <div className="d-flex align-items-center mb-3">
                        <span className={`badge rounded-pill me-3 px-3 py-2 ${request.type === 'day_off'
                          ? 'bg-primary bg-gradient'
                          : 'bg-success bg-gradient'
                          }`}>
                          <i className={`bi ${request.type === 'day_off' ? 'bi-calendar-plus' : 'bi-cart-plus'} me-1`}></i>
                          {request.type === 'day_off' ? 'Day Off Request' : 'Purchase Request'}
                        </span>
                      </div>

                      <h5 className="card-title mb-2 fw-bold">{request.title}</h5>
                      <p className="card-text text-muted mb-3">{request.description}</p>

                      <div className="row g-3 text-sm">
                        {request.type === 'day_off' ? (
                          <div className="col-auto">
                            <div className="d-flex align-items-center text-muted">
                              <i className="bi bi-calendar-range me-2 text-primary"></i>
                              <span className="small">
                                <strong>Period:</strong> {formatDate(request.start_date)} - {formatDate(request.end_date)}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="col-auto">
                            <div className="d-flex align-items-center text-muted">
                              <i className="bi bi-currency-dollar me-2 text-success"></i>
                              <span className="small">
                                <strong>Amount:</strong> ${parseFloat(request.amount || 0).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="col-auto">
                          <div className="d-flex align-items-center text-muted">
                            <i className="bi bi-clock me-2"></i>
                            <span className="small">
                              <strong>Submitted:</strong> {formatDate(request.created_at)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4 text-md-end">
                      <div className="mb-3">
                        <span className={`badge rounded-pill px-3 py-2 fs-6 ${request.status === 'approved' ? 'bg-success bg-gradient' :
                          request.status === 'rejected' ? 'bg-danger bg-gradient' : 'bg-warning bg-gradient text-dark'
                          }`}>
                          <i className={`bi ${request.status === 'approved' ? 'bi-check-circle' :
                            request.status === 'rejected' ? 'bi-x-circle' : 'bi-clock'
                            } me-1`}></i>
                          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </span>
                      </div>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDelete(request.id, request.type)}
                        disabled={deletingId === `${request.type}-${request.id}`}
                      >
                        {deletingId === `${request.type}-${request.id}` ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                            Deleting...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-trash me-1"></i>
                            Delete
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-5 pt-4 border-top">
        <div className="row text-center text-md-start">
          <div className="col-md-4 mb-2">
            <small className="text-muted">
              <i className="bi bi-person-circle me-1"></i>
              <strong>Current User:</strong> {JSON.parse(localStorage.getItem('user') || '{}').name || 'User'}
            </small>
          </div>
          <div className="col-md-4 mb-2">
            <small className="text-muted">
              <i className="bi bi-clock me-1"></i>
              <strong>Last Updated:</strong> {new Date().toLocaleString()}
            </small>
          </div>
          <div className="col-md-4 mb-2">
            <small className="text-muted">
              <i className="bi bi-list-check me-1"></i>
              <strong>Showing:</strong> {filteredRequests.length} of {requests.length} requests
            </small>
          </div>
        </div>
      </div>

      <style jsx>{`
        .my-requests-container {
          padding: 1.5rem;
          background-color: #f8f9fa;
        }
        
        .hover-shadow:hover {
          transform: translateY(-2px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
        
        .card {
          transition: all 0.3s ease;
        }
        
        .btn {
          transition: all 0.2s ease;
        }
        
        .alert {
          animation: slideInRight 0.3s ease-out;
        }
        
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>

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
};

export default MyRequests;
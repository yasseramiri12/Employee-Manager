import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../../config/api';

function RequestsManagement() {
  const [activeTab, setActiveTab] = useState('dayoff');
  const [dayOffRequests, setDayOffRequests] = useState([]);
  const [purchaseRequests, setPurchaseRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem('authToken');
        const dayOffResponse = await fetch(API_ENDPOINTS.dayoffRequests, {
          headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        if (!dayOffResponse.ok) {
          throw new Error(`Failed to fetch day off requests: ${dayOffResponse.status}`);
        }
        const dayOffData = await dayOffResponse.json();

        const purchaseResponse = await fetch(API_ENDPOINTS.purchaseRequests, {
          headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        if (!purchaseResponse.ok) {
          throw new Error(`Failed to fetch purchase requests: ${purchaseResponse.status}`);
        }
        const purchaseData = await purchaseResponse.json();

        setDayOffRequests(Array.isArray(dayOffData) ? dayOffData : []);
        setPurchaseRequests(Array.isArray(purchaseData) ? purchaseData : []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching requests:", err);
        setError(err.message);
        setLoading(false);

        if (process.env.NODE_ENV === 'development') {
          setDayOffRequests([
            {
              id: 1,
              employee_name: "John Doe",
              employee_id: 101,
              start_date: "2025-06-20",
              end_date: "2025-06-25",
              days_count: 5,
              reason: "Family vacation to Hawaii",
              status: "pending",
              created_at: "2025-06-01"
            },
            {
              id: 2,
              employee_name: "Jane Smith",
              employee_id: 102,
              start_date: "2025-07-10",
              end_date: "2025-07-12",
              days_count: 3,
              reason: "Personal appointment",
              status: "pending",
              created_at: "2025-06-05"
            }
          ]);

          setPurchaseRequests([
            {
              id: 1,
              employee_name: "Mike Johnson",
              employee_id: 103,
              item_name: "Office Chair",
              amount: 249.99,
              reason: "Current chair is broken",
              status: "pending",
              created_at: "2025-06-10"
            }
          ]);
        }
      }
    };

    fetchRequests();
  }, []);

  const showNotification = (message, type) => {
    setNotification({
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleApprove = async (id, type, employeeName) => {
    try {
      const url = type === 'dayoff'
        ? `${API_ENDPOINTS.dayoffRequests}/${id}/approve`
        : `${API_ENDPOINTS.purchaseRequests}/${id}/approve`;

      const token = localStorage.getItem('authToken');
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      await response.json();

      if (type === 'dayoff') {
        setDayOffRequests(prev => prev.filter(req => req.id !== id));
      } else {
        setPurchaseRequests(prev => prev.filter(req => req.id !== id));
      }

      showNotification(`Approved ${employeeName}'s ${type === 'dayoff' ? 'time-off' : 'purchase'} request`, 'success');
    } catch (err) {
      console.error(`Error approving ${type} request:`, err);
      showNotification(`Error approving request: ${err.message}`, 'error');
    }
  };

  const handleReject = async (id, type, employeeName) => {
    try {
      const url = type === 'dayoff'
        ? `${API_ENDPOINTS.dayoffRequests}/${id}/reject`
        : `${API_ENDPOINTS.purchaseRequests}/${id}/reject`;

      const token = localStorage.getItem('authToken');
      await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (type === 'dayoff') {
        setDayOffRequests(prev => prev.filter(req => req.id !== id));
      } else {
        setPurchaseRequests(prev => prev.filter(req => req.id !== id));
      }

      showNotification(`Rejected ${employeeName}'s ${type === 'dayoff' ? 'time-off' : 'purchase'} request`, 'error');
    } catch (err) {
      console.error(`Error rejecting ${type} request:`, err);
      showNotification(`Error rejecting request: ${err.message}`, 'error');
    }
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <h2 style={{ marginBottom: 'var(--spacing-xs)' }}>Requests Management</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
          Review and manage employee requests
        </p>
        <div className="card">
          <div className="card-body" style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
            <div className="spinner-border" role="status"></div>
            <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-text-muted)' }}>Loading requests...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && dayOffRequests.length === 0 && purchaseRequests.length === 0) {
    return (
      <div className="animate-fade-in">
        <h2 style={{ marginBottom: 'var(--spacing-xs)' }}>Requests Management</h2>
        <div className="card">
          <div className="card-body">
            <div className="alert alert-danger">
              <h5>Error Loading Data</h5>
              <p>{error}</p>
              <button className="btn btn-outline-danger" onClick={() => window.location.reload()}>
                <i className="bi bi-arrow-clockwise me-1"></i>Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Toast notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          backgroundColor: notification.type === 'success' ? 'var(--color-success)' : 'var(--color-danger)',
          color: 'white',
          padding: 'var(--spacing-md) var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          zIndex: 1050,
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-sm)',
          minWidth: '300px',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <i className={`bi ${notification.type === 'success' ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}`}></i>
          <span style={{ flex: 1 }}>{notification.message}</span>
          <button
            onClick={() => setNotification(null)}
            style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
      )}

      {/* Page Header */}
      <div style={{ marginBottom: 'var(--spacing-lg)' }}>
        <h2 style={{ margin: 0, marginBottom: 'var(--spacing-xs)' }}>Requests Management</h2>
        <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
          Review and manage employee time-off and purchase requests
        </p>
      </div>

      <div className="card">
        {/* Tabs */}
        <div style={{
          borderBottom: '2px solid var(--color-border)',
          padding: '0 var(--spacing-lg)'
        }}>
          <div style={{ display: 'flex', gap: 0 }}>
            <button
              onClick={() => setActiveTab('dayoff')}
              style={{
                padding: 'var(--spacing-md) var(--spacing-lg)',
                border: 'none',
                background: 'transparent',
                borderBottom: activeTab === 'dayoff' ? '2px solid var(--color-primary)' : '2px solid transparent',
                marginBottom: '-2px',
                color: activeTab === 'dayoff' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontWeight: 'var(--font-weight-medium)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                transition: 'all var(--transition-base)'
              }}
            >
              <i className="bi bi-calendar-check"></i>
              Time-Off Requests
              {dayOffRequests.length > 0 && (
                <span style={{
                  backgroundColor: 'var(--color-primary)',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'var(--font-weight-semibold)'
                }}>
                  {dayOffRequests.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('purchase')}
              style={{
                padding: 'var(--spacing-md) var(--spacing-lg)',
                border: 'none',
                background: 'transparent',
                borderBottom: activeTab === 'purchase' ? '2px solid var(--color-primary)' : '2px solid transparent',
                marginBottom: '-2px',
                color: activeTab === 'purchase' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontWeight: 'var(--font-weight-medium)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                transition: 'all var(--transition-base)'
              }}
            >
              <i className="bi bi-cart"></i>
              Purchase Requests
              {purchaseRequests.length > 0 && (
                <span style={{
                  backgroundColor: 'var(--color-primary)',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'var(--font-weight-semibold)'
                }}>
                  {purchaseRequests.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="card-body" style={{ padding: 0 }}>
          {activeTab === 'dayoff' ? (
            dayOffRequests.length > 0 ? (
              <div>
                {dayOffRequests.map((req, index) => (
                  <div
                    key={req.id}
                    style={{
                      padding: 'var(--spacing-lg)',
                      borderBottom: index < dayOffRequests.length - 1 ? '1px solid var(--color-border-light)' : 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 'var(--spacing-lg)',
                      transition: 'background-color var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-background)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-sm)'
                      }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: 'var(--radius-full)',
                          background: 'linear-gradient(135deg, var(--color-primary) 0%, #3730A3 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: 'var(--font-weight-semibold)',
                          fontSize: 'var(--font-size-sm)'
                        }}>
                          {(req.employee?.name || req.employee_name || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 style={{ margin: 0, fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)' }}>
                            {req.employee?.name || req.employee_name || 'Unknown Employee'}
                          </h4>
                          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                            Requested {new Date(req.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-lg)',
                        marginBottom: 'var(--spacing-sm)'
                      }}>
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--color-text-secondary)',
                          fontSize: 'var(--font-size-sm)'
                        }}>
                          <i className="bi bi-calendar-range"></i>
                          {req.start_date} → {req.end_date}
                        </span>
                        <span className="badge badge-pending">
                          {req.days_count || 'Multiple'} days
                        </span>
                      </div>

                      <p style={{
                        margin: 0,
                        color: 'var(--color-text-secondary)',
                        fontSize: 'var(--font-size-sm)'
                      }}>
                        {req.reason}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                      <button
                        className="btn"
                        onClick={() => handleApprove(req.id, 'dayoff', req.employee_name)}
                        style={{
                          backgroundColor: 'var(--color-success)',
                          color: 'white',
                          border: 'none',
                          padding: '8px 16px',
                          fontSize: 'var(--font-size-sm)'
                        }}
                      >
                        <i className="bi bi-check-lg me-1"></i>Approve
                      </button>
                      <button
                        className="btn"
                        onClick={() => handleReject(req.id, 'dayoff', req.employee_name)}
                        style={{
                          backgroundColor: 'var(--color-danger)',
                          color: 'white',
                          border: 'none',
                          padding: '8px 16px',
                          fontSize: 'var(--font-size-sm)'
                        }}
                      >
                        <i className="bi bi-x-lg me-1"></i>Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
                <i className="bi bi-calendar3-check" style={{
                  fontSize: '3rem',
                  color: 'var(--color-text-muted)',
                  display: 'block',
                  marginBottom: 'var(--spacing-md)'
                }}></i>
                <h5 style={{ color: 'var(--color-text-secondary)' }}>No time-off requests pending</h5>
                <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>All requests have been processed</p>
              </div>
            )
          ) : (
            purchaseRequests.length > 0 ? (
              <div>
                {purchaseRequests.map((req, index) => (
                  <div
                    key={req.id}
                    style={{
                      padding: 'var(--spacing-lg)',
                      borderBottom: index < purchaseRequests.length - 1 ? '1px solid var(--color-border-light)' : 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 'var(--spacing-lg)',
                      transition: 'background-color var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-background)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-sm)'
                      }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: 'var(--radius-full)',
                          background: 'linear-gradient(135deg, var(--color-success) 0%, #059669 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: 'var(--font-weight-semibold)',
                          fontSize: 'var(--font-size-sm)'
                        }}>
                          {(req.employee?.name || req.employee_name || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 style={{ margin: 0, fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)' }}>
                            {req.employee?.name || req.employee_name || 'Unknown Employee'}
                          </h4>
                          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
                            Requested {new Date(req.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-sm)'
                      }}>
                        <span style={{ fontWeight: 'var(--font-weight-medium)' }}>
                          {req.title || req.item_name}
                        </span>
                        <span style={{
                          backgroundColor: 'var(--color-success-light)',
                          color: '#059669',
                          padding: '2px 10px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: 'var(--font-size-sm)',
                          fontWeight: 'var(--font-weight-semibold)'
                        }}>
                          ${req.amount}
                        </span>
                        {req.priority && (
                          <span style={{
                            backgroundColor: req.priority === 'high' ? 'var(--color-danger-light)' : 'var(--color-warning-light)',
                            color: req.priority === 'high' ? '#DC2626' : '#D97706',
                            padding: '2px 10px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: 'var(--font-size-xs)',
                            fontWeight: 'var(--font-weight-medium)'
                          }}>
                            {req.priority}
                          </span>
                        )}
                      </div>

                      <p style={{
                        margin: 0,
                        color: 'var(--color-text-secondary)',
                        fontSize: 'var(--font-size-sm)'
                      }}>
                        {req.description || req.reason}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                      <button
                        className="btn"
                        onClick={() => handleApprove(req.id, 'purchase', req.employee_name)}
                        style={{
                          backgroundColor: 'var(--color-success)',
                          color: 'white',
                          border: 'none',
                          padding: '8px 16px',
                          fontSize: 'var(--font-size-sm)'
                        }}
                      >
                        <i className="bi bi-check-lg me-1"></i>Approve
                      </button>
                      <button
                        className="btn"
                        onClick={() => handleReject(req.id, 'purchase', req.employee_name)}
                        style={{
                          backgroundColor: 'var(--color-danger)',
                          color: 'white',
                          border: 'none',
                          padding: '8px 16px',
                          fontSize: 'var(--font-size-sm)'
                        }}
                      >
                        <i className="bi bi-x-lg me-1"></i>Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
                <i className="bi bi-cart-check" style={{
                  fontSize: '3rem',
                  color: 'var(--color-text-muted)',
                  display: 'block',
                  marginBottom: 'var(--spacing-md)'
                }}></i>
                <h5 style={{ color: 'var(--color-text-secondary)' }}>No purchase requests pending</h5>
                <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>All requests have been processed</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default RequestsManagement;
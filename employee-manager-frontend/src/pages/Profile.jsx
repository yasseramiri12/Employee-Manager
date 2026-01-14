import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const navigate = useNavigate();

    // Get user info from localStorage
    const getUserInfo = () => {
        try {
            return JSON.parse(localStorage.getItem('user') || '{}');
        } catch {
            return {};
        }
    };

    const user = getUserInfo();

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <div className="animate-fade-in">
            {/* Page Header */}
            <div className="mb-4">
                <h2 className="h3 mb-1">My Profile</h2>
                <p className="text-secondary">View and manage your personal information</p>
            </div>

            <div className="row g-4">
                {/* Profile Card */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm text-center" style={{ borderRadius: '12px' }}>
                        <div className="card-body p-4">
                            {/* Avatar */}
                            <div
                                className="d-inline-flex align-items-center justify-content-center mx-auto mb-3"
                                style={{
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #4F46E5 0%, #3730A3 100%)',
                                    color: 'white',
                                    fontSize: '2.5rem',
                                    fontWeight: 600
                                }}
                            >
                                {getInitials(user.name || user.username)}
                            </div>

                            <h4 className="fw-bold mb-1">{user.name || 'User'}</h4>
                            <p className="text-secondary mb-3">@{user.username || 'username'}</p>

                            <span className={`badge ${user.is_admin ? 'bg-primary' : 'bg-success'} mb-3`}>
                                {user.is_admin ? 'Administrator' : 'Employee'}
                            </span>

                            <div className="d-grid gap-2 mt-3">
                                <button
                                    className="btn btn-outline-primary"
                                    onClick={() => navigate('/change-password')}
                                >
                                    <i className="bi bi-key me-2"></i>
                                    Change Password
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details Card */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                        <div className="card-header bg-transparent border-bottom-0 pt-4 px-4">
                            <h5 className="fw-bold d-flex align-items-center gap-2 mb-0">
                                <i className="bi bi-person-vcard" style={{ color: 'var(--color-primary)' }}></i>
                                Account Details
                            </h5>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <label className="form-label small text-secondary fw-semibold text-uppercase">Full Name</label>
                                    <p className="fw-medium mb-0">{user.name || '-'}</p>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small text-secondary fw-semibold text-uppercase">Username</label>
                                    <p className="fw-medium mb-0">{user.username || '-'}</p>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small text-secondary fw-semibold text-uppercase">Email Address</label>
                                    <p className="fw-medium mb-0">{user.email || '-'}</p>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small text-secondary fw-semibold text-uppercase">Account Type</label>
                                    <p className="fw-medium mb-0">{user.is_admin ? 'Administrator' : 'Employee'}</p>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label small text-secondary fw-semibold text-uppercase">User ID</label>
                                    <p className="fw-medium mb-0">{user.id || '-'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="card border-0 shadow-sm mt-4" style={{ borderRadius: '12px' }}>
                        <div className="card-header bg-transparent border-bottom-0 pt-4 px-4">
                            <h5 className="fw-bold d-flex align-items-center gap-2 mb-0">
                                <i className="bi bi-lightning" style={{ color: 'var(--color-primary)' }}></i>
                                Quick Actions
                            </h5>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div className="d-flex flex-wrap gap-2">
                                <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate('/settings')}>
                                    <i className="bi bi-gear me-1"></i> Settings
                                </button>
                                <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate('/my-requests')}>
                                    <i className="bi bi-folder me-1"></i> My Requests
                                </button>
                                {user.is_admin && (
                                    <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate('/adminDashboard')}>
                                        <i className="bi bi-grid me-1"></i> Dashboard
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

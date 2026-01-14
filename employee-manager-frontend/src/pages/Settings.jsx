import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
    const navigate = useNavigate();
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [emailNotifications, setEmailNotifications] = useState(true);

    // Get user info from localStorage
    const getUserInfo = () => {
        try {
            return JSON.parse(localStorage.getItem('user') || '{}');
        } catch {
            return {};
        }
    };

    const user = getUserInfo();

    return (
        <div className="animate-fade-in">
            {/* Page Header */}
            <div className="mb-4">
                <h2 className="h3 mb-1">Settings</h2>
                <p className="text-secondary">Manage your account preferences and application settings</p>
            </div>

            <div className="row g-4">
                {/* Notifications Settings */}
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                        <div className="card-header bg-transparent border-bottom-0 pt-4 px-4">
                            <h5 className="fw-bold d-flex align-items-center gap-2 mb-0">
                                <i className="bi bi-bell" style={{ color: 'var(--color-primary)' }}></i>
                                Notifications
                            </h5>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                                <div>
                                    <p className="fw-medium mb-1">Push Notifications</p>
                                    <small className="text-secondary">Receive notifications about updates and activities</small>
                                </div>
                                <div className="form-check form-switch">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={notificationsEnabled}
                                        onChange={() => setNotificationsEnabled(!notificationsEnabled)}
                                        style={{ width: '3rem', height: '1.5rem' }}
                                    />
                                </div>
                            </div>
                            <div className="d-flex justify-content-between align-items-center py-3">
                                <div>
                                    <p className="fw-medium mb-1">Email Notifications</p>
                                    <small className="text-secondary">Receive email updates about requests and approvals</small>
                                </div>
                                <div className="form-check form-switch">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={emailNotifications}
                                        onChange={() => setEmailNotifications(!emailNotifications)}
                                        style={{ width: '3rem', height: '1.5rem' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Account Settings */}
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                        <div className="card-header bg-transparent border-bottom-0 pt-4 px-4">
                            <h5 className="fw-bold d-flex align-items-center gap-2 mb-0">
                                <i className="bi bi-person-gear" style={{ color: 'var(--color-primary)' }}></i>
                                Account
                            </h5>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                                <div>
                                    <p className="fw-medium mb-1">Change Password</p>
                                    <small className="text-secondary">Update your login credentials</small>
                                </div>
                                <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => navigate('/change-password')}
                                >
                                    <i className="bi bi-key me-1"></i>
                                    Change
                                </button>
                            </div>
                            <div className="d-flex justify-content-between align-items-center py-3">
                                <div>
                                    <p className="fw-medium mb-1">My Profile</p>
                                    <small className="text-secondary">View and edit your profile information</small>
                                </div>
                                <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => navigate('/profile')}
                                >
                                    <i className="bi bi-person me-1"></i>
                                    View
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* About Section */}
                <div className="col-12">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                        <div className="card-header bg-transparent border-bottom-0 pt-4 px-4">
                            <h5 className="fw-bold d-flex align-items-center gap-2 mb-0">
                                <i className="bi bi-info-circle" style={{ color: 'var(--color-primary)' }}></i>
                                About
                            </h5>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div className="row">
                                <div className="col-md-6">
                                    <p className="small mb-2"><strong>Application:</strong> HR Employee Manager</p>
                                    <p className="small mb-2"><strong>Version:</strong> 2.0.0</p>
                                </div>
                                <div className="col-md-6">
                                    <p className="small mb-2"><strong>Logged in as:</strong> {user.name || user.username || 'User'}</p>
                                    <p className="small mb-2"><strong>Role:</strong> {user.is_admin ? 'Administrator' : 'Employee'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

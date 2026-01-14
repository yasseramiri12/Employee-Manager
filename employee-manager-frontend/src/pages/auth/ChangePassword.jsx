import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../../config/api';

export default function ChangePassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({
    password: '',
    confirm: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const employeeId = localStorage.getItem('employeeId');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (!employeeId) {
        throw new Error('Employee ID not found. Please log in again.');
      }

      if (form.password.length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }

      if (form.password !== form.confirm) {
        throw new Error('Passwords do not match.');
      }

      const token = localStorage.getItem('authToken');
      const res = await fetch(API_ENDPOINTS.changePassword, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          id: employeeId,
          password: form.password,
          password_confirmation: form.confirm,
        }),

      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 422 && data.errors) {
          const firstField = Object.keys(data.errors)[0];
          throw new Error(data.errors[firstField][0]);
        }
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }

      setSuccess('Password changed successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Hero Section */}
      <div className="auth-hero" style={{ height: '35vh', minHeight: '240px' }}>
        <div className="auth-hero-content" style={{ paddingBottom: '2rem' }}>
          <div className="auth-brand">
            <div className="auth-brand-icon">
              <span className="material-symbols-outlined">security</span>
            </div>
            <span className="auth-brand-text">Nexus Security</span>
          </div>
          <h1 className="auth-hero-title">
            Secure your account.
          </h1>
          <p className="auth-hero-subtitle">
            Set a new password to continue accessing your dashboard.
          </p>
        </div>
      </div>

      {/* Change Password Card */}
      <div className="auth-card-wrapper">
        <div className="auth-card">
          <div className="mb-4">
            <h2 className="h4 fw-bold text-dark mb-1">Update Password</h2>
            <p className="text-secondary small mb-0">Please choose a strong password you haven't used before.</p>
          </div>

          {error && (
            <div className="auth-alert auth-alert-error">
              <span className="material-symbols-outlined">warning</span>
              {error}
            </div>
          )}

          {success && (
            <div className="auth-alert auth-alert-success">
              <span className="material-symbols-outlined">check_circle</span>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* New Password Input */}
            <div className="auth-input-group">
              <label className="auth-input-label" htmlFor="password">
                New Password
              </label>
              <div className="position-relative">
                <span className="auth-input-icon material-symbols-outlined">lock_reset</span>
                <input
                  className="auth-input"
                  id="password"
                  placeholder="Enter new password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  style={{ paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="auth-input-toggle"
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility' : 'visibility_off'}
                  </span>
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div className="auth-input-group">
              <label className="auth-input-label" htmlFor="confirm">
                Confirm Password
              </label>
              <div className="position-relative">
                <span className="auth-input-icon material-symbols-outlined">shield</span>
                <input
                  className="auth-input"
                  id="confirm"
                  placeholder="Confirm your password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={form.confirm}
                  onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                  required
                  style={{ paddingRight: '3rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="auth-input-toggle"
                >
                  <span className="material-symbols-outlined">
                    {showConfirmPassword ? 'visibility' : 'visibility_off'}
                  </span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="auth-btn-primary mt-3"
            >
              {loading ? (
                <div className="auth-spinner"></div>
              ) : (
                <>
                  Update Password
                  <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>verified_user</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-secondary small mb-0 d-flex align-items-center justify-content-center gap-2">
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>lock</span>
              Password must be at least 6 characters long
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
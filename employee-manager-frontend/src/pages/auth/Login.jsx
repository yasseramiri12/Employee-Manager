import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../../config/api';

export default function EmployeeLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.username.trim()) {
      newErrors.username = 'Username or Email is required';
    }
    if (!form.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setErrors({});

    try {
      const response = await fetch(API_ENDPOINTS.login, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          username: form.username,
          password: form.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      if (data.token) {
        localStorage.setItem('authToken', data.token);
      }

      if (data.user) {
        const userInfo = {
          id: data.user.id,
          name: data.user.name,
          username: data.user.username,
          email: data.user.email,
          is_admin: Boolean(data.user.is_admin),
          must_change_password: Boolean(data.user.must_change_password)
        };

        localStorage.setItem('user', JSON.stringify(userInfo));
        localStorage.setItem('employeeId', data.user.id);

        if (userInfo.is_admin) {
          localStorage.setItem('isAdmin', 'true');
          navigate('/adminDashboard');
        } else if (userInfo.must_change_password) {
          navigate('/change-password');
        } else {
          navigate('/');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrors({
        general: error.message === 'Failed to fetch'
          ? 'Unable to connect to server. Please try again.'
          : error.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Hero Section */}
      <div className="auth-hero">
        <div className="auth-hero-content">
          <div className="auth-brand">
            <div className="auth-brand-icon">
              <span className="material-symbols-outlined">dataset</span>
            </div>
            <span className="auth-brand-text">Nexus HR</span>
          </div>
          <h1 className="auth-hero-title">
            Empowering people, driving success.
          </h1>
          <p className="auth-hero-subtitle">
            Your workforce, managed efficiently.
          </p>
        </div>
      </div>

      {/* Login Card */}
      <div className="auth-card-wrapper">
        <div className="auth-card">
          <div className="mb-4">
            <h2 className="h4 fw-bold text-dark mb-1">Welcome back</h2>
            <p className="text-secondary small mb-0">Please enter your details to sign in.</p>
          </div>

          {errors.general && (
            <div className="auth-alert auth-alert-error">
              <span className="material-symbols-outlined">error</span>
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Username Input */}
            <div className="auth-input-group">
              <label className="auth-input-label" htmlFor="username">
                Username or Email
              </label>
              <div className="position-relative">
                <span className="auth-input-icon material-symbols-outlined">person</span>
                <input
                  className={`auth-input ${errors.username ? 'is-invalid' : ''}`}
                  id="username"
                  name="username"
                  placeholder="Enter your username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                />
              </div>
              {errors.username && <div className="text-danger small mt-1">{errors.username}</div>}
            </div>

            {/* Password Input */}
            <div className="auth-input-group">
              <label className="auth-input-label" htmlFor="password">
                Password
              </label>
              <div className="position-relative">
                <span className="auth-input-icon material-symbols-outlined">lock</span>
                <input
                  className={`auth-input ${errors.password ? 'is-invalid' : ''}`}
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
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
              {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
            </div>

            {/* Actions Row */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="rememberMe"
                />
                <label className="form-check-label small text-secondary" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <button
                type="button"
                className="btn btn-link p-0 text-decoration-none small fw-semibold"
                style={{ color: '#362bda' }}
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="auth-btn-primary"
            >
              {loading ? (
                <div className="auth-spinner"></div>
              ) : (
                <>
                  Sign In
                  <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-4 pt-4 border-top text-center">
            <p className="text-secondary small mb-0">
              Integrated Workforce Solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
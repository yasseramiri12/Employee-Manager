import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminNavbar = ({ username }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    navigate('/login');
    setShowMenu(false);
  };

  const getInitials = (name) => {
    if (!name) return 'A';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <header className="app-header">
      {/* Search Bar */}
      <div className="header-search">
        <i className="bi bi-search" style={{ color: 'var(--color-text-muted)' }}></i>
        <input
          type="text"
          placeholder="Search employees, requests..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Right Side Actions */}
      <div className="header-actions">
        {/* Notifications Dropdown */}
        <div className="position-relative">
          <button
            className="header-icon-btn"
            title="Notifications"
            onClick={() => document.getElementById('notif-dropdown').classList.toggle('d-none')}
          >
            <i className="bi bi-bell"></i>
            <span className="notification-badge">3</span>
          </button>
          <div
            id="notif-dropdown"
            className="d-none"
            style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '8px',
              width: '320px',
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-xl)',
              border: '1px solid var(--color-border)',
              zIndex: 1000,
              overflow: 'hidden'
            }}
          >
            <div style={{ padding: 'var(--spacing-md)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>Notifications</span>
              <button style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 'var(--font-size-sm)', cursor: 'pointer' }}>Mark all read</button>
            </div>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {[
                { icon: 'bi-person-plus', color: '#10B981', title: 'New employee added', desc: 'John Doe was added to the team', time: '2 hours ago' },
                { icon: 'bi-calendar-check', color: '#3B82F6', title: 'Time-off approved', desc: 'Your request for Dec 25 was approved', time: '4 hours ago' },
                { icon: 'bi-cart-check', color: '#F59E0B', title: 'Purchase request pending', desc: 'New laptop request needs review', time: 'Yesterday' },
              ].map((notif, i) => (
                <div key={i} style={{ padding: 'var(--spacing-md)', borderBottom: '1px solid var(--color-border-light)', display: 'flex', gap: 'var(--spacing-sm)', cursor: 'pointer' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: `${notif.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <i className={`bi ${notif.icon}`} style={{ color: notif.color }}></i>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>{notif.title}</p>
                    <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{notif.desc}</p>
                    <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: '2px' }}>{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: 'var(--spacing-sm)', textAlign: 'center', borderTop: '1px solid var(--color-border)' }}>
              <button style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', cursor: 'pointer' }}>View all notifications</button>
            </div>
          </div>
        </div>

        {/* Quick Add */}
        <button className="header-icon-btn" title="Quick Actions">
          <i className="bi bi-plus-lg"></i>
        </button>

        {/* Profile Dropdown */}
        <div className="position-relative">
          <div
            className="header-profile"
            onClick={() => setShowMenu(!showMenu)}
          >
            <div className="header-profile-avatar">
              {getInitials(username)}
            </div>
            <span className="header-profile-name">{username || 'Admin'}</span>
            <i className={`bi bi-chevron-${showMenu ? 'up' : 'down'}`} style={{
              fontSize: '12px',
              color: 'var(--color-text-muted)',
              marginLeft: '4px'
            }}></i>
          </div>

          {/* Dropdown Menu */}
          {showMenu && (
            <>
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: 999
                }}
                onClick={() => setShowMenu(false)}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  minWidth: '220px',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--color-border)',
                  zIndex: 1000,
                  overflow: 'hidden',
                  animation: 'fadeIn 0.15s ease-out'
                }}
              >
                {/* User Info */}
                <div style={{
                  padding: 'var(--spacing-md)',
                  borderBottom: '1px solid var(--color-border)'
                }}>
                  <div style={{
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-text-muted)',
                    marginBottom: '4px'
                  }}>Signed in as</div>
                  <div style={{
                    fontWeight: 'var(--font-weight-semibold)',
                    color: 'var(--color-text-primary)'
                  }}>{username || 'Admin'}</div>
                </div>

                {/* Menu Items */}
                <div style={{ padding: 'var(--spacing-sm)' }}>
                  <button
                    style={{
                      width: '100%',
                      padding: 'var(--spacing-sm) var(--spacing-md)',
                      border: 'none',
                      background: 'transparent',
                      borderRadius: 'var(--radius-md)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--spacing-sm)',
                      color: 'var(--color-text-primary)',
                      fontSize: 'var(--font-size-sm)',
                      fontWeight: 'var(--font-weight-medium)',
                      transition: 'background-color var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-background)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    onClick={() => { navigate('/profile'); setShowMenu(false); }}
                  >
                    <i className="bi bi-person"></i>
                    My Profile
                  </button>
                  <button
                    style={{
                      width: '100%',
                      padding: 'var(--spacing-sm) var(--spacing-md)',
                      border: 'none',
                      background: 'transparent',
                      borderRadius: 'var(--radius-md)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--spacing-sm)',
                      color: 'var(--color-text-primary)',
                      fontSize: 'var(--font-size-sm)',
                      fontWeight: 'var(--font-weight-medium)',
                      transition: 'background-color var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-background)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    onClick={() => { navigate('/change-password'); setShowMenu(false); }}
                  >
                    <i className="bi bi-key"></i>
                    Change Password
                  </button>
                </div>

                {/* Logout */}
                <div style={{
                  padding: 'var(--spacing-sm)',
                  borderTop: '1px solid var(--color-border)'
                }}>
                  <button
                    style={{
                      width: '100%',
                      padding: 'var(--spacing-sm) var(--spacing-md)',
                      border: 'none',
                      background: 'transparent',
                      borderRadius: 'var(--radius-md)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--spacing-sm)',
                      color: 'var(--color-danger)',
                      fontSize: 'var(--font-size-sm)',
                      fontWeight: 'var(--font-weight-medium)',
                      transition: 'background-color var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-danger-light)'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    onClick={handleLogout}
                  >
                    <i className="bi bi-box-arrow-right"></i>
                    Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
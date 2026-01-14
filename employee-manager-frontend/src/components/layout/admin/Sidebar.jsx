import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { id: 'dashboard', icon: 'bi-grid-1x2-fill', label: 'Dashboard', path: '/adminDashboard' },
  { id: 'employees', icon: 'bi-people-fill', label: 'Directory', path: '/admin' },
  { id: 'requests', icon: 'bi-calendar-check', label: 'Time-Off', path: '/requests' },
  { id: 'settings', icon: 'bi-gear', label: 'Settings', path: '/settings' },
];

const AdminSidebar = ({ activeSection, onSectionChange }) => {
  const location = useLocation();

  return (
    <aside className="app-sidebar">
      {/* Logo Section */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <i className="bi bi-building"></i>
          </div>
          <span className="sidebar-logo-text">HR Portal</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map(item => {
          const isActive =
            activeSection === item.id ||
            location.pathname === item.path;

          return (
            <Link
              to={item.path}
              key={item.id}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onSectionChange?.(item.id)}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{
        padding: 'var(--spacing-md) var(--spacing-lg)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        marginTop: 'auto'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-sm)',
          fontSize: 'var(--font-size-sm)',
          color: 'var(--sidebar-text)'
        }}>
          <i className="bi bi-shield-check"></i>
          <span>Admin Panel v2.0</span>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
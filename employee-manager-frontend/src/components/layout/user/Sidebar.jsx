import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: 'bi-grid-1x2-fill' },
  { id: 'my-requests', label: 'My Requests', path: '/my-requests', icon: 'bi-folder-fill' },
  { id: 'purchase-request', label: 'Purchase Request', path: '/purchase-request', icon: 'bi-cart-fill' },
  { id: 'day-off-request', label: 'Time-Off Request', path: '/day-off-request', icon: 'bi-calendar-check' },
  { id: 'help', label: 'Help', path: '/help', icon: 'bi-question-circle-fill' },
];

function Sidebar({ activeSection, onSectionChange }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const handleSectionClick = (section, path) => {
    onSectionChange(section);
    navigate(path);
  };

  return (
    <aside className="app-sidebar">
      {/* Logo Section */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <i className="bi bi-people-fill"></i>
          </div>
          <span className="sidebar-logo-text">Employee Hub</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map(item => {
          const isActive = currentPath === item.path;

          return (
            <a
              key={item.id}
              href="#"
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick(item.id, item.path);
              }}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
              {item.id === 'my-requests'

              }
            </a>
          );
        })}
      </nav>

      {/* User Section at Bottom */}
      <div style={{
        padding: 'var(--spacing-md) var(--spacing-lg)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        marginTop: 'auto'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-sm)'
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, #3730A3 100%)',
            borderRadius: 'var(--radius-full)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            YA
          </div>
          <div>
            <div style={{
              color: 'white',
              fontSize: 'var(--font-size-sm)',
              fontWeight: '500'
            }}>Yasser Amiri</div>
            <div style={{
              color: 'var(--color-success)',
              fontSize: 'var(--font-size-xs)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <span style={{
                width: '6px',
                height: '6px',
                backgroundColor: 'var(--color-success)',
                borderRadius: '50%'
              }}></span>
              Online
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
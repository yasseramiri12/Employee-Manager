import React, { useEffect, useState } from 'react';
import { API_ENDPOINTS } from '../../config/api';

function AdminDashboard() {
  const [stats, setStats] = useState({
    employees: 0,
    pendingDayOffs: 0,
    pendingPurchases: 0,
    issues: 0
  });

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    fetch(API_ENDPOINTS.adminSummary, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(() => setStats({
        employees: 0,
        pendingDayOffs: 0,
        pendingPurchases: 0,
        issues: 0
      }));
  }, []);

  const metricCards = [
    {
      label: 'Total Employees',
      value: stats.employees,
      icon: 'bi-people-fill',
      bgColor: '#EEF2FF',
      iconColor: '#4F46E5',
      trend: '+2 this month',
      trendUp: true
    },
    {
      label: 'Pending Time-Off',
      value: stats.pendingDayOffs,
      icon: 'bi-calendar-check',
      bgColor: '#FEF3C7',
      iconColor: '#D97706',
      trend: 'Requires action',
      trendUp: false
    },
    {
      label: 'Purchase Requests',
      value: stats.pendingPurchases,
      icon: 'bi-cart-check',
      bgColor: '#D1FAE5',
      iconColor: '#059669',
      trend: 'Awaiting review',
      trendUp: true
    },
    {
      label: 'Open Issues',
      value: stats.issues,
      icon: 'bi-exclamation-triangle',
      bgColor: '#FEE2E2',
      iconColor: '#DC2626',
      trend: 'Need attention',
      trendUp: false
    },
  ];

  const recentActivities = [
    { id: 1, action: 'New employee onboarded', time: '2 hours ago', icon: 'bi-person-plus', color: '#10B981', bgColor: '#D1FAE5' },
    { id: 2, action: 'Time-off request submitted', time: '4 hours ago', icon: 'bi-calendar-event', color: '#3B82F6', bgColor: '#DBEAFE' },
    { id: 3, action: 'Purchase request approved', time: 'Yesterday', icon: 'bi-check-circle', color: '#10B981', bgColor: '#D1FAE5' },
    { id: 4, action: 'New request pending review', time: '2 days ago', icon: 'bi-clock-history', color: '#F59E0B', bgColor: '#FEF3C7' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header Section */}
      <div className="card border-0 mb-4" style={{
        background: 'linear-gradient(135deg, #362bda 0%, #1e1b7a 100%)',
        borderRadius: '16px'
      }}>
        <div className="card-body p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-2" style={{ opacity: 0.8 }}>
                <i className="bi bi-grid-1x2-fill text-white"></i>
                <span className="text-white small fw-semibold text-uppercase" style={{ letterSpacing: '0.1em' }}>Overview</span>
              </div>
              <h1 className="h3 fw-bold text-white mb-1">Welcome back, Admin! 👋</h1>
              <p className="text-white mb-0" style={{ opacity: 0.8 }}>Keep track of your workforce and pending operations.</p>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-light btn-sm d-flex align-items-center gap-2">
                <i className="bi bi-download"></i>
                Export Report
              </button>
              <button className="btn btn-light btn-sm fw-bold d-flex align-items-center gap-2" style={{ color: '#362bda' }}>
                <i className="bi bi-plus-lg"></i>
                Add Employee
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="row g-4 mb-4">
        {metricCards.map((card, index) => (
          <div key={index} className="col-sm-6 col-lg-3">
            <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center justify-content-center" style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: card.bgColor
                  }}>
                    <i className={`bi ${card.icon}`} style={{ fontSize: '1.25rem', color: card.iconColor }}></i>
                  </div>
                  <span className={`badge ${card.trendUp ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}
                    style={{ fontSize: '0.65rem', fontWeight: 600 }}>
                    {card.trend}
                  </span>
                </div>
                <h2 className="h3 fw-bold mb-1">{card.value}</h2>
                <p className="text-secondary small mb-0">{card.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Activities */}
      <div className="row g-4">
        {/* Chart Section */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                <div>
                  <h5 className="fw-bold mb-1 d-flex align-items-center gap-2">
                    <i className="bi bi-graph-up" style={{ color: '#362bda' }}></i>
                    Workforce Trends
                  </h5>
                  <p className="text-secondary small mb-0">Growth and request indicators</p>
                </div>
                <div className="btn-group btn-group-sm">
                  <button className="btn btn-primary" style={{ backgroundColor: '#362bda', borderColor: '#362bda' }}>Monthly</button>
                  <button className="btn btn-outline-secondary">Quarterly</button>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-center" style={{ height: '280px' }}>
                <div className="text-center text-secondary">
                  <i className="bi bi-bar-chart-line display-4 mb-3 d-block" style={{ opacity: 0.3 }}></i>
                  <p className="mb-0">Chart visualization</p>
                  <small>Employee growth and request trends</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-clock-history" style={{ color: '#F59E0B' }}></i>
                Recent Updates
              </h5>
              <div className="d-flex flex-column gap-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="d-flex gap-3 align-items-start">
                    <div className="d-flex align-items-center justify-content-center flex-shrink-0" style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: activity.bgColor
                    }}>
                      <i className={`bi ${activity.icon}`} style={{ color: activity.color }}></i>
                    </div>
                    <div className="flex-grow-1 border-bottom pb-3">
                      <p className="fw-semibold mb-1 small">{activity.action}</p>
                      <small className="text-secondary d-flex align-items-center gap-1">
                        <i className="bi bi-clock"></i>
                        {activity.time}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn btn-outline-secondary btn-sm w-100 mt-3">
                See All Activities
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
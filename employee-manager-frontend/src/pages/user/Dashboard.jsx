import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { API_ENDPOINTS } from '../../config/api';

function getStatusBadgeClass(status) {
  switch (status) {
    case 'Approved': return 'badge-active';
    case 'Pending': return 'badge-pending';
    case 'Rejected': return 'badge bg-danger';
    default: return 'badge bg-secondary';
  }
}

function getTypeBadgeStyle(type) {
  if (type === 'Purchase') {
    return {
      backgroundColor: 'var(--color-primary-light)',
      color: 'var(--color-primary)'
    };
  }
  return {
    backgroundColor: 'var(--color-info-light)',
    color: '#2563EB'
  };
}

function Home() {
  const navigate = useNavigate();
  const [dashboardCards, setDashboardCards] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get user info
  const getUserName = () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      return user.name || 'there';
    } catch {
      return 'there';
    }
  };

  useEffect(() => {
    async function fetchDashboardData() {
      setLoading(true);

      // Default fallback data
      const defaultCards = [
        { label: 'Total Requests', value: 12, bg: 'primary', change: '+3' },
        { label: 'Pending', value: 3, bg: 'warning', change: '2 new' },
        { label: 'Approved', value: 8, bg: 'success', change: '+5' },
        { label: 'Rejected', value: 1, bg: 'danger', change: '-1' },
      ];
      const defaultChartData = [
        { month: 'Jan', requests: 4 },
        { month: 'Feb', requests: 6 },
        { month: 'Mar', requests: 8 },
        { month: 'Apr', requests: 5 },
        { month: 'May', requests: 9 },
        { month: 'Jun', requests: 12 },
      ];
      const defaultPieData = [
        { name: 'Approved', value: 8, color: '#10B981' },
        { name: 'Pending', value: 3, color: '#F59E0B' },
        { name: 'Rejected', value: 1, color: '#EF4444' },
      ];

      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(API_ENDPOINTS.dashboard, {
          headers: {
            'Accept': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
          },
          credentials: 'include',
        });
        const data = await response.json();

        // Use API data if available and non-empty, otherwise use fallback
        setDashboardCards(data.cards && data.cards.length > 0 ? data.cards : defaultCards);
        setChartData(data.chart && data.chart.length > 0 ? data.chart : defaultChartData);
        setPieData(data.pie && data.pie.length > 0 ? data.pie : defaultPieData);
        setRecentRequests(data.recentRequests || []);
      } catch (err) {
        console.error(err);
        // Use fallback data on error
        setDashboardCards(defaultCards);
        setChartData(defaultChartData);
        setPieData(defaultPieData);
      }
      setLoading(false);
    }
    fetchDashboardData();
  }, []);

  const cardIcons = {
    'Total Requests': 'bi-folder-fill',
    'Pending': 'bi-clock-fill',
    'Approved': 'bi-check-circle-fill',
    'Rejected': 'bi-x-circle-fill'
  };

  const cardTypes = {
    'Total Requests': 'primary',
    'Pending': 'warning',
    'Approved': 'success',
    'Rejected': 'danger'
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px'
      }}>
        <div className="spinner-border" role="status" style={{ color: 'var(--color-primary)' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--spacing-xs)' }}>
              Welcome back, {getUserName()}! 👋
            </h1>
            <p style={{ fontSize: 'var(--font-size-base)', opacity: 0.9, margin: 0 }}>
              Track your requests and manage your work efficiently.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
            <button
              className="btn"
              onClick={() => navigate('/purchase-request')}
              style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: 'none',
                padding: 'var(--spacing-sm) var(--spacing-md)',
                borderRadius: 'var(--radius-md)',
                fontWeight: 'var(--font-weight-medium)'
              }}
            >
              <i className="bi bi-plus-lg me-2"></i>New Request
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--spacing-lg)',
        marginBottom: 'var(--spacing-lg)'
      }}>
        {dashboardCards.map((card, index) => (
          <div key={index} className="metric-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className={`metric-card-icon ${cardTypes[card.label] || card.bg}`}>
                <i className={`bi ${cardIcons[card.label] || 'bi-folder'}`}></i>
              </div>
              <span style={{
                fontSize: 'var(--font-size-xs)',
                color: 'var(--color-text-muted)',
                backgroundColor: 'var(--color-background)',
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)'
              }}>
                {card.change}
              </span>
            </div>
            <div className="metric-card-value">{card.value}</div>
            <div className="metric-card-label">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.5fr 1fr',
        gap: 'var(--spacing-lg)',
        marginBottom: 'var(--spacing-lg)'
      }}>
        {/* Bar Chart */}
        <div className="card">
          <div className="card-header" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 'var(--font-size-lg)' }}>
                <i className="bi bi-bar-chart-fill me-2" style={{ color: 'var(--color-primary)' }}></i>
                Monthly Requests
              </h3>
            </div>
          </div>
          <div className="card-body" style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="requests"
                  stroke="#4F46E5"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRequests)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="card">
          <div className="card-header">
            <h3 style={{ margin: 0, fontSize: 'var(--font-size-lg)' }}>
              <i className="bi bi-pie-chart-fill me-2" style={{ color: 'var(--color-success)' }}></i>
              Status Distribution
            </h3>
          </div>
          <div className="card-body" style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 'var(--spacing-lg)',
              marginTop: 'var(--spacing-sm)'
            }}>
              {pieData.map((entry, idx) => (
                <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: entry.color
                  }}></span>
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                    {entry.name}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Requests Table */}
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-header" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ margin: 0, fontSize: 'var(--font-size-lg)' }}>
            <i className="bi bi-clock-history me-2" style={{ color: 'var(--color-info)' }}></i>
            Recent Requests
          </h3>
          <button
            className="btn btn-link"
            onClick={() => navigate('/my-requests')}
            style={{
              padding: 0,
              color: 'var(--color-primary)',
              textDecoration: 'none',
              fontSize: 'var(--font-size-sm)',
              fontWeight: 'var(--font-weight-medium)'
            }}
          >
            View All <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table table-hover" style={{ margin: 0 }}>
            <thead>
              <tr>
                <th>Request</th>
                <th>Type</th>
                <th>Status</th>
                <th>Date</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.length > 0 ? recentRequests.map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{r.item}</td>
                  <td>
                    <span className="badge" style={getTypeBadgeStyle(r.type)}>
                      {r.type}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(r.status)}`}>
                      {r.status}
                    </span>
                  </td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>{r.date}</td>
                  <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{r.amount}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" style={{
                    textAlign: 'center',
                    padding: 'var(--spacing-xl)',
                    color: 'var(--color-text-muted)'
                  }}>
                    <i className="bi bi-inbox" style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--spacing-sm)' }}></i>
                    No recent requests found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 'var(--spacing-md)'
      }}>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/purchase-request')}
          style={{
            padding: 'var(--spacing-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--spacing-sm)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-medium)'
          }}
        >
          <i className="bi bi-cart-plus"></i>
          New Purchase Request
        </button>
        <button
          className="btn"
          onClick={() => navigate('/day-off-request')}
          style={{
            padding: 'var(--spacing-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--spacing-sm)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-medium)',
            backgroundColor: 'var(--color-info)',
            color: 'white',
            border: 'none'
          }}
        >
          <i className="bi bi-calendar-plus"></i>
          Request Time Off
        </button>
        <button
          className="btn"
          onClick={() => navigate('/my-requests')}
          style={{
            padding: 'var(--spacing-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--spacing-sm)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 'var(--font-weight-medium)',
            backgroundColor: 'var(--color-success)',
            color: 'white',
            border: 'none'
          }}
        >
          <i className="bi bi-eye"></i>
          View All Requests
        </button>
      </div>
    </div>
  );
}

export default Home;
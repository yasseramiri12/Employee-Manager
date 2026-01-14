import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../../config/api';
import ConfirmModal from '../../components/ConfirmModal';

function EmployeeList({ onEdit, onDelete, onResetPassword, onShowModal, refresh }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useMockData, setUseMockData] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const mockEmployees = [
    {
      id: 1, name: "John Doe", email: "john.doe@company.com", position: "Software Developer",
      department: "IT", phone: "+1-555-0123", salary: "75000", hire_date: "2023-01-15",
      status: "active", address: "123 Main St", city: "New York",
      profile_picture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2, name: "Jane Smith", email: "jane.smith@company.com", position: "Project Manager",
      department: "Operations", phone: "+1-555-0124", salary: "85000", hire_date: "2022-06-10",
      status: "active", address: "456 Oak Ave", city: "Los Angeles",
      profile_picture: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3, name: "Mike Johnson", email: "mike.johnson@company.com", position: "UI/UX Designer",
      department: "Design", phone: "+1-555-0125", salary: "70000", hire_date: "2023-03-20",
      status: "on_leave", address: "789 Pine Rd", city: "Chicago",
      profile_picture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 4, name: "Sarah Williams", email: "sarah.w@company.com", position: "HR Manager",
      department: "Human Resources", phone: "+1-555-0126", salary: "80000", hire_date: "2021-08-05",
      status: "active", address: "321 Elm St", city: "Boston"
    }
  ];

  useEffect(() => {
    if (useMockData) {
      setLoading(true);
      setTimeout(() => {
        setEmployees(mockEmployees);
        setLoading(false);
        setError(null);
      }, 500);
      return;
    }

    setLoading(true);
    setError(null);

    const token = localStorage.getItem('authToken');
    fetch(API_ENDPOINTS.employees, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setEmployees(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching employees:', err);
        setError(err.message);
        setLoading(false);
      });
  }, [refresh, useMockData]);

  // Filter employees
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || emp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <span className="badge badge-active">Active</span>;
      case 'inactive':
        return <span className="badge badge-inactive">Inactive</span>;
      case 'on_leave':
        return <span className="badge badge-leave">On Leave</span>;
      default:
        return <span className="badge badge-inactive">{status || 'Unknown'}</span>;
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (loading) {
    return (
      <div className="card">
        <div className="card-body" style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
          <div className="spinner-border" role="status"></div>
          <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-text-muted)' }}>Loading employees...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="card-body">
          <div className="alert alert-danger">
            <h5 style={{ marginBottom: 'var(--spacing-sm)' }}>Error Loading Employees</h5>
            <p style={{ marginBottom: 'var(--spacing-md)' }}>{error}</p>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
              <button className="btn btn-warning btn-sm" onClick={() => setUseMockData(true)}>
                <i className="bi bi-database-fill me-1"></i>Use Mock Data
              </button>
              <button className="btn btn-outline-primary btn-sm" onClick={() => window.location.reload()}>
                <i className="bi bi-arrow-clockwise me-1"></i>Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card animate-fade-in">
      {/* Header with Search and Filters */}
      <div className="card-header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 'var(--spacing-md)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
          <h3 style={{ margin: 0, fontSize: 'var(--font-size-lg)' }}>
            <i className="bi bi-people-fill me-2" style={{ color: 'var(--color-primary)' }}></i>
            Employee Directory
          </h3>
          <span style={{
            backgroundColor: 'var(--color-primary-light)',
            color: 'var(--color-primary)',
            padding: '2px 10px',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-medium)'
          }}>
            {filteredEmployees.length} employees
          </span>
          {useMockData && (
            <span className="badge bg-warning text-dark">
              <i className="bi bi-database-fill me-1"></i>Mock Data
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
          {/* Search */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--color-background)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--spacing-xs) var(--spacing-sm)',
            border: '1px solid var(--color-border)'
          }}>
            <i className="bi bi-search" style={{ color: 'var(--color-text-muted)', marginRight: '8px' }}></i>
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontSize: 'var(--font-size-sm)',
                width: '200px'
              }}
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
            style={{ width: 'auto', fontSize: 'var(--font-size-sm)' }}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="on_leave">On Leave</option>
          </select>

          {useMockData && (
            <button className="btn btn-outline-success btn-sm" onClick={() => setUseMockData(false)} title="Switch to live data">
              <i className="bi bi-cloud-arrow-down"></i>
            </button>
          )}
        </div>
      </div>

      {/* Employee Table */}
      <div style={{ overflowX: 'auto' }}>
        <table className="table table-hover" style={{ margin: 0 }}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Position</th>
              <th>Department</th>
              <th>Status</th>
              <th>Contact</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(emp => (
              <tr key={emp.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                    {emp.profile_picture ? (
                      <img
                        src={emp.profile_picture}
                        alt={emp.name}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: 'var(--radius-full)',
                          objectFit: 'cover'
                        }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--radius-full)',
                        background: 'linear-gradient(135deg, var(--color-primary) 0%, #3730A3 100%)',
                        display: emp.profile_picture ? 'none' : 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'var(--font-weight-semibold)',
                        fontSize: 'var(--font-size-sm)'
                      }}
                    >
                      {getInitials(emp.name)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 'var(--font-weight-medium)' }}>{emp.name}</div>
                      <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{emp.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{emp.position || '-'}</td>
                <td>
                  <span style={{
                    backgroundColor: 'var(--color-background)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: 'var(--font-size-sm)'
                  }}>
                    {emp.department || '-'}
                  </span>
                </td>
                <td>{getStatusBadge(emp.status)}</td>
                <td style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                  {emp.phone || '-'}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => onEdit(emp)}
                      className="btn btn-primary btn-sm"
                      style={{
                        padding: '4px 12px',
                        fontSize: 'var(--font-size-sm)'
                      }}
                    >
                      <i className="bi bi-pencil me-1"></i>Edit
                    </button>
                    <button
                      onClick={() => {
                        onShowModal({
                          type: 'confirm',
                          title: 'Reset Password',
                          message: `Reset password for ${emp.name}?\n\nA temporary password will be sent to ${emp.email}.`,
                          onConfirm: () => onResetPassword(emp.id, emp.name)
                        });
                      }}
                      className="btn btn-warning btn-sm"
                      style={{
                        padding: '4px 12px',
                        fontSize: 'var(--font-size-sm)'
                      }}
                      title="Reset employee password"
                    >
                      <i className="bi bi-key me-1"></i>Reset Password
                    </button>
                    <button
                      onClick={() => {
                        onShowModal({
                          type: 'confirm',
                          title: 'Delete Employee',
                          message: `Are you sure you want to delete ${emp.name}? This action cannot be undone.`,
                          onConfirm: () => onDelete(emp.id),
                          confirmText: 'Delete',
                          cancelText: 'Cancel'
                        });
                      }}
                      className="btn btn-outline-danger btn-sm"
                      style={{
                        padding: '4px 12px',
                        fontSize: 'var(--font-size-sm)'
                      }}
                    >
                      <i className="bi bi-trash me-1"></i>Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredEmployees.length === 0 && (
              <tr>
                <td colSpan="6" style={{
                  textAlign: 'center',
                  padding: 'var(--spacing-2xl)',
                  color: 'var(--color-text-muted)'
                }}>
                  <i className="bi bi-person-x" style={{ fontSize: '2.5rem', display: 'block', marginBottom: 'var(--spacing-sm)' }}></i>
                  <p style={{ margin: 0 }}>No employees found</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EmployeeForm({ employee, onSave, onCancel, onShowModal }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', position: '', salary: '', hire_date: '', department: '',
    status: 'active', notes: '', profile_picture: null, address: '', city: ''
  });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const initialForm = employee || {
      name: '', email: '', phone: '', position: '', salary: '', hire_date: '', department: '',
      status: 'active', notes: '', profile_picture: null, address: '', city: ''
    };
    if (initialForm.notes === null) initialForm.notes = '';
    if (initialForm.hire_date && initialForm.hire_date.includes('T')) {
      initialForm.hire_date = initialForm.hire_date.split('T')[0];
    }
    setForm(initialForm);
    if (employee && employee.profile_picture && typeof employee.profile_picture === 'string') {
      setPreviewUrl(employee.profile_picture);
    }
  }, [employee]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'profile_picture') {
      const file = files[0];
      setForm(prev => ({ ...prev, profile_picture: file }));
      if (file) {
        setPreviewUrl(URL.createObjectURL(file));
      } else {
        setPreviewUrl(null);
      }
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = ['name', 'email', 'phone', 'position', 'salary', 'hire_date', 'department', 'address', 'city'];
    requiredFields.forEach(field => {
      if (!form[field] || form[field].toString().trim() === '') {
        newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1).replace('_', ' ')} is required`;
      }
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      onShowModal({
        type: 'error',
        title: 'Validation Error',
        message: 'Please fill in all required fields correctly.',
        onConfirm: () => { }
      });
      return;
    }
    const formData = new FormData();
    for (const key in form) {
      if (form[key] !== null && form[key] !== undefined && form[key] !== '') {
        formData.append(key, form[key]);
      }
    }
    onSave(formData);
  };

  const isEditing = employee && employee.id;

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="card animate-fade-in">
      <div className="card-header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h3 style={{ margin: 0, fontSize: 'var(--font-size-lg)' }}>
          <i className={`bi ${isEditing ? 'bi-pencil' : 'bi-person-plus'} me-2`} style={{ color: 'var(--color-primary)' }}></i>
          {isEditing ? 'Edit Employee' : 'Add New Employee'}
        </h3>
        <button onClick={onCancel} className="btn" style={{
          backgroundColor: 'var(--color-background)',
          border: '1px solid var(--color-border)',
          padding: '6px 12px'
        }}>
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div className="card-body">
        {/* Profile Picture Preview */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Profile Preview"
              style={{
                width: '120px',
                height: '120px',
                borderRadius: 'var(--radius-full)',
                objectFit: 'cover',
                border: '3px solid var(--color-border)'
              }}
            />
          ) : (
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, var(--color-primary) 0%, #3730A3 100%)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2.5rem',
              fontWeight: 'var(--font-weight-bold)'
            }}>
              {getInitials(form.name)}
            </div>
          )}
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name *</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`} />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Email *</label>
            <input name="email" value={form.email} onChange={handleChange} placeholder="email@company.com" type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`} />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
        </div>

        <div className="row g-3 mt-2">
          <div className="col-md-6">
            <label className="form-label">Phone *</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number"
              className={`form-control ${errors.phone ? 'is-invalid' : ''}`} />
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Position *</label>
            <input name="position" value={form.position} onChange={handleChange} placeholder="Job Title"
              className={`form-control ${errors.position ? 'is-invalid' : ''}`} />
            {errors.position && <div className="invalid-feedback">{errors.position}</div>}
          </div>
        </div>

        <div className="row g-3 mt-2">
          <div className="col-md-4">
            <label className="form-label">Salary *</label>
            <input name="salary" value={form.salary} onChange={handleChange} placeholder="Annual Salary" type="number"
              className={`form-control ${errors.salary ? 'is-invalid' : ''}`} />
            {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label">Hire Date *</label>
            <input name="hire_date" value={form.hire_date} onChange={handleChange} type="date"
              className={`form-control ${errors.hire_date ? 'is-invalid' : ''}`} />
            {errors.hire_date && <div className="invalid-feedback">{errors.hire_date}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label">Department *</label>
            <input name="department" value={form.department} onChange={handleChange} placeholder="Department"
              className={`form-control ${errors.department ? 'is-invalid' : ''}`} />
            {errors.department && <div className="invalid-feedback">{errors.department}</div>}
          </div>
        </div>

        <div className="row g-3 mt-2">
          <div className="col-md-4">
            <label className="form-label">Status *</label>
            <select name="status" value={form.status} onChange={handleChange} className="form-select">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="on_leave">On Leave</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Address *</label>
            <input name="address" value={form.address} onChange={handleChange} placeholder="Street Address"
              className={`form-control ${errors.address ? 'is-invalid' : ''}`} />
            {errors.address && <div className="invalid-feedback">{errors.address}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label">City *</label>
            <input name="city" value={form.city} onChange={handleChange} placeholder="City"
              className={`form-control ${errors.city ? 'is-invalid' : ''}`} />
            {errors.city && <div className="invalid-feedback">{errors.city}</div>}
          </div>
        </div>

        <div className="mt-3">
          <label className="form-label">Profile Picture</label>
          <input name="profile_picture" type="file" onChange={handleChange} accept="image/*" className="form-control" />
          <div className="form-text">Upload a profile picture (JPG, PNG, GIF)</div>
        </div>

        <div className="mt-3">
          <label className="form-label">Notes</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Additional notes (optional)"
            rows={3} className="form-control" />
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-lg)' }}>
          <button type="button" onClick={handleSubmit} className="btn btn-primary">
            <i className="bi bi-check-lg me-1"></i>
            {isEditing ? 'Update Employee' : 'Save Employee'}
          </button>
          <button type="button" onClick={onCancel} className="btn" style={{
            backgroundColor: 'var(--color-background)',
            border: '1px solid var(--color-border)'
          }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HomeAdmin({ hideNavigation = false }) {
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [modal, setModal] = useState({ isOpen: false, type: 'confirm', title: '', message: '', onConfirm: () => { } });

  const handleSave = (formData) => {
    let url = editingEmployee && editingEmployee.id
      ? `${API_ENDPOINTS.employees}/${editingEmployee.id}`
      : API_ENDPOINTS.employees;

    let method = editingEmployee && editingEmployee.id ? 'PUT' : 'POST';

    if (method === 'PUT') {
      formData.append('_method', 'PUT');
      method = 'POST';
    }

    const token = localStorage.getItem('authToken');
    fetch(url, {
      method,
      body: formData,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    })
      .then(async res => {
        const text = await res.text();
        let data;
        try {
          data = JSON.parse(text);
        } catch (e) {
          throw new Error('Server returned non-JSON response');
        }
        if (!res.ok) {
          if (data.errors) {
            const errorMessages = Object.entries(data.errors)
              .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
              .join('\n');
            throw new Error('Validation errors:\n' + errorMessages);
          } else {
            throw new Error(data.message || 'Server error occurred');
          }
        }
        setEditingEmployee(null);
        setRefresh(prev => !prev);
      })
      .catch(err => {
        console.error('Save error:', err);
        setModal({
          isOpen: true,
          type: 'error',
          title: 'Error Saving Employee',
          message: err.message,
          onConfirm: () => { }
        });
      });
  };

  const handleDelete = (id) => {
    const token = localStorage.getItem('authToken');
    fetch(`${API_ENDPOINTS.employees}/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    })
      .then(async res => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Failed to delete employee');
        }
        setRefresh(prev => !prev);
      })
      .catch(err => {
        console.error('Delete error:', err);
        setModal({
          isOpen: true,
          type: 'error',
          title: 'Error Deleting Employee',
          message: err.message,
          onConfirm: () => { }
        });
      });
  };

  const handleResetPassword = (id, name) => {
    const token = localStorage.getItem('authToken');
    fetch(`${API_ENDPOINTS.employees}/${id}/reset-password`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    })
      .then(async res => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Failed to reset password');
        }

        // Show success message with temp password if email wasn't sent
        if (data.email_sent) {
          setModal({
            isOpen: true,
            type: 'success',
            title: 'Password Reset Successfully',
            message: "A temporary password has been sent to the employee's email.",
            onConfirm: () => { }
          });
        } else {
          setModal({
            isOpen: true,
            type: 'success',
            title: 'Password Reset Successfully',
            message: `Email could not be sent. Temporary password:\n${data.temp_password}\n\nPlease provide this to ${name} securely.`,
            onConfirm: () => { }
          });
        }

        setRefresh(prev => !prev);
      })
      .catch(err => {
        console.error('Reset password error:', err);
        setModal({
          isOpen: true,
          type: 'error',
          title: 'Error Resetting Password',
          message: err.message,
          onConfirm: () => { }
        });
      });
  };

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--spacing-lg)'
      }}>
        <div>
          <h2 style={{ margin: 0, marginBottom: 'var(--spacing-xs)' }}>Employee Directory</h2>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
            Manage your team members and their information
          </p>
        </div>
        {!editingEmployee && (
          <button
            onClick={() => setEditingEmployee({})}
            className="btn btn-primary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-sm)'
            }}
          >
            <i className="bi bi-person-plus"></i>
            Add Employee
          </button>
        )}
      </div>

      {/* Content */}
      {editingEmployee ? (
        <EmployeeForm
          employee={editingEmployee}
          onSave={handleSave}
          onCancel={() => setEditingEmployee(null)}
          onShowModal={(modalProps) => setModal({ ...modalProps, isOpen: true })}
        />
      ) : (
        <EmployeeList
          onEdit={setEditingEmployee}
          onDelete={handleDelete}
          onResetPassword={handleResetPassword}
          onShowModal={(modalProps) => setModal({ ...modalProps, isOpen: true })}
          refresh={refresh}
        />
      )}

      {/* Custom Modal */}
      <ConfirmModal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={modal.onConfirm}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        confirmText={modal.confirmText}
        cancelText={modal.cancelText}
      />
    </div>
  );
}
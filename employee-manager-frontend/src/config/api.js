// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const API_ENDPOINTS = {
    login: `${API_BASE_URL}/api/login`,
    forgotPassword: `${API_BASE_URL}/api/forgot-password`,
    changePassword: `${API_BASE_URL}/api/change-password`,
    employees: `${API_BASE_URL}/api/employees`,
    dayoffRequests: `${API_BASE_URL}/api/day-off-requests`,
    purchaseRequests: `${API_BASE_URL}/api/purchase-requests`,
    myRequests: `${API_BASE_URL}/api/my-requests`,
    allRequests: `${API_BASE_URL}/api/all-requests`,
    dashboard: `${API_BASE_URL}/api/dashboard`,
    adminSummary: `${API_BASE_URL}/api/admin/summary`,
    adminActivities: `${API_BASE_URL}/api/admin/recent-activities`,
};

export default API_BASE_URL;

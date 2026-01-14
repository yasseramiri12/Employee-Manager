import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

// Import BOTH navigation component sets
// Import BOTH navigation component sets
import UserSidebar from './components/layout/user/Sidebar';
import UserNavbar from './components/layout/user/Navbar';
import AdminSidebar from './components/layout/admin/Sidebar';
import AdminNavbar from './components/layout/admin/Navbar';
import AdminDashboard from './pages/admin/Dashboard';

// Import page components
import HomeAdmin from "./pages/admin/Employees";
import Login from "./pages/auth/Login";
import ChangePassword from './pages/auth/ChangePassword';
import Home from './pages/user/Dashboard';
import AddPurchaseRequest from './pages/user/PurchaseRequest';
import DayOffRequest from './pages/user/TimeOffRequest';
import MyRequests from './pages/user/MyRequests';
import RequestsManagement from './pages/admin/Requests';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Help from './pages/user/Help';

// Get user from localStorage
function getStoredUser() {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

function AppRoutes() {
  const location = useLocation();
  const [user, setUser] = useState(getStoredUser);

  // Listen for storage changes (e.g., login/logout in another tab)
  useEffect(() => {
    const handleStorageChange = () => {
      setUser(getStoredUser());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Refresh user data when location changes
  useEffect(() => {
    setUser(getStoredUser());
  }, [location.pathname]);

  const hideLayout = location.pathname === '/login' || location.pathname === '/change-password';
  const isAdminPage =
    location.pathname === '/admin' ||
    location.pathname === '/requests' ||
    location.pathname === '/adminDashboard' ||
    location.pathname === '/settings';

  const [activeSection, setActiveSection] = useState('employees');

  // Update active section based on current URL
  useEffect(() => {
    if (location.pathname === '/admin') setActiveSection('employees');
    else if (location.pathname === '/requests') setActiveSection('requests');
    else if (location.pathname === '/adminDashboard') setActiveSection('dashboard');
    else if (location.pathname === '/') setActiveSection('dashboard');
  }, [location.pathname]);

  // Determine which navigation components to use
  const Sidebar = isAdminPage ? AdminSidebar : UserSidebar;
  const Navbar = isAdminPage ? AdminNavbar : UserNavbar;

  // Get username to display
  const displayUsername = user?.name || user?.username || 'User';

  if (hideLayout) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/change-password" element={<ChangePassword />} />
      </Routes>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      {/* Fixed Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Main Content Area */}
      <main className="app-main">
        <Navbar username={displayUsername} />
        <div className="app-content">
          <Routes>
            <Route path="/requests" element={<RequestsManagement />} />
            <Route path="/adminDashboard" element={<AdminDashboard />} />
            <Route
              path="/admin"
              element={<HomeAdmin hideNavigation={true} />}
            />
            <Route path="/" element={<Home />} />
            <Route path="/purchase-request" element={<AddPurchaseRequest />} />
            <Route path="/day-off-request" element={<DayOffRequest />} />
            <Route path="/my-requests" element={<MyRequests />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

// This component maintains the consistent layout structure
function Layout() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('dashboard');
  
  // Keep activeSection in sync with URL
  useEffect(() => {
    const path = location.pathname;
    
    if (path === '/') {
      setActiveSection('dashboard');
    } else if (path === '/my-requests') {
      setActiveSection('my-requests');
    } else if (path === '/purchase-request') {
      setActiveSection('purchase-request');
    } else if (path === '/day-off-request') {
      setActiveSection('day-off-request');
    }
  }, [location]);

  return (
    <div className="app-container">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="content-wrapper">
        <Navbar />
        
        <main className="main-content">
          <Outlet /> {/* This is where page components are rendered */}
        </main>
      </div>
      
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #f8f9fa;
          color: #333;
        }
        
        .app-container {
          display: flex;
          min-height: 100vh;
        }
        
        .content-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
        }
        
        .main-content {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
        }
      `}</style>
    </div>
  );
}

export default Layout;
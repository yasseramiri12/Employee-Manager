import React from 'react';
import AdminNavbar from './AdminNavbar';
import AdminSidebar from './AdminSidebar';

const AppContainer = ({ username, activeSection, onSectionChange, children }) => {
  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh' }}>
      {/* Navbar - spans full width */}
      <AdminNavbar username={username} />
      
      {/* Main content area with sidebar and content */}
      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <AdminSidebar 
          activeSection={activeSection} 
          onSectionChange={onSectionChange} 
        />
        
        {/* Main content */}
        <div 
          className="flex-grow-1 p-4"
          style={{ 
            backgroundColor: '#f8f9fa',
            overflowY: 'auto'
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default AppContainer;

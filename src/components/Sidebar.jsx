// src/components/Sidebar.js
import React from 'react';
import '../index.css'; // Import the global CSS

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <button onClick={toggleSidebar} className="sidebar-close-button">
        &times;
      </button>
      <div className="sidebar-menu-item">
        <a href="#" className="sidebar-link">Dashboard</a>
      </div>
      <div className="sidebar-menu-item">
        <a href="#" className="sidebar-link">Analyze Audio</a>
      </div>
      <div className="sidebar-menu-item">
        <a href="#" className="sidebar-link">History</a>
      </div>
      <div className="sidebar-menu-item">
        <a href="#" className="sidebar-link">Settings</a>
      </div>
    </div>
  );
};

export default Sidebar;
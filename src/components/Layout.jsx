// src/components/Layout.js
import React, { useState } from 'react';
import '../index.css'; // Import the global CSS
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div style={layoutStyles.appContainer}>
      <Navbar toggleSidebar={toggleSidebar} />
      <div style={layoutStyles.mainContentWrapper}>
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        {/* The contentArea now ensures its child (LandingPage) takes full width and height within it */}
        <main style={layoutStyles.contentArea}>
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

const layoutStyles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    // Background styles are now in index.css
  },
  mainContentWrapper: {
    display: 'flex',
    flex: '1',
    overflow: 'hidden',
    position: 'relative', // Needed for sidebar overlay behavior
  },
  contentArea: {
    flex: '1', // Take all available horizontal space
    padding: '20px',
    overflowY: 'auto', // Allows content to scroll vertically
    display: 'flex', // For centering content vertically if needed
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%', // Ensure it takes full width
    boxSizing: 'border-box', // Include padding in width calculation
  },
};

export default Layout;
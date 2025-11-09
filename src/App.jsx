// src/App.js
import React from 'react';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';

function App() {
  return (
    <div className="App">
      <Layout>
        <LandingPage />
      </Layout>
    </div>
  );
}

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/DashboardPage';
import AnalyzeDataPage from './pages/AnalyzeDataPage';
import ModelsPage from './pages/ModelsPage';
import CustomersPage from './pages/CustomersPage';
import './App.css';

// A simple component for placeholder pages
const PlaceholderPage = ({ title }) => (
    <div className="placeholder-page">
        <div className="placeholder-content glass-card">
            <h2>{title}</h2>
            <p>This feature is in development and will be available soon.</p>
        </div>
    </div>
);

function App() {
  return (
    <Router>
      <div className="dashboard-container">
        {/* These two lines render the header and sidebar */}
        <Header />
        <Sidebar />
        
        <main className="main-content">
          <Routes>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/analyze" element={<AnalyzeDataPage />} />
            <Route path="/models" element={<ModelsPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/profile" element={<PlaceholderPage title="Profile" />} />
            <Route path="/signout" element={<PlaceholderPage title="Sign Out" />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
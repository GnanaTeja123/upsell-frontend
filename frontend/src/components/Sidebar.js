import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => (
  <aside className="sidebar">
    <nav className="sidebar-nav">
      <ul>
        <li><NavLink to="/dashboard"><i className="fas fa-chart-line"></i> Dashboard</NavLink></li>
        <li><NavLink to="/analyze"><i className="fas fa-magnifying-glass-chart"></i> Analyze Data</NavLink></li>
        <li><NavLink to="/models"><i className="fas fa-brain"></i> Models</NavLink></li>
        <li><NavLink to="/customers"><i className="fas fa-users"></i> Customers</NavLink></li>
        <li><NavLink to="/profile"><i className="fas fa-user"></i> Profile</NavLink></li>
        <li><NavLink to="/signout"><i className="fas fa-sign-out-alt"></i> Sign Out</NavLink></li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;
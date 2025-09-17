import React from 'react';

const Header = () => (
  <header className="header">
    <div className="header-left">
      <div className="team-title"><h1>TEAM C-11</h1></div>
    </div>
    <div className="header-center">
      <div className="search-bar">
        <i className="fas fa-search"></i>
        <input type="text" placeholder="Q Search here..." />
      </div>
    </div>
    <div className="header-right">
      <span className="website-url">ADMIN DASHBOARD</span>
    </div>
  </header>
);

export default Header;
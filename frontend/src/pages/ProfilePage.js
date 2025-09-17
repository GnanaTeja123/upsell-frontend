import React from 'react';

const ProfilePage = () => (
    <div className="placeholder-page">
        <div className="placeholder-content glass-card">
            <i className="fas fa-user-shield" style={{ fontSize: '2rem', marginBottom: '1rem' }}></i>
            <h2>User Profile & Settings</h2>
            <p>
                This section is designed for managing your account and application preferences.
            </p>
            <div className="feature-list">
                <p><i className="fas fa-key"></i> API Key Management</p>
                <p><i className="fas fa-bell"></i> Notification Preferences</p>
                <p><i className="fas fa-paint-brush"></i> Theme & Display Settings</p>
            </div>
            <p style={{color: '#aaa', marginTop: '1rem'}}>This feature is currently in development.</p>
        </div>
    </div>
);

export default ProfilePage;
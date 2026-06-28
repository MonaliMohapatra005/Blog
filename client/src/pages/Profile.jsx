import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();

  const [name] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [profileImage] = useState(user?.profileImage || '');

  return (
    <div className="page">
      <h1 className="page-title">Profile</h1>

      <div className="panel">
        <div className="panel-body">
          <div className="profile-row">
            {profileImage ? (
              <img className="profile-avatar" src={profileImage} alt="profile" />
            ) : (
              <div className="profile-avatar placeholder">No Image</div>
            )}

            <div>
              <div className="profile-label">Name</div>
              <div className="profile-value">{name}</div>

              <div className="profile-label">Email</div>
              <div className="profile-value">{email}</div>
            </div>
          </div>

          <p className="muted">Profile editing can be added in a later step.</p>
        </div>
      </div>
    </div>
  );
}


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/authService';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import './Profile.css';

function Profile() {
  const { user, logout, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    if (password && password !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }
    if (password && password.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }
    setSaving(true);
    try {
      const updates = { displayName: displayName.trim() || user?.displayName };
      if (password) updates.password = password;
      const updated = await updateProfile(updates);
      refreshUser?.();
      setMessage({ type: 'success', text: 'Profile updated' });
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Update failed' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <Logo size="small" />
        <nav className="profile-nav">
          <button type="button" onClick={() => navigate('/')}>← Back to course</button>
          <button type="button" onClick={logout} className="logout-btn">Logout</button>
        </nav>
      </header>

      <main className="profile-main">
        <h1>Profile & Settings</h1>
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="profile-field">
            <label>Email</label>
            <input type="email" value={user?.email || ''} disabled className="disabled" />
          </div>
          <div className="profile-field">
            <label>Display name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="profile-field">
            <label>New password (leave blank to keep)</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </div>
          <div className="profile-field">
            <label>Confirm new password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </div>
          {message && (
            <p className={`profile-message ${message.type}`}>{message.text}</p>
          )}
          <button type="submit" disabled={saving} className="profile-save">
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default Profile;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { updateProfile, getCenters } from '../services/authService';
import { getRecommendations } from '../services/recommendationsService';
import { getContactRequests, respondToContactRequest } from '../services/learnerService';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import './Profile.css';

function Profile() {
  const { user, logout, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [center, setCenter] = useState(user?.center || '');
  const [openToOpportunities, setOpenToOpportunities] = useState(user?.openToOpportunities ?? false);
  const [centers, setCenters] = useState([]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [readiness, setReadiness] = useState(null);
  const [contactRequests, setContactRequests] = useState([]);

  useEffect(() => {
    setDisplayName(user?.displayName || '');
    setCenter(user?.center || '');
    setOpenToOpportunities(user?.openToOpportunities ?? false);
  }, [user?.displayName, user?.center, user?.openToOpportunities]);

  useEffect(() => {
    getCenters().then(setCenters);
  }, []);

  useEffect(() => {
    getRecommendations().then((r) => {
      if (r?.readinessScore != null) setReadiness({ score: r.readinessScore, level: r.readinessLevel });
    }).catch(() => {});
  }, [user]);

  useEffect(() => {
    getContactRequests().then(setContactRequests).catch(() => setContactRequests([]));
  }, [user]);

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
      if (center != null) updates.center = center || null;
      if (openToOpportunities != null) updates.openToOpportunities = openToOpportunities;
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
        {contactRequests.length > 0 && (
          <div className="profile-contact-requests" style={{ marginBottom: '1.5rem', padding: '1rem', background: 'var(--surface)', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <strong>Employer contact requests</strong>
            {contactRequests.map((r) => (
              <div key={r.id} style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span>{r.org_name || 'An employer'} wants to contact you.</span>
                <button
                  type="button"
                  onClick={() => respondToContactRequest(r.id, 'accept').then(() => getContactRequests().then(setContactRequests))}
                  style={{ padding: '0.25rem 0.5rem', background: 'var(--success)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => respondToContactRequest(r.id, 'decline').then(() => getContactRequests().then(setContactRequests))}
                  style={{ padding: '0.25rem 0.5rem', background: 'transparent', border: '1px solid var(--border)', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Decline
                </button>
              </div>
            ))}
          </div>
        )}
        {readiness && (
          <div className="profile-readiness" style={{ marginBottom: '1.5rem', padding: '1rem', background: 'var(--surface)', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <strong>🎯 Project-readiness:</strong> <strong>{readiness.score}</strong>/100 {readiness.level && `(${readiness.level})`}
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Based on curriculum completion, quiz scores, and project submissions. ≥80% completion + avg quiz ≥70% = deployment eligible.
            </p>
          </div>
        )}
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
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                checked={openToOpportunities}
                onChange={(e) => setOpenToOpportunities(e.target.checked)}
              />
              I&apos;m open to employer opportunities
            </label>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Employers can request your contact details (you approve each request).
            </p>
          </div>
          {centers.length > 0 && (
            <div className="profile-field">
              <label>Training center</label>
              <select
                value={center}
                onChange={(e) => setCenter(e.target.value)}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              >
                <option value="">None</option>
                {centers.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          )}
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

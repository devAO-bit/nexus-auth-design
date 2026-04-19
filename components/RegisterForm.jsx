'use client';
import { useState } from 'react';

export default function RegisterForm({ onSwitchToLogin, onSubmit }) {
  const [showPwd, setShowPwd] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);
  const [terms, setTerms] = useState(false);

  return (
    <div>
      <div className="register-cols">
        {/* Left Column */}
        <div>
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <div className="input-wrap">
              <span className="input-icon">👤</span>
              <input className="form-input" type="text" placeholder="Jane Doe" autoComplete="name" />
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <div className="input-wrap">
              <span className="input-icon">✉</span>
              <input className="form-input" type="email" placeholder="you@nexus.io" autoComplete="email" />
            </div>
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">
              Phone <span style={{ opacity: 0.4, fontSize: '10px' }}>(optional)</span>
            </label>
            <div className="input-wrap">
              <span className="input-icon">📱</span>
              <input className="form-input" type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel" />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <div className="input-group">
            <label className="input-label">Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                className="form-input"
                type={showPwd ? 'text' : 'password'}
                placeholder="Min 8 characters"
                autoComplete="new-password"
              />
              <button className="eye-toggle" onClick={() => setShowPwd(p => !p)} type="button">
                {showPwd ? '🙈' : '👁'}
              </button>
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Confirm Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔑</span>
              <input
                className="form-input"
                type={showPwd2 ? 'text' : 'password'}
                placeholder="Repeat password"
                autoComplete="new-password"
              />
              <button className="eye-toggle" onClick={() => setShowPwd2(p => !p)} type="button">
                {showPwd2 ? '🙈' : '👁'}
              </button>
            </div>
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="terms-check">
              <input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} />
              <span>
                I agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
              </span>
            </label>
          </div>
        </div>
      </div>

      <div className="register-actions">
        <button className="primary-btn" onClick={onSubmit} type="button">
          <div className="btn-text">CREATE ACCOUNT</div>
        </button>
        <div className="auth-footer" style={{ marginTop: '14px' }}>
          Already have an account? <button onClick={onSwitchToLogin} type="button">← Sign in</button>
        </div>
      </div>
    </div>
  );
}

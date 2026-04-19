'use client';
import { useState } from 'react';

export default function LoginForm({ onSwitchToRegister, onSubmit }) {
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <div>
      <div className="input-group">
        <label className="input-label">Email Address</label>
        <div className="input-wrap">
          <span className="input-icon">✉</span>
          <input className="form-input" type="email" placeholder="you@nexus.io" autoComplete="email" />
        </div>
      </div>

      <div className="input-group">
        <label className="input-label">Password</label>
        <div className="input-wrap">
          <span className="input-icon">🔒</span>
          <input
            className="form-input"
            type={showPwd ? 'text' : 'password'}
            placeholder="••••••••"
            autoComplete="current-password"
          />
          <button className="eye-toggle" onClick={() => setShowPwd(p => !p)} type="button">
            {showPwd ? '🙈' : '👁'}
          </button>
        </div>
      </div>

      <div className="row">
        <label className="checkbox-wrap">
          <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
          Remember me
        </label>
        <button className="link-btn" type="button">Forgot password?</button>
      </div>

      <button className="primary-btn" onClick={onSubmit} type="button">
        <div className="btn-text">SIGN IN</div>
      </button>

      <div className="divider">
        <div className="divider-line" />
        <div className="divider-text">OR CONTINUE WITH</div>
        <div className="divider-line" />
      </div>

      <div className="social-row">
        {['Google', 'GitHub', 'LinkedIn'].map(p => (
          <button className="social-btn" key={p} type="button">
            <span>{p}</span>
          </button>
        ))}
      </div>

      <div className="auth-footer">
        Don't have an account?{' '}
        <button onClick={onSwitchToRegister} type="button">Create one →</button>
      </div>
    </div>
  );
}

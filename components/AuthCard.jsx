'use client';
import { useState, useRef, useCallback } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

export default function AuthCard() {
  const [tab, setTab] = useState('login');
  const [toast, setToast] = useState(null);
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `perspective(1200px) rotateY(${dx * 7}deg) rotateX(${-dy * 5}deg)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    }
  }, []);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const handleSubmit = useCallback(() => {
    setTimeout(() => {
      showToast('success', tab === 'login'
        ? 'Authentication successful! Redirecting...'
        : 'Account created! Welcome to NEXUS.');
    }, 1600);
  }, [tab, showToast]);

  const isRegister = tab === 'register';

  return (
    <>
      {/* Toast */}
      {toast && (
        <div className={`toast show ${toast.type}`}>
          <span className="toast-icon">{toast.type === 'success' ? '✦' : '⚠'}</span>
          <span>{toast.message}</span>
        </div>
      )}

      <div
        ref={cardRef}
        className={`auth-card ${isRegister ? 'register-mode' : ''}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Header */}
        <div className="card-header">
          <div className="card-title">
            {isRegister ? 'CREATE ACCOUNT' : 'WELCOME BACK'}
          </div>
          <div className="card-subtitle">
            {isRegister ? 'Join the next generation platform' : 'Access your secure workspace'}
          </div>
        </div>

        {/* Tabs */}
        <div className="auth-tabs">
          <button
            className={`tab-btn ${tab === 'login' ? 'active' : ''}`}
            onClick={() => setTab('login')}
            type="button"
          >
            SIGN IN
          </button>
          <button
            className={`tab-btn ${tab === 'register' ? 'active' : ''}`}
            onClick={() => setTab('register')}
            type="button"
          >
            REGISTER
          </button>
        </div>

        {/* Forms */}
        {tab === 'login' ? (
          <LoginForm
            onSwitchToRegister={() => setTab('register')}
            onSubmit={handleSubmit}
          />
        ) : (
          <RegisterForm
            onSwitchToLogin={() => setTab('login')}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </>
  );
}

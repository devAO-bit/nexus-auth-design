'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import AuthCard from '../../../components/AuthCard';

const Background3D = dynamic(() => import('../../../components/Background3D'), { ssr: false });

export default function LoginPage() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={isDark ? 'theme-dark' : 'theme-light'}>
      <Background3D />

      {/* Logo */}
      <div className="logo">
        <div className="logo-mark" />
        <div className="logo-text">NEXUS</div>
      </div>

      {/* Main Viewport */}
      <div className="viewport">
        <AuthCard />
      </div>
    </div>
  );
}

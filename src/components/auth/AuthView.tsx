import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { UserAccount } from '../../types/kol';
import { ASSETS, FindMyKOLLogo } from '../common/KoalaMascot';
import { TransparentKoala } from '../common/TransparentKoala';

interface AuthViewProps {
  mode: 'login' | 'register';
  onSwitchMode: (mode: 'login' | 'register') => void;
  onBackHome: () => void;
  onAuthSuccess: (user: UserAccount) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  mode,
  onSwitchMode,
  onBackHome,
  onAuthSuccess,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'register') {
      if (fullName.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    // Check stored users in localStorage for simulated persistence
    const savedProfileRaw = localStorage.getItem('findmykol_registered_profiles');
    const savedProfiles: Record<string, { fullName: string; password: string }> =
      savedProfileRaw ? JSON.parse(savedProfileRaw) : {};

    const normalizedEmail = email.trim().toLowerCase();

    if (mode === 'register') {
      savedProfiles[normalizedEmail] = { fullName: fullName.trim(), password };
      localStorage.setItem('findmykol_registered_profiles', JSON.stringify(savedProfiles));
    }

    const derivedName =
      mode === 'register'
        ? fullName.trim()
        : savedProfiles[normalizedEmail]?.fullName ||
          normalizedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    onAuthSuccess({
      fullName: derivedName,
      email: normalizedEmail,
      organization: 'PR & Digital Strategy Team',
      role: 'Social Media Strategist',
      notifications: {
        campaignAlerts: true,
        credibilityWarnings: true,
        weeklyDigest: false,
        collaborationUpdates: true,
      },
    });
  };

  const handleDemoFill = () => {
    setError('');
    onAuthSuccess({
      fullName: 'Nazwa Nur Agisna',
      email: 'strategist@findmykol.demo',
      organization: 'FindMyKOL Demo Workspace',
      role: 'PR & Influencer Lead',
      notifications: {
        campaignAlerts: true,
        credibilityWarnings: true,
        weeklyDigest: true,
        collaborationUpdates: true,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F7F0] flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#223D32] hover:text-[#315C35] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white rounded-3xl border border-[#A5B68C]/35 shadow-lg p-7 sm:p-9"
        >
          {/* Koala Mascot Header */}
          <div className="flex flex-col items-center text-center mb-7">
            <TransparentKoala
              src={ASSETS.koalaFriendly}
              alt="FindMyKOL Koala Mascot"
              className="w-28 h-28 mb-2"
              fallbackPose="wave"
              floatAmplitude={8}
            />
            <FindMyKOLLogo size="sm" />
            <h1 className="font-display text-2xl font-bold text-[#223D32] mt-4">
              {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h1>
            <p className="text-xs text-[#263329]/70 mt-1">
              {mode === 'login'
                ? 'Sign in to access your KOL analytics & shortlist workspace.'
                : 'Join FindMyKOL to analyze, compare, and monitor creators.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-[#223D32] mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm focus:outline-none focus:border-[#315C35]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#223D32] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm focus:outline-none focus:border-[#315C35]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#223D32] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm focus:outline-none focus:border-[#315C35]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F874B] hover:text-[#223D32] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-[#223D32] mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm focus:outline-none focus:border-[#315C35]"
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-[#B85D43]/10 border border-[#B85D43]/30 px-3.5 py-2.5 text-xs text-[#9C4128]">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
            >
              {mode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-[#E6EDDC] space-y-3 text-center">
            <button
              type="button"
              onClick={handleDemoFill}
              className="w-full py-2.5 rounded-xl bg-[#E6EDDC] hover:bg-[#D8E3C9] text-[#223D32] text-xs font-semibold transition-colors cursor-pointer"
            >
              Instant Demo Access (Simulated Session)
            </button>

            <p className="text-xs text-[#263329]/75">
              {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onSwitchMode(mode === 'login' ? 'register' : 'login');
                }}
                className="font-semibold text-[#315C35] hover:underline cursor-pointer"
              >
                {mode === 'login' ? 'Register' : 'Login'}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

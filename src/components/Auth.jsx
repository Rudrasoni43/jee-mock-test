import React, { useRef, useState } from 'react';
import {
  BookOpenCheck,
  KeyRound,
  LogIn,
  ShieldCheck,
  Upload,
  UserPlus,
  User,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { importUserBackup, loginUser, registerUser } from '../utils/storage';

export default function Auth({ onAuthSuccess }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const result =
      mode === 'signin'
        ? loginUser(username, password)
        : registerUser(username, password);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    onAuthSuccess(result.user);
  };

  const handleBackupUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setNotice('');

    const reader = new FileReader();
    reader.onload = () => {
      const res = importUserBackup(String(reader.result || ''));
      if (!res.ok) {
        setError(res.error);
      } else {
        setNotice(`Restored profile "${res.user.username}". Signing you in...`);
        setTimeout(() => onAuthSuccess(res.user), 500);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex flex-col justify-center items-center px-4 py-10">
      <div className="w-full max-w-4xl grid md:grid-cols-5 bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Left Info Column */}
        <div className="md:col-span-2 bg-slate-900 text-white p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold tracking-wide uppercase mb-6">
              <BookOpenCheck className="w-4 h-4" />
              NTA CBT Simulator
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight leading-snug mb-3">
              JEE Main &amp; Advanced Mock Test Studio
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Authentic Computer-Based Testing engine with strict anti-repetition tracking, full KaTeX equations, and chapter-level analytics.
            </p>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Progress, test history, and attempted IDs saved automatically under your profile.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Portable JSON Backup &amp; Restore so you never lose your solved question log.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Official NTA palette states, partial marking for JEE Advanced, and step-by-step solutions.</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-800 text-[11px] text-slate-400">
            Stored locally in browser <code className="text-slate-200">localStorage</code> (`jee_mock_users`).
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-3 p-8 sm:p-10 flex flex-col justify-center">
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setError('');
              }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition flex items-center justify-center gap-2 ${
                mode === 'signin'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition flex items-center justify-center gap-2 ${
                mode === 'signup'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Create Account
            </button>
          </div>

          <h2 className="text-xl font-bold text-slate-900 mb-1">
            {mode === 'signin' ? 'Welcome back, Aspirant' : 'Create your Aspirant Profile'}
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            {mode === 'signin'
              ? 'Enter your credentials to resume your mock tests and analytics.'
              : 'Your attempted question pool and analytics will be isolated to this account.'}
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {notice && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g., arjun_jee2026"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 4 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition flex items-center justify-center gap-2"
            >
              {mode === 'signin' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              {mode === 'signin' ? 'Sign In to Dashboard' : 'Create Profile & Continue'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">Cleared browser cache?</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleBackupUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              Restore Backup (.json)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

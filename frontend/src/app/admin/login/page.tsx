'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFillCredentials = () => {
    setEmail('admin@programmerspoint.in');
    setPassword('AdminPassword2026!');
  };

  const handleQuickLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5001/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@programmerspoint.in', password: 'AdminPassword2026!' }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Authentication failed');
      }
      localStorage.setItem('pp_admin_token', data.token);
      localStorage.setItem('pp_admin_user', JSON.stringify(data.user));
      window.location.href = '/admin';
    } catch (err: any) {
      setError(err.message || 'Quick login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5001/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Authentication failed. Please check credentials.');
      }

      // Store auth
      localStorage.setItem('pp_admin_token', data.token);
      localStorage.setItem('pp_admin_user', JSON.stringify(data.user));

      router.push('/admin/courses');
    } catch (err: any) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A192F] via-[#00468E] to-[#17233B] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100">
        {/* Top Header */}
        <div className="bg-[#00468E] p-6 text-center text-white relative">
          <div className="w-16 h-16 bg-white rounded-xl p-2 mx-auto mb-3 shadow-lg flex items-center justify-center">
            <Image
              src="/images/logo.png"
              alt="Programmers Point Logo"
              width={54}
              height={54}
              className="object-contain"
            />
          </div>
          <h1 className="text-xl font-black tracking-tight">Programmers Point</h1>
          <p className="text-xs text-blue-100 mt-1 font-medium">Enterprise Course CMS Portal</p>
        </div>

        {/* Form Body */}
        <div className="p-8">
          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-sm shrink-0">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@programmerspoint.in"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00468E] focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00468E] focus:border-transparent transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#00468E] hover:bg-[#003870] active:scale-[0.99] text-white font-bold text-sm rounded-lg shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-base">lock</span>
                  <span>Sign In to Admin Panel</span>
                </>
              )}
            </button>

            {/* Quick 1-click Sign In */}
            <div className="pt-1">
              <button
                type="button"
                onClick={handleQuickLogin}
                disabled={loading}
                className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-lg shadow-sm transition flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">bolt</span>
                <span>1-Click Instant Sign In as Super Admin</span>
              </button>
            </div>
          </form>

          {/* Seed demo quick-fill helper */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={handleFillCredentials}
              className="text-xs font-semibold text-[#00468E] hover:text-[#B12A23] hover:underline transition inline-flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">key</span>
              Auto-fill default admin credentials
            </button>
            <p className="text-[11px] text-slate-400 mt-1">
              Default: admin@programmerspoint.in / AdminPassword2026!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

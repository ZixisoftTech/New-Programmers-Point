'use client';

import React, { useEffect, useState } from 'react';

interface RedirectItem {
  _id: string;
  fromPath: string;
  toPath?: string;
  statusCode: 301 | 302 | 410;
  isActive: boolean;
  note?: string;
  hits: number;
  createdAt: string;
}

export default function AdminRedirectsPage() {
  const [redirects, setRedirects] = useState<RedirectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [fromPath, setFromPath] = useState('');
  const [toPath, setToPath] = useState('');
  const [statusCode, setStatusCode] = useState<301 | 302 | 410>(301);
  const [isActive, setIsActive] = useState(true);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchRedirects = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5001/api/v1/admin/redirects', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setRedirects(data.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load redirects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRedirects();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setFromPath('');
    setToPath('');
    setStatusCode(301);
    setIsActive(true);
    setNote('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const url = editingId
        ? `http://localhost:5001/api/v1/admin/redirects/${editingId}`
        : 'http://localhost:5001/api/v1/admin/redirects';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ fromPath, toPath: statusCode === 410 ? '' : toPath, statusCode, isActive, note }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to save redirect');

      setSuccess(editingId ? 'Redirect rule updated.' : 'Redirect rule created.');
      resetForm();
      fetchRedirects();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this redirect rule?')) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;
    const res = await fetch(`http://localhost:5001/api/v1/admin/redirects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) {
      setSuccess('Redirect deleted.');
      fetchRedirects();
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">SEO 301 &amp; 410 Redirect Manager</h1>
        <p className="text-xs text-slate-500 mt-1">
          Preserve link equity when course or city slugs change, or return HTTP 410 Gone for retired URLs.
        </p>
      </div>

      {error && <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-bold">{error}</div>}
      {success && <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold">{success}</div>}

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-sm font-extrabold text-slate-900">{editingId ? 'Edit Redirect Rule' : 'Add Redirect Rule'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Source Path *</label>
            <input
              type="text"
              required
              value={fromPath}
              onChange={(e) => setFromPath(e.target.value)}
              placeholder="/old-course-url"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">HTTP Code *</label>
            <select
              value={statusCode}
              onChange={(e) => setStatusCode(Number(e.target.value) as 301 | 302 | 410)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-bold"
            >
              <option value={301}>301 — Permanent Redirect</option>
              <option value={302}>302 — Temporary Redirect</option>
              <option value={410}>410 — Gone (Removed)</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Destination Path</label>
            <input
              type="text"
              disabled={statusCode === 410}
              required={statusCode !== 410}
              value={statusCode === 410 ? '' : toPath}
              onChange={(e) => setToPath(e.target.value)}
              placeholder={statusCode === 410 ? 'Not used for 410 Gone' : '/indore/full-stack-mern-development'}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono disabled:bg-slate-100"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Note</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Slug migration reason..."
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
            />
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            <span>Active Rule</span>
          </label>
          <div className="flex gap-2">
            {editingId && (
              <button type="button" onClick={resetForm} className="px-4 py-2 bg-slate-100 rounded-lg text-xs font-bold text-slate-700">
                Cancel
              </button>
            )}
            <button type="submit" disabled={saving} className="px-5 py-2 bg-[#00468E] text-white text-xs font-bold rounded-lg">
              {saving ? 'Saving...' : editingId ? 'Update Rule' : 'Save Redirect Rule'}
            </button>
          </div>
        </div>
      </form>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-500">Loading redirect rules...</div>
        ) : redirects.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">No redirects configured yet.</div>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                <th className="py-3 px-4">From</th>
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">To</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Hits</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {redirects.map((r) => (
                <tr key={r._id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">{r.fromPath}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${r.statusCode === 410 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-800'}`}>
                      HTTP {r.statusCode}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-600">{r.toPath || '— (410 Gone)'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${r.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                      {r.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-500">{r.hits}</td>
                  <td className="py-3 px-4 text-right space-x-1">
                    <button
                      onClick={() => {
                        setEditingId(r._id);
                        setFromPath(r.fromPath);
                        setToPath(r.toPath || '');
                        setStatusCode(r.statusCode);
                        setIsActive(r.isActive);
                        setNote(r.note || '');
                      }}
                      className="p-1.5 bg-slate-100 rounded text-slate-700 hover:bg-slate-200"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(r._id)}
                      className="p-1.5 bg-red-50 rounded text-red-600 hover:bg-red-100"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { apiUrl } from '@/lib/config';

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLeads = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch(apiUrl('/enquiries'), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setLeads(data.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Student Leads & Enquiries</h1>
        <p className="text-xs text-slate-500 mt-1">Direct inquiries submitted across website lead forms.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th className="px-5 py-3">Student Name</th>
              <th className="px-4 py-3">Contact Details</th>
              <th className="px-4 py-3">Course Interested</th>
              <th className="px-4 py-3">Mode & Campus</th>
              <th className="px-4 py-3">Submitted At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-slate-400">Loading leads...</td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-slate-400">No leads recorded yet.</td>
              </tr>
            ) : (
              leads.map((l) => (
                <tr key={l._id} className="hover:bg-slate-50 transition">
                  <td className="px-5 py-3.5 font-bold text-slate-900">{l.name}</td>
                  <td className="px-4 py-3.5">
                    <div>{l.phone}</div>
                    <div className="text-[11px] text-slate-400">{l.email}</div>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-blue-700">{l.courseName}</td>
                  <td className="px-4 py-3.5 capitalize">{l.trainingMode} ({l.centerLocation})</td>
                  <td className="px-4 py-3.5 text-slate-500">{new Date(l.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

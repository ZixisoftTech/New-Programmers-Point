'use client';

import React, { useEffect, useState } from 'react';

interface BatchItem {
  _id: string;
  name?: string;
  title?: string;
  timing: string;
  timeSlot?: string;
  days: string;
  scheduleType?: string;
  startDate: string;
  campus?: string;
  location?: string;
  mode: 'classroom' | 'online' | 'hybrid';
  seatsStatus: string;
  status: 'active' | 'inactive';
  totalSeats?: number;
  availableSeats?: number;
}

export default function AdminBatchesPage() {
  const [batches, setBatches] = useState<BatchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<BatchItem | null>(null);
  const [saving, setSaving] = useState(false);

  const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getNextMondayISO = () => {
    const d = new Date();
    d.setDate(d.getDate() + ((1 + 7 - d.getDay()) % 7 || 7));
    return d.toISOString().split('T')[0];
  };

  const formatISOForInput = (val?: string) => {
    if (!val) return getNextMondayISO();
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
    const parsed = Date.parse(val);
    if (!isNaN(parsed)) {
      return new Date(parsed).toISOString().split('T')[0];
    }
    return getNextMondayISO();
  };

  const parseDaysFromString = (daysStr?: string): string[] => {
    if (!daysStr) return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const lower = daysStr.toLowerCase();
    if (lower.includes('mon–fri') || lower.includes('mon-fri')) {
      return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    }
    if (lower.includes('sat–sun') || lower.includes('sat-sun') || lower.includes('weekend')) {
      return ['Sat', 'Sun'];
    }
    if (lower.includes('daily') || lower.includes('all days')) {
      return ALL_DAYS;
    }
    const matched = ALL_DAYS.filter((d) => lower.includes(d.toLowerCase()));
    return matched.length > 0 ? matched : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  };

  const formatDisplayDate = (dStr: string) => {
    if (!dStr) return 'TBA';
    if (/^\d{4}-\d{2}-\d{2}$/.test(dStr)) {
      try {
        const [y, m, d] = dStr.split('-').map(Number);
        const date = new Date(y, m - 1, d);
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      } catch {
        return dStr;
      }
    }
    return dStr;
  };

  const [selectedDays, setSelectedDays] = useState<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    timing: '08:30 AM – 10:30 AM',
    days: 'Mon–Fri (Regular Track)',
    startDate: getNextMondayISO(),
    campus: 'Indore Bhawarkua HQ',
    mode: 'hybrid' as 'classroom' | 'online' | 'hybrid',
    seatsStatus: 'Filling Fast',
    status: 'active' as 'active' | 'inactive',
  });

  const toggleDay = (day: string) => {
    let updated: string[];
    if (selectedDays.includes(day)) {
      updated = selectedDays.filter((d) => d !== day);
    } else {
      updated = ALL_DAYS.filter((d) => selectedDays.includes(d) || d === day);
    }
    setSelectedDays(updated);
    if (updated.length === 5 && ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].every((d) => updated.includes(d))) {
      setFormData((prev) => ({ ...prev, days: 'Mon–Fri (Regular Track)' }));
    } else if (updated.length === 2 && ['Sat', 'Sun'].every((d) => updated.includes(d))) {
      setFormData((prev) => ({ ...prev, days: 'Sat–Sun (Weekend Track)' }));
    } else if (updated.length === 7) {
      setFormData((prev) => ({ ...prev, days: 'Daily (Mon–Sun)' }));
    } else if (updated.length === 0) {
      setFormData((prev) => ({ ...prev, days: 'Custom Schedule' }));
    } else {
      setFormData((prev) => ({ ...prev, days: updated.join(', ') }));
    }
  };

  const selectDaysPreset = (daysList: string[], label: string) => {
    setSelectedDays(daysList);
    setFormData((prev) => ({ ...prev, days: label }));
  };

  const loadBatches = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      setError(null);
      const res = await fetch('http://localhost:5001/api/v1/admin/batches', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setBatches(data.data || []);
      } else {
        setError(data.message || 'Failed to load batches');
      }
    } catch (e: any) {
      setError(e.message || 'Network error loading batches');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBatches();
  }, []);

  const openCreateModal = () => {
    setEditingBatch(null);
    setSelectedDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
    setFormData({
      name: '',
      timing: '08:30 AM – 10:30 AM',
      days: 'Mon–Fri (Regular Track)',
      startDate: getNextMondayISO(),
      campus: 'Indore Bhawarkua HQ',
      mode: 'hybrid',
      seatsStatus: 'Filling Fast',
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (batch: BatchItem) => {
    setEditingBatch(batch);
    const rawDays = batch.days || batch.scheduleType || 'Mon–Fri';
    setSelectedDays(parseDaysFromString(rawDays));
    setFormData({
      name: batch.name || batch.title || '',
      timing: batch.timing || batch.timeSlot || '08:30 AM – 10:30 AM',
      days: rawDays,
      startDate: formatISOForInput(batch.startDate),
      campus: batch.campus || batch.location || 'Indore Bhawarkua HQ',
      mode: batch.mode || 'hybrid',
      seatsStatus: batch.seatsStatus || 'Filling Fast',
      status: batch.status || 'active',
    });
    setIsModalOpen(true);
  };

  const handleSaveBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    if (!formData.name.trim()) {
      alert('Batch Name is required');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: formData.name.trim(),
      title: formData.name.trim(),
      timing: formData.timing.trim(),
      timeSlot: formData.timing.trim(),
      days: formData.days.trim(),
      scheduleType: formData.days.trim(),
      startDate: formData.startDate.trim(),
      campus: formData.campus.trim(),
      location: formData.campus.trim(),
      mode: formData.mode,
      seatsStatus: formData.seatsStatus,
      status: formData.status,
    };

    try {
      const url = editingBatch
        ? `http://localhost:5001/api/v1/admin/batches/${editingBatch._id}`
        : 'http://localhost:5001/api/v1/admin/batches';
      const method = editingBatch ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to save batch');
      }

      setSuccess(editingBatch ? 'Batch updated successfully!' : 'Batch created successfully!');
      setIsModalOpen(false);
      await loadBatches();
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message || 'Error saving batch');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBatch = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete batch "${name}"?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/batches/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(`Batch "${name}" deleted successfully.`);
        await loadBatches();
        setTimeout(() => setSuccess(null), 3000);
      } else {
        alert(data.message || 'Failed to delete batch');
      }
    } catch (e: any) {
      alert(e.message || 'Error deleting batch');
    }
  };

  const handleToggleStatus = async (batch: BatchItem) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    const newStatus = batch.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/batches/${batch._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBatches((prev) =>
          prev.map((b) => (b._id === batch._id ? { ...b, status: newStatus } : b))
        );
      }
    } catch (e) {
      alert('Error updating status');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Batches & Schedules</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage global upcoming classroom, live online, and weekend training schedules.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-xs"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add New Batch
        </button>
      </div>

      {/* Notifications */}
      {success && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>{success}</span>
          </div>
          <button onClick={() => setSuccess(null)} className="text-emerald-700 hover:text-emerald-950">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-red-700 hover:text-red-950">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {/* Batches Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <span className="w-8 h-8 border-3 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-3" />
            <p className="text-xs font-semibold text-slate-500">Loading scheduled batches...</p>
          </div>
        ) : batches.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-slate-300">calendar_month</span>
            <h3 className="text-sm font-bold text-slate-700">No batches created yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Create your first scheduled batch with timing, days, and start date.
            </p>
            <button
              onClick={openCreateModal}
              className="px-4 py-2 bg-[#00468E] text-white text-xs font-bold rounded-lg shadow-xs"
            >
              Add New Batch
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200/80">
                <tr>
                  <th className="px-5 py-3.5">Batch Name</th>
                  <th className="px-4 py-3.5">Timing</th>
                  <th className="px-4 py-3.5">Week Days</th>
                  <th className="px-4 py-3.5">Start Date</th>
                  <th className="px-4 py-3.5">Campus / Mode</th>
                  <th className="px-4 py-3.5">Seats Status</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {batches.map((batch) => {
                  const bName = batch.name || batch.title || 'Untitled Batch';
                  const bTiming = batch.timing || batch.timeSlot || '08:30 AM – 10:30 AM';
                  const bDays = batch.days || batch.scheduleType || 'Mon–Fri';
                  const bDate = batch.startDate || 'Upcoming Monday';
                  const bCampus = batch.campus || batch.location || 'Indore Campus';

                  return (
                    <tr key={batch._id} className="hover:bg-slate-50/80 transition">
                      <td className="px-5 py-4">
                        <span className="font-extrabold text-slate-900 block text-xs">{bName}</span>
                        <span className="text-[10px] text-slate-400 capitalize">{batch.mode || 'hybrid'} mode</span>
                      </td>

                      <td className="px-4 py-4">
                        <span className="font-bold text-[#00468E] block">{bTiming}</span>
                      </td>

                      <td className="px-4 py-4">
                        <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-700 font-semibold text-[11px]">
                          {bDays}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span className="font-bold text-slate-900 block">{formatDisplayDate(bDate)}</span>
                        {/^\d{4}-\d{2}-\d{2}$/.test(bDate) && (
                          <span className="text-[10px] text-slate-400 font-mono block">{bDate}</span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <span className="text-slate-600 block">{bCampus}</span>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            batch.seatsStatus?.toLowerCase().includes('available')
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-rose-50 text-brand-red border border-rose-200'
                          }`}
                        >
                          {batch.seatsStatus || 'Filling Fast'}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleToggleStatus(batch)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold transition cursor-pointer ${
                            batch.status === 'active'
                              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          {batch.status === 'active' ? 'Active' : 'Inactive'}
                        </button>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEditModal(batch)}
                            className="p-1.5 text-slate-500 hover:text-[#00468E] hover:bg-blue-50 rounded-lg transition"
                            title="Edit Batch"
                          >
                            <span className="material-symbols-outlined text-base">edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteBatch(batch._id, bName)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Delete Batch"
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ================= MODAL: ADD / EDIT BATCH ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 my-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {editingBatch ? 'Edit Batch Schedule' : 'Add New Batch Schedule'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure batch name, timing, week days, and start date.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveBatch} className="space-y-4">
              {/* Batch Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Batch Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Full Stack MERN Master Batch"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
              </div>

              {/* Timing Slot & Week Days */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Timing Slot *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.timing}
                    onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                    placeholder="e.g. 08:30 AM – 10:30 AM"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                  <div className="flex gap-1 mt-1">
                    {['08:30 AM – 10:30 AM', '06:00 PM – 08:00 PM'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setFormData({ ...formData, timing: preset })}
                        className="text-[9px] px-1.5 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded"
                      >
                        {preset.split('–')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Week Days / Schedule *
                  </label>

                  {/* Day Picker: Any Day Selection */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    {ALL_DAYS.map((day) => {
                      const isSelected = selectedDays.includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => toggleDay(day)}
                          className={`px-2 py-1 rounded text-[11px] font-bold transition flex items-center gap-0.5 ${
                            isSelected
                              ? 'bg-[#00468E] text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                          title={`Toggle ${day}`}
                        >
                          {isSelected && <span className="material-symbols-outlined text-[10px]">check</span>}
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick Presets */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    <button
                      type="button"
                      onClick={() => selectDaysPreset(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 'Mon–Fri (Regular Track)')}
                      className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded font-semibold"
                    >
                      Mon–Fri
                    </button>
                    <button
                      type="button"
                      onClick={() => selectDaysPreset(['Sat', 'Sun'], 'Sat–Sun (Weekend Track)')}
                      className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded font-semibold"
                    >
                      Sat–Sun (Weekend)
                    </button>
                    <button
                      type="button"
                      onClick={() => selectDaysPreset(['Mon', 'Wed', 'Fri'], 'Mon, Wed, Fri (Alternate Track)')}
                      className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded font-semibold"
                    >
                      Mon, Wed, Fri
                    </button>
                    <button
                      type="button"
                      onClick={() => selectDaysPreset(['Tue', 'Thu', 'Sat'], 'Tue, Thu, Sat (Alternate Track)')}
                      className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded font-semibold"
                    >
                      Tue, Thu, Sat
                    </button>
                    <button
                      type="button"
                      onClick={() => selectDaysPreset(ALL_DAYS, 'Daily (Mon–Sun)')}
                      className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded font-semibold"
                    >
                      All 7 Days
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    value={formData.days}
                    onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                    placeholder="Selected days or custom schedule text"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>
              </div>

              {/* Start Date & Campus */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Start Date * (Date Picker)
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, startDate: getNextMondayISO() })}
                      className="text-[10px] px-2 py-0.5 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded font-semibold transition"
                    >
                      Next Monday
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, startDate: new Date().toISOString().split('T')[0] })}
                      className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded font-semibold transition"
                    >
                      Today
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Campus / Location
                  </label>
                  <input
                    type="text"
                    value={formData.campus}
                    onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                    placeholder="e.g. Indore Bhawarkua HQ"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>
              </div>

              {/* Mode & Seats Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mode
                  </label>
                  <select
                    value={formData.mode}
                    onChange={(e: any) => setFormData({ ...formData, mode: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="hybrid">Hybrid (Offline + Live)</option>
                    <option value="classroom">Classroom (Indore)</option>
                    <option value="online">Live Online</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Seats Status
                  </label>
                  <select
                    value={formData.seatsStatus}
                    onChange={(e) => setFormData({ ...formData, seatsStatus: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="Filling Fast">Filling Fast</option>
                    <option value="Available">Available</option>
                    <option value="Few Seats Left">Few Seats Left</option>
                    <option value="Waitlist Only">Waitlist Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e: any) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="active">Active (Visible)</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition shadow-xs disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingBatch ? 'Update Batch' : 'Save Batch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

interface TrainerItem {
  _id: string;
  name: string;
  role: string;
  stack?: string;
  experience: string;
  bio?: string;
  quote?: string;
  image: string;
  badge?: string;
  isLeadTrainer?: boolean;
  status: 'active' | 'inactive';
}

export default function AdminTrainersPage() {
  const [trainers, setTrainers] = useState<TrainerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState<TrainerItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [previewError, setPreviewError] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    stack: 'Full Stack MERN & Cloud Architecture',
    experience: '10+ Years Enterprise Experience',
    bio: '',
    image: '/images/trainer-lead.png',
    isLeadTrainer: false,
    status: 'active' as 'active' | 'inactive',
  });

  const loadTrainers = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      setError(null);
      const res = await fetch('http://localhost:5001/api/v1/admin/trainers', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setTrainers(data.data || []);
      } else {
        setError(data.message || 'Failed to load trainers');
      }
    } catch (e: any) {
      setError(e.message || 'Network error loading trainers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrainers();
  }, []);

  const openCreateModal = () => {
    setEditingTrainer(null);
    setPreviewError(false);
    setFormData({
      name: '',
      role: 'Principal Full Stack Architect',
      stack: 'MERN Stack, Next.js, Cloud DevOps',
      experience: '12+ Years Enterprise Experience',
      bio: 'My mission is to transform learners into confident software engineers who can write production code on day one.',
      image: '/images/trainer-lead.png',
      isLeadTrainer: false,
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (t: TrainerItem) => {
    setEditingTrainer(t);
    setPreviewError(false);
    setFormData({
      name: t.name || '',
      role: t.role || '',
      stack: t.stack || t.role || '',
      experience: t.experience || '',
      bio: t.bio || t.quote || '',
      image: t.image || '/images/trainer-lead.png',
      isLeadTrainer: Boolean(t.isLeadTrainer),
      status: t.status || 'active',
    });
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setUploadingImage(true);
      setPreviewError(false);
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch('http://localhost:5001/api/v1/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ data: base64Data, filename: file.name }),
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev) => ({ ...prev, image: data.url }));
      } else {
        setFormData((prev) => ({ ...prev, image: base64Data }));
      }
    } catch (err) {
      alert('Error uploading image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveTrainer = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    if (!formData.name.trim()) {
      alert('Trainer Name is required');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: formData.name.trim(),
      role: formData.role.trim() || formData.stack.trim(),
      stack: formData.stack.trim(),
      experience: formData.experience.trim(),
      bio: formData.bio.trim(),
      quote: formData.bio.trim(),
      image: formData.image.trim() || '/images/trainer-lead.png',
      pic: formData.image.trim() || '/images/trainer-lead.png',
      isLeadTrainer: formData.isLeadTrainer,
      status: formData.status,
    };

    try {
      const url = editingTrainer
        ? `http://localhost:5001/api/v1/admin/trainers/${editingTrainer._id}`
        : 'http://localhost:5001/api/v1/admin/trainers';
      const method = editingTrainer ? 'PUT' : 'POST';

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
        throw new Error(data.message || 'Failed to save trainer');
      }

      setSuccess(editingTrainer ? 'Trainer updated successfully!' : 'Trainer created successfully!');
      setIsModalOpen(false);
      await loadTrainers();
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message || 'Error saving trainer');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTrainer = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete trainer "${name}"?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/trainers/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(`Trainer "${name}" deleted successfully.`);
        await loadTrainers();
        setTimeout(() => setSuccess(null), 3000);
      } else {
        alert(data.message || 'Failed to delete trainer');
      }
    } catch (e: any) {
      alert(e.message || 'Error deleting trainer');
    }
  };

  const handleToggleStatus = async (trainer: TrainerItem) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    const newStatus = trainer.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/trainers/${trainer._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setTrainers((prev) =>
          prev.map((t) => (t._id === trainer._id ? { ...t, status: newStatus } : t))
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
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Trainers & Faculty</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage corporate technical mentors, experience badges, tech stacks, and bios.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-xs"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add New Trainer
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

      {/* Trainers Cards Grid */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <span className="w-8 h-8 border-3 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-3" />
          <p className="text-xs font-semibold text-slate-500">Loading trainers...</p>
        </div>
      ) : trainers.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <span className="material-symbols-outlined text-4xl text-slate-300">person</span>
          <h3 className="text-sm font-bold text-slate-700">No trainers found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Get started by adding your first senior faculty profile.
          </p>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 bg-[#00468E] text-white text-xs font-bold rounded-lg shadow-xs"
          >
            Add New Trainer
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trainers.map((t) => (
            <div
              key={t._id}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-200 transition"
            >
              <div className="flex gap-4 sm:gap-5 items-start">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  {t.image && !failedImages[t._id] && (t.image.startsWith('http') || t.image.startsWith('/') || t.image.startsWith('data:')) ? (
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover"
                      unoptimized
                      onError={() => setFailedImages((prev) => ({ ...prev, [t._id]: true }))}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-black text-xl text-[#00468E] bg-blue-50">
                      {t.name ? t.name[0] : 'T'}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="truncate">
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-slate-900 text-base truncate">{t.name}</h3>
                        {t.isLeadTrainer && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-[#00468E] shrink-0">
                            Lead Mentor
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-[#00468E] truncate mt-0.5">
                        {t.stack || t.role}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => openEditModal(t)}
                        className="p-1.5 text-slate-400 hover:text-[#00468E] hover:bg-slate-100 rounded-lg transition"
                        title="Edit Trainer"
                      >
                        <span className="material-symbols-outlined text-base">edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteTrainer(t._id, t.name)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete Trainer"
                      >
                        <span className="material-symbols-outlined text-base">delete</span>
                      </button>
                    </div>
                  </div>

                  <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-700 text-[11px] font-semibold rounded">
                    {t.experience}
                  </span>

                  {(t.bio || t.quote) && (
                    <p className="text-xs text-slate-600 line-clamp-2 italic pt-1">
                      &quot;{t.bio || t.quote}&quot;
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Status:</span>
                <button
                  onClick={() => handleToggleStatus(t)}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold transition cursor-pointer ${
                    t.status === 'active'
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {t.status === 'active' ? 'Active Profile' : 'Inactive Profile'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT TRAINER ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 my-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {editingTrainer ? `Edit Trainer: ${editingTrainer.name}` : 'Add New Trainer Profile'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure trainer name, photo, tech stack, experience, and mentor quote.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveTrainer} className="space-y-4">
              {/* Photo Upload & Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Trainer Profile Photo (Pic)
                </label>
                <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white border border-slate-200 shrink-0">
                    {formData.image && !previewError && (formData.image.startsWith('http') || formData.image.startsWith('/') || formData.image.startsWith('data:')) ? (
                      <Image
                        src={formData.image}
                        alt="Preview"
                        fill
                        className="object-cover"
                        unoptimized
                        onError={() => setPreviewError(true)}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <span className="material-symbols-outlined">person</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploadingImage}
                        className="px-3 py-1.5 bg-[#00468E] hover:bg-blue-800 text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-xs"
                      >
                        <span className="material-symbols-outlined text-sm">cloud_upload</span>
                        <span>{uploadingImage ? 'Uploading...' : 'Upload Photo'}</span>
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </div>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => {
                        setPreviewError(false);
                        setFormData({ ...formData, image: e.target.value });
                      }}
                      placeholder="Or enter image URL (/images/... or https://...)"
                      className="w-full px-2.5 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Trainer Name & Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Trainer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Er. Chetan Sharma"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Experience (Exp) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g. 12+ Years Enterprise Engineering"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>
              </div>

              {/* Stack & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Tech Stack (Stack) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.stack}
                    onChange={(e) => setFormData({ ...formData, stack: e.target.value, role: formData.role || e.target.value })}
                    placeholder="e.g. MERN Stack, React 19, Cloud DevOps"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Designation / Role
                  </label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. Principal Full Stack Architect"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>
              </div>

              {/* Bio / Mentor Quote */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mentor Bio / Vision Quote *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Share the mentor's teaching philosophy, corporate background, and guidance vision..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
              </div>

              {/* Lead Trainer Checkbox & Status */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.isLeadTrainer}
                    onChange={(e) => setFormData({ ...formData, isLeadTrainer: e.target.checked })}
                    className="rounded text-[#00468E] focus:ring-0"
                  />
                  <span>Mark as Lead / Chief Technical Mentor</span>
                </label>

                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-slate-600">Status:</label>
                  <select
                    value={formData.status}
                    onChange={(e: any) => setFormData({ ...formData, status: e.target.value })}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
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
                  {saving ? 'Saving...' : editingTrainer ? 'Update Trainer' : 'Save Trainer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

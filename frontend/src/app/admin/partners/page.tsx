'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

interface PartnerItem {
  _id: string;
  name?: string;
  companyName: string;
  logoUrl?: string;
  logoText?: string;
  tier: 'top_tier' | 'regular';
  courseId?: any;
  courseName?: string;
  status: 'active' | 'inactive';
}

export default function AdminPartnersPage() {
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [coursesList, setCoursesList] = useState<{ _id: string; name: string; title?: string; slug: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<PartnerItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [previewError, setPreviewError] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    logoUrl: '',
    tier: 'regular' as 'top_tier' | 'regular',
    courseId: '',
    courseName: '',
    status: 'active' as 'active' | 'inactive',
  });

  const loadPartners = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      setError(null);
      const res = await fetch('http://localhost:5001/api/v1/admin/partners', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setPartners(data.data || []);
      } else {
        setError(data.message || 'Failed to load partners');
      }
    } catch (e: any) {
      setError(e.message || 'Network error loading partners');
    } finally {
      setLoading(false);
    }
  };

  const loadCourses = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5001/api/v1/admin/courses', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setCoursesList(data.data);
      }
    } catch (e) {
      console.error('Failed to load courses for partners tagging', e);
    }
  };

  useEffect(() => {
    loadPartners();
    loadCourses();
  }, []);

  const openCreateModal = () => {
    setEditingPartner(null);
    setPreviewError(false);
    setFormData({
      name: '',
      logoUrl: '',
      tier: 'regular',
      courseId: '',
      courseName: '',
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (p: PartnerItem) => {
    setEditingPartner(p);
    setPreviewError(false);
    const cId = typeof p.courseId === 'object' && p.courseId ? p.courseId._id : (p.courseId || '');
    const cName = p.courseName || (typeof p.courseId === 'object' && p.courseId ? (p.courseId.name || p.courseId.title) : '');

    setFormData({
      name: p.name || p.companyName || '',
      logoUrl: p.logoUrl || '',
      tier: p.tier || 'regular',
      courseId: cId,
      courseName: cName,
      status: p.status || 'active',
    });
    setIsModalOpen(true);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setUploadingLogo(true);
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
        setFormData((prev) => ({ ...prev, logoUrl: data.url }));
      } else {
        setFormData((prev) => ({ ...prev, logoUrl: base64Data }));
      }
    } catch (err) {
      alert('Error uploading partner logo');
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    if (!formData.name.trim()) {
      alert('Partner Name is required');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: formData.name.trim(),
      companyName: formData.name.trim(),
      logoUrl: formData.logoUrl.trim() || undefined,
      logo: formData.logoUrl.trim() || undefined,
      tier: formData.tier,
      courseId: formData.courseId ? formData.courseId : undefined,
      courseName: formData.courseName || undefined,
      status: formData.status,
    };

    try {
      const url = editingPartner
        ? `http://localhost:5001/api/v1/admin/partners/${editingPartner._id}`
        : 'http://localhost:5001/api/v1/admin/partners';
      const method = editingPartner ? 'PUT' : 'POST';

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
        throw new Error(data.message || 'Failed to save partner');
      }

      setSuccess(editingPartner ? 'Partner updated successfully!' : 'Partner created successfully!');
      setIsModalOpen(false);
      await loadPartners();
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message || 'Error saving partner');
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePartner = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete partner "${name}"?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/partners/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(`Partner "${name}" deleted.`);
        await loadPartners();
        setTimeout(() => setSuccess(null), 3000);
      } else {
        alert(data.message || 'Failed to delete partner');
      }
    } catch (e: any) {
      alert(e.message || 'Error deleting partner');
    }
  };

  const handleToggleStatus = async (p: PartnerItem) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    const newStatus = p.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/partners/${p._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setPartners((prev) =>
          prev.map((item) => (item._id === p._id ? { ...item, status: newStatus } : item))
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
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Hiring Partners</h1>
          <p className="text-xs text-slate-500 mt-1">
            Corporate network and tech giants hiring Programmers Point graduates.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-xs"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add New Partner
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

      {/* Partners Grid */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <span className="w-8 h-8 border-3 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-3" />
          <p className="text-xs font-semibold text-slate-500">Loading partners...</p>
        </div>
      ) : partners.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <span className="material-symbols-outlined text-4xl text-slate-300">business</span>
          <h3 className="text-sm font-bold text-slate-700">No hiring partners yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Add recruiting partners and corporate companies to showcase placement reach.
          </p>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 bg-[#00468E] text-white text-xs font-bold rounded-lg shadow-xs"
          >
            Add New Partner
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {partners.map((p) => {
            const pName = p.name || p.companyName || 'Corporate Partner';
            const hasLogo = p.logoUrl && (p.logoUrl.startsWith('http') || p.logoUrl.startsWith('/') || p.logoUrl.startsWith('data:'));

            return (
              <div
                key={p._id}
                className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3 hover:border-blue-200 transition text-center relative group"
              >
                {/* Action buttons */}
                <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => openEditModal(p)}
                    className="p-1 text-slate-400 hover:text-[#00468E] hover:bg-slate-100 rounded"
                    title="Edit Partner"
                  >
                    <span className="material-symbols-outlined text-sm">edit</span>
                  </button>
                  <button
                    onClick={() => handleDeletePartner(p._id, pName)}
                    className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                    title="Delete Partner"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>

                <div className="pt-2 flex flex-col items-center space-y-2">
                  <div className="relative w-16 h-12 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100 p-2 overflow-hidden">
                    {hasLogo && !failedImages[p._id] ? (
                      <Image
                        src={p.logoUrl!}
                        alt={pName}
                        fill
                        className="object-contain p-1"
                        unoptimized
                        onError={() => setFailedImages((prev) => ({ ...prev, [p._id]: true }))}
                      />
                    ) : (
                      <span className="font-black text-xs text-[#00468E] tracking-wider truncate">
                        {p.logoText || pName.slice(0, 4).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <div className="w-full">
                    <h4 className="font-extrabold text-slate-900 text-xs truncate" title={pName}>
                      {pName}
                    </h4>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.tier === 'top_tier'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {p.tier === 'top_tier' ? 'Top Tier' : 'Partner'}
                    </span>

                    {p.courseName && (
                      <div className="mt-1">
                        <span
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 truncate max-w-full"
                          title={`Tagged Course: ${p.courseName}`}
                        >
                          <span className="material-symbols-outlined text-[10px]">school</span>
                          <span className="truncate">{p.courseName}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-center">
                  <button
                    onClick={() => handleToggleStatus(p)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition cursor-pointer ${
                      p.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {p.status === 'active' ? 'Active' : 'Inactive'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT PARTNER ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 my-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {editingPartner ? 'Edit Hiring Partner' : 'Add New Hiring Partner'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure corporate partner name and company logo.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleSavePartner} className="space-y-4">
              {/* Partner Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Partner / Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Tata Consultancy Services (TCS)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
              </div>

              {/* Logo Upload & Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Partner Logo
                </label>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    {formData.logoUrl && !previewError && (formData.logoUrl.startsWith('http') || formData.logoUrl.startsWith('/') || formData.logoUrl.startsWith('data:')) ? (
                      <Image
                        src={formData.logoUrl}
                        alt="Logo Preview"
                        fill
                        className="object-contain p-1"
                        unoptimized
                        onError={() => setPreviewError(true)}
                      />
                    ) : (
                      <span className="material-symbols-outlined text-slate-300 text-xl">business</span>
                    )}
                  </div>

                  <div className="flex-1 space-y-1">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingLogo}
                      className="px-3 py-1 bg-[#00468E] hover:bg-blue-800 text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">cloud_upload</span>
                      <span>{uploadingLogo ? 'Uploading...' : 'Upload Logo'}</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleLogoUpload}
                    />
                    <input
                      type="text"
                      value={formData.logoUrl}
                      onChange={(e) => {
                        setPreviewError(false);
                        setFormData({ ...formData, logoUrl: e.target.value });
                      }}
                      placeholder="Or enter logo URL (/images/...)"
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-slate-700"
                    />
                  </div>
                </div>
              </div>

              {/* Tier & Status */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Partner Tier
                  </label>
                  <select
                    value={formData.tier}
                    onChange={(e: any) => setFormData({ ...formData, tier: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="top_tier">Top Tier MNC</option>
                    <option value="regular">Regular Hiring Partner</option>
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

              {/* Tag Associated Course */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Tag Associated Course (Optional)
                </label>
                <select
                  value={formData.courseId}
                  onChange={(e) => {
                    const selId = e.target.value;
                    const found = coursesList.find((c) => c._id === selId);
                    setFormData({
                      ...formData,
                      courseId: selId,
                      courseName: found ? (found.title || found.name) : '',
                    });
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                >
                  <option value="">-- General / All Courses (Global Recruiter) --</option>
                  {coursesList.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.title || c.name}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 mt-1">
                  Tagging a course associates this recruiter with that course program.
                </p>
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
                  {saving ? 'Saving...' : editingPartner ? 'Update Partner' : 'Save Partner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

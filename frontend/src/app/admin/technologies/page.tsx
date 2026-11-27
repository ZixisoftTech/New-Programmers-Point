'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

interface TechItem {
  _id: string;
  name: string;
  category: string;
  icon?: string;
  image?: string;
  status: 'active' | 'inactive';
  displayOrder?: number;
}

export default function AdminTechnologiesPage() {
  const [techs, setTechs] = useState<TechItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTech, setEditingTech] = useState<TechItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [previewError, setPreviewError] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Frontend',
    icon: 'terminal',
    image: '',
    status: 'active' as 'active' | 'inactive',
  });

  const loadTechs = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      setError(null);
      const res = await fetch('http://localhost:5001/api/v1/admin/technologies', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setTechs(data.data || []);
      } else {
        setError(data.message || 'Failed to load technologies');
      }
    } catch (e: any) {
      setError(e.message || 'Network error loading technologies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTechs();
  }, []);

  const openCreateModal = () => {
    setEditingTech(null);
    setPreviewError(false);
    setFormData({
      name: '',
      category: 'Frontend',
      icon: 'terminal',
      image: '',
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (tech: TechItem) => {
    setEditingTech(tech);
    setPreviewError(false);
    setFormData({
      name: tech.name || '',
      category: tech.category || 'Frontend',
      icon: tech.icon || 'terminal',
      image: tech.image || '',
      status: tech.status || 'active',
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
      alert('Error uploading tech icon/image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveTech = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    if (!formData.name.trim()) {
      alert('Technology Name is required');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      icon: formData.icon.trim() || 'terminal',
      image: formData.image.trim() || undefined,
      status: formData.status,
    };

    try {
      const url = editingTech
        ? `http://localhost:5001/api/v1/admin/technologies/${editingTech._id}`
        : 'http://localhost:5001/api/v1/admin/technologies';
      const method = editingTech ? 'PUT' : 'POST';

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
        throw new Error(data.message || 'Failed to save technology');
      }

      setSuccess(editingTech ? 'Technology updated successfully!' : 'Technology created successfully!');
      setIsModalOpen(false);
      await loadTechs();
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message || 'Error saving technology');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTech = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete technology "${name}"?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/technologies/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(`Technology "${name}" deleted.`);
        await loadTechs();
        setTimeout(() => setSuccess(null), 3000);
      } else {
        alert(data.message || 'Failed to delete technology');
      }
    } catch (e: any) {
      alert(e.message || 'Error deleting technology');
    }
  };

  const handleToggleStatus = async (tech: TechItem) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    const newStatus = tech.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/technologies/${tech._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setTechs((prev) =>
          prev.map((item) => (item._id === tech._id ? { ...item, status: newStatus } : item))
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
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Technologies Catalog</h1>
          <p className="text-xs text-slate-500 mt-1">
            Global catalog of programming languages, frameworks, databases, and DevOps tools.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-xs"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add Technology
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

      {/* Technologies Grid */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <span className="w-8 h-8 border-3 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-3" />
          <p className="text-xs font-semibold text-slate-500">Loading technologies...</p>
        </div>
      ) : techs.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <span className="material-symbols-outlined text-4xl text-slate-300">terminal</span>
          <h3 className="text-sm font-bold text-slate-700">No technologies found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Add programming languages, frameworks, and databases to build your tech stack catalog.
          </p>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 bg-[#00468E] text-white text-xs font-bold rounded-lg shadow-xs"
          >
            Add New Technology
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {techs.map((t) => {
            const hasImage = t.image && (t.image.startsWith('http') || t.image.startsWith('/') || t.image.startsWith('data:'));

            return (
              <div
                key={t._id}
                className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between gap-2.5 hover:border-blue-200 transition group relative"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-9 h-9 rounded-lg bg-blue-50 text-[#00468E] flex items-center justify-center font-bold shrink-0 overflow-hidden border border-blue-100">
                    {hasImage && !failedImages[t._id] ? (
                      <Image
                        src={t.image!}
                        alt={t.name}
                        fill
                        className="object-contain p-1"
                        unoptimized
                        onError={() => setFailedImages((prev) => ({ ...prev, [t._id]: true }))}
                      />
                    ) : (
                      <span className="material-symbols-outlined text-lg">{t.icon || 'terminal'}</span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-extrabold text-slate-900 text-xs truncate" title={t.name}>
                      {t.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 truncate">{t.category}</p>
                  </div>
                </div>

                {/* Actions & Status */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleToggleStatus(t)}
                    title={t.status === 'active' ? 'Active (click to deactivate)' : 'Inactive (click to activate)'}
                    className={`w-2 h-2 rounded-full cursor-pointer transition ${
                      t.status === 'active' ? 'bg-emerald-500 hover:scale-125' : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                  <div className="opacity-0 group-hover:opacity-100 transition flex items-center">
                    <button
                      onClick={() => openEditModal(t)}
                      className="p-1 text-slate-400 hover:text-[#00468E] hover:bg-slate-100 rounded"
                      title="Edit Technology"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteTech(t._id, t.name)}
                      className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                      title="Delete Technology"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT TECHNOLOGY ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 my-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {editingTech ? 'Edit Technology' : 'Add New Technology'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure technology name, image upload, category, and status.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveTech} className="space-y-4">
              {/* Technology Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Technology Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Next.js 14, Apache Kafka, Redis, Docker"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
              </div>

              {/* Image Upload & Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Technology Image / Logo (Can upload image)
                </label>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    {formData.image && !previewError && (formData.image.startsWith('http') || formData.image.startsWith('/') || formData.image.startsWith('data:')) ? (
                      <Image
                        src={formData.image}
                        alt="Logo Preview"
                        fill
                        className="object-contain p-1"
                        unoptimized
                        onError={() => setPreviewError(true)}
                      />
                    ) : (
                      <span className="material-symbols-outlined text-slate-400 text-xl">
                        {formData.icon || 'terminal'}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 space-y-1">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingImage}
                      className="px-3 py-1 bg-[#00468E] hover:bg-blue-800 text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-sm">cloud_upload</span>
                      <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => {
                        setPreviewError(false);
                        setFormData({ ...formData, image: e.target.value });
                      }}
                      placeholder="Or enter image URL (/images/...)"
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-slate-700"
                    />
                  </div>
                </div>
              </div>

              {/* Category & Icon */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Database">Database</option>
                    <option value="DevOps & Cloud">DevOps &amp; Cloud</option>
                    <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                    <option value="Tools & Architecture">Tools &amp; Architecture</option>
                    <option value="Mobile Development">Mobile Development</option>
                    <option value="Software Testing">Software Testing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Fallback Material Icon
                  </label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="terminal, code, dns..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-700"
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Active / Inactive Option *
                </label>
                <select
                  value={formData.status}
                  onChange={(e: any) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                >
                  <option value="active">Active (Visible in Course Editor &amp; Public Catalog)</option>
                  <option value="inactive">Inactive (Hidden)</option>
                </select>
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
                  {saving ? 'Saving...' : editingTech ? 'Update Technology' : 'Save Technology'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { slugify } from '@/utils/slugify';

interface Subcategory {
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  directCourseLink?: string;
  attachedCourseId?: any;
  displayOrder?: number;
  isSlugAuto?: boolean;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  directCourseLink?: string;
  attachedCourseId?: any;
  subcategories?: Subcategory[];
  displayOrder?: number;
}

interface CourseOption {
  _id: string;
  name: string;
  slug: string;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [courses, setCourses] = useState<CourseOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [saving, setSaving] = useState(false);
  const [isCatSlugManual, setIsCatSlugManual] = useState(false);

  // Form State
  const [formData, setFormData] = useState<{
    name: string;
    slug: string;
    description: string;
    displayOrder: number;
    attachedCourseId: string;
    directCourseLink: string;
    subcategories: Subcategory[];
  }>({
    name: '',
    slug: '',
    description: '',
    displayOrder: 0,
    attachedCourseId: '',
    directCourseLink: '',
    subcategories: [],
  });

  const loadData = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      setError(null);

      const [catRes, courseRes] = await Promise.all([
        fetch('http://localhost:5001/api/v1/admin/categories', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('http://localhost:5001/api/v1/admin/courses', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const catData = await catRes.json();
      const courseData = await courseRes.json();

      if (catData.success) {
        setCategories(catData.data || []);
      }
      if (courseData.success) {
        setCourses(courseData.data || []);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingCategory(null);
    setIsCatSlugManual(false);
    setFormData({
      name: '',
      slug: '',
      description: '',
      displayOrder: categories.length + 1,
      attachedCourseId: '',
      directCourseLink: '',
      subcategories: [],
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setIsCatSlugManual(true);
    setFormData({
      name: cat.name || '',
      slug: cat.slug || '',
      description: cat.description || '',
      displayOrder: cat.displayOrder ?? 0,
      attachedCourseId: cat.attachedCourseId?._id || cat.attachedCourseId || '',
      directCourseLink: cat.directCourseLink || '',
      subcategories: (cat.subcategories || []).map((s) => ({
        ...s,
        attachedCourseId: s.attachedCourseId?._id || s.attachedCourseId || '',
        isSlugAuto: false,
      })),
    });
    setIsModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    if (!formData.name.trim()) {
      alert('Category Name is required');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      ...formData,
      slug: formData.slug.trim() || slugify(formData.name),
      attachedCourseId: formData.attachedCourseId || undefined,
      subcategories: formData.subcategories.map((s, idx) => ({
        ...s,
        name: s.name.trim(),
        slug: s.slug?.trim() || slugify(s.name),
        attachedCourseId: s.attachedCourseId || undefined,
        displayOrder: idx + 1,
      })),
    };

    try {
      const url = editingCategory
        ? `http://localhost:5001/api/v1/admin/categories/${editingCategory._id}`
        : 'http://localhost:5001/api/v1/admin/categories';
      const method = editingCategory ? 'PUT' : 'POST';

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
        throw new Error(data.message || 'Failed to save category');
      }

      setSuccess(editingCategory ? 'Category updated successfully!' : 'Category created successfully!');
      setIsModalOpen(false);
      await loadData();
    } catch (err: any) {
      setError(err.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCategory = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete category "${name}"?`)) return;

    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/categories/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(`Category "${name}" deleted`);
        await loadData();
      } else {
        alert(data.message || 'Failed to delete category');
      }
    } catch (err: any) {
      alert(err.message || 'Error deleting category');
    }
  };

  // Subcategory manipulation inside modal
  const addSubcategoryRow = () => {
    setFormData((prev) => ({
      ...prev,
      subcategories: [
        ...prev.subcategories,
        {
          name: '',
          slug: '',
          description: '',
          directCourseLink: '',
          attachedCourseId: '',
          displayOrder: prev.subcategories.length + 1,
          isSlugAuto: true,
        },
      ],
    }));
  };

  const updateSubcategoryField = (index: number, field: keyof Subcategory, value: any) => {
    setFormData((prev) => {
      const updated = [...prev.subcategories];
      updated[index] = { ...updated[index], [field]: value };
      if (field === 'name') {
        if (!updated[index].slug || updated[index].isSlugAuto !== false) {
          updated[index].slug = slugify(value);
          updated[index].isSlugAuto = true;
        }
      }
      if (field === 'slug') {
        updated[index].isSlugAuto = false;
      }
      if (field === 'attachedCourseId' && value) {
        const found = courses.find((c) => c._id === value);
        if (found) {
          updated[index].directCourseLink = `/courses/${found.slug}`;
        }
      }
      return { ...prev, subcategories: updated };
    });
  };

  const removeSubcategoryRow = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      subcategories: prev.subcategories.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Dynamic Course Categories & Subcategories
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure course track groupings, subcategories, and direct links to designated courses.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg shadow-xs transition flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add New Category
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

      {/* Categories Grid */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <span className="w-8 h-8 border-3 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-3" />
          <p className="text-xs font-semibold text-slate-500">Loading categories...</p>
        </div>
      ) : categories.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">category</span>
          <h3 className="text-sm font-bold text-slate-700">No categories found</h3>
          <p className="text-xs text-slate-500 mt-1">Get started by adding your first course category.</p>
          <button
            onClick={openCreateModal}
            className="mt-4 px-4 py-2 bg-[#00468E] text-white text-xs font-bold rounded-lg shadow-xs"
          >
            Create Category
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categories.map((cat) => {
            const attachedCourse = typeof cat.attachedCourseId === 'object' && cat.attachedCourseId ? cat.attachedCourseId : null;

            return (
              <div
                key={cat._id}
                className="p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-200 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-blue-50 text-[#00468E] font-bold text-[10px] rounded uppercase tracking-wider">
                          Order #{cat.displayOrder ?? 0}
                        </span>
                        <span className="font-mono text-xs text-slate-400">/{cat.slug}</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-base mt-1">{cat.name}</h3>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(cat)}
                        className="p-1.5 text-slate-400 hover:text-[#00468E] hover:bg-slate-100 rounded-lg transition"
                        title="Edit Category & Subcategories"
                      >
                        <span className="material-symbols-outlined text-base">edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat._id, cat.name)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete Category"
                      >
                        <span className="material-symbols-outlined text-base">delete</span>
                      </button>
                    </div>
                  </div>

                  {cat.description && (
                    <p className="text-xs text-slate-600 leading-relaxed">{cat.description}</p>
                  )}

                  {/* Direct Link or Attached Course */}
                  {(cat.directCourseLink || attachedCourse) && (
                    <div className="p-2.5 bg-blue-50/60 rounded-xl border border-blue-100 text-xs flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-slate-700 min-w-0">
                        <span className="material-symbols-outlined text-sm text-[#00468E] shrink-0">link</span>
                        <span className="font-semibold text-[11px] text-[#00468E] truncate">
                          Direct Link: {cat.directCourseLink || (attachedCourse ? `/courses/${attachedCourse.slug}` : '—')}
                        </span>
                      </div>
                      {cat.directCourseLink && (
                        <Link
                          href={cat.directCourseLink}
                          target="_blank"
                          className="text-[10px] font-bold text-[#00468E] hover:underline shrink-0"
                        >
                          View
                        </Link>
                      )}
                    </div>
                  )}

                  {/* Subcategories */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Subcategories ({cat.subcategories?.length || 0})
                      </span>
                    </div>

                    {(!cat.subcategories || cat.subcategories.length === 0) ? (
                      <p className="text-[11px] text-slate-400 italic">
                        No subcategories attached. Click edit to add subcategories.
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        {cat.subcategories.map((sub, sIdx) => {
                          const subAttached = typeof sub.attachedCourseId === 'object' && sub.attachedCourseId ? sub.attachedCourseId : null;
                          const effectiveLink = sub.directCourseLink || (subAttached ? `/courses/${subAttached.slug}` : null);

                          return (
                            <div
                              key={sub._id || sIdx}
                              className="p-2 bg-slate-50 rounded-lg border border-slate-100 text-xs flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <span className="font-bold text-slate-800 text-[11px] block truncate">
                                  {sub.name}
                                </span>
                                {sub.description && (
                                  <span className="text-[10px] text-slate-500 block truncate">
                                    {sub.description}
                                  </span>
                                )}
                              </div>

                              {effectiveLink ? (
                                <Link
                                  href={effectiveLink}
                                  target="_blank"
                                  className="px-2 py-0.5 bg-white border border-slate-200 text-[#00468E] hover:bg-blue-50 text-[10px] font-bold rounded flex items-center gap-1 shrink-0"
                                >
                                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                                  <span>{subAttached ? subAttached.name : 'Link'}</span>
                                </Link>
                              ) : (
                                <span className="text-[10px] text-slate-400 font-medium shrink-0">
                                  No direct link
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end">
                  <button
                    onClick={() => openEditModal(cat)}
                    className="text-xs font-bold text-[#00468E] hover:text-blue-800 flex items-center gap-1"
                  >
                    <span>Manage Subcategories &amp; Links</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= MODAL: CREATE / EDIT CATEGORY ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 my-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {editingCategory ? `Edit Category: ${editingCategory.name}` : 'Create New Course Category'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure category identity, direct course link, and attached subcategories.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              {/* Category Core Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        name,
                        slug: isCatSlugManual ? prev.slug : slugify(name),
                      }));
                    }}
                    placeholder="e.g. Full Stack Development"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      URL Slug *
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCatSlugManual(false);
                        setFormData((prev) => ({ ...prev, slug: slugify(prev.name || '') }));
                      }}
                      className="text-[10px] text-[#00468E] hover:underline font-bold flex items-center gap-0.5"
                      title="Re-generate slug from category name"
                    >
                      <span className="material-symbols-outlined text-xs">sync</span>
                      <span>Sync</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => {
                      setIsCatSlugManual(true);
                      setFormData({ ...formData, slug: e.target.value });
                    }}
                    placeholder="full-stack-development"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Short description of this category track..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
              </div>

              {/* Direct Course Link Attachment on Category */}
              <div className="p-3.5 bg-blue-50/50 rounded-xl border border-blue-200/60 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#00468E]">
                  <span className="material-symbols-outlined text-sm">link</span>
                  <span>Attach Direct Course Link to this Category (Optional)</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  When a user clicks this category, they can be redirected directly to this designated course page.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Select Existing Course
                    </label>
                    <select
                      value={formData.attachedCourseId}
                      onChange={(e) => {
                        const val = e.target.value;
                        const found = courses.find((c) => c._id === val);
                        setFormData((prev) => ({
                          ...prev,
                          attachedCourseId: val,
                          directCourseLink: found ? `/courses/${found.slug}` : prev.directCourseLink,
                        }));
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 font-semibold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                    >
                      <option value="">-- No Direct Attached Course --</option>
                      {courses.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name} ({c.slug})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Direct Link URL / Path
                    </label>
                    <input
                      type="text"
                      value={formData.directCourseLink}
                      onChange={(e) => setFormData({ ...formData, directCourseLink: e.target.value })}
                      placeholder="/courses/full-stack-web-development-master-program"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 font-mono focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                    />
                  </div>
                </div>
              </div>

              {/* Subcategories Section */}
              <div className="pt-2 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                      Subcategories ({formData.subcategories.length})
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Add sub-tracks under this category and attach specific course links.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addSubcategoryRow}
                    className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold rounded-lg transition flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">add</span>
                    Add Subcategory
                  </button>
                </div>

                {formData.subcategories.length === 0 ? (
                  <div className="p-4 bg-slate-50 border border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400">
                    No subcategories yet. Click &quot;Add Subcategory&quot; to create one.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {formData.subcategories.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 relative"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">
                            Subcategory #{sIdx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeSubcategoryRow(sIdx)}
                            className="text-red-500 hover:text-red-700 p-0.5 rounded"
                            title="Remove subcategory"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                              Subcategory Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={sub.name}
                              onChange={(e) => updateSubcategoryField(sIdx, 'name', e.target.value)}
                              placeholder="Subcategory Name (e.g. MERN Stack)"
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                            />
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-0.5">
                              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                                Slug
                              </label>
                              <button
                                type="button"
                                onClick={() => updateSubcategoryField(sIdx, 'slug', slugify(sub.name || ''))}
                                className="text-[10px] text-[#00468E] hover:underline font-bold flex items-center gap-0.5"
                                title="Sync slug with subcategory name"
                              >
                                <span className="material-symbols-outlined text-[11px]">sync</span>
                                <span>Sync</span>
                              </button>
                            </div>
                            <input
                              type="text"
                              value={sub.slug}
                              onChange={(e) => updateSubcategoryField(sIdx, 'slug', e.target.value)}
                              placeholder="Slug (e.g. mern-stack)"
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-mono text-slate-800"
                            />
                          </div>
                        </div>

                        {/* Direct Course Link on Subcategory */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-100">
                          <div>
                            <select
                              value={sub.attachedCourseId || ''}
                              onChange={(e) => updateSubcategoryField(sIdx, 'attachedCourseId', e.target.value)}
                              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-[11px] text-slate-700 font-medium"
                            >
                              <option value="">-- Attach Course (Optional) --</option>
                              {courses.map((c) => (
                                <option key={c._id} value={c._id}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <input
                              type="text"
                              value={sub.directCourseLink || ''}
                              onChange={(e) => updateSubcategoryField(sIdx, 'directCourseLink', e.target.value)}
                              placeholder="Or direct URL (/courses/...)"
                              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-[11px] font-mono text-slate-700"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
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
                  className="px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingCategory ? 'Update Category' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

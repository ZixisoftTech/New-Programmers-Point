'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';

export default function AdminCoursesListPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const fetchCourses = useCallback(async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      const q = new URLSearchParams();
      if (search) q.set('search', search);
      if (statusFilter !== 'all') q.set('status', statusFilter);
      if (categoryFilter !== 'all') q.set('category', categoryFilter);

      const res = await fetch(`http://localhost:5001/api/v1/admin/courses?${q.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setCourses(data.data || []);
      }
    } catch (e) {
      console.error('Failed to fetch courses', e);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, categoryFilter]);

  useEffect(() => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    fetch('http://localhost:5001/api/v1/admin/categories', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setCategories(d.data || []);
      })
      .catch((e) => console.error(e));

    fetchCourses();
  }, [fetchCourses]);

  const handleDuplicate = async (id: string, name: string) => {
    if (!confirm(`Duplicate course "${name}" as a new draft?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    setActionLoadingId(id);

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/courses/${id}/duplicate`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setNotice(`Successfully cloned "${name}" as a draft!`);
        fetchCourses();
      } else {
        alert(data.message || 'Duplication failed');
      }
    } catch (e) {
      alert('Error duplicating course');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    const token = localStorage.getItem('pp_admin_token');
    setActionLoadingId(id);

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/courses/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setNotice(`Course status updated to ${newStatus}`);
        fetchCourses();
      } else {
        alert(data.message || 'Failed to update status');
      }
    } catch (e) {
      alert('Error updating status');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleGeneratePreview = async (id: string) => {
    const token = localStorage.getItem('pp_admin_token');
    setActionLoadingId(id);

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/courses/${id}/preview-token`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.previewUrl) {
        window.open(data.previewUrl, '_blank');
      } else {
        alert(data.message || 'Could not generate preview token');
      }
    } catch (e) {
      alert('Error creating preview token');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${name}"? This action cannot be undone.`)) return;
    const token = localStorage.getItem('pp_admin_token');
    setActionLoadingId(id);

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/courses/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setNotice(`Course "${name}" was deleted.`);
        fetchCourses();
      } else {
        alert(data.message || 'Failed to delete course');
      }
    } catch (e) {
      alert('Error deleting course');
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Course CMS Management</h1>
          <p className="text-xs text-slate-500 mt-1">
            Create, edit, duplicate, preview, and publish dynamic course landing pages.
          </p>
        </div>

        <Link
          href="/admin/courses/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg shadow-sm transition"
        >
          <span className="material-symbols-outlined text-base">add</span>
          Create New Course
        </Link>
      </div>

      {notice && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice(null)} className="text-emerald-600 hover:text-emerald-900">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex-1 relative">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-lg">
            search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by course name, slug or keywords..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by course status"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
            <option value="archived">Archived</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by course category"
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-5 py-3">Course / Slug</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-400">
                    <span className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin inline-block mr-2"></span>
                    Loading courses from database...
                  </td>
                </tr>
              ) : courses.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400">
                    No courses found matching criteria.
                  </td>
                </tr>
              ) : (
                courses.map((course) => {
                  const isActionLoading = actionLoadingId === course._id;
                  return (
                    <tr key={course._id} className="hover:bg-slate-50/80 transition">
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                          <span>{course.name}</span>
                          {course.slug === 'full-stack-web-development-master-program' && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-blue-100 text-[#00468E] uppercase">
                              Target Flagship
                            </span>
                          )}
                        </div>
                        <div className="text-slate-400 font-mono text-[11px] mt-0.5">{course.slug}</div>
                      </td>

                      <td className="px-4 py-4 text-slate-600 font-semibold">
                        {course.category || 'General'}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {course.duration || '6 Months'}
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1 text-amber-600 font-bold">
                          <span className="material-symbols-outlined text-sm">star</span>
                          <span>{course.rating || 4.9}</span>
                          <span className="text-slate-400 text-[10px]">({course.reviewCount || 850})</span>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          disabled={isActionLoading}
                          onClick={() => handleToggleStatus(course._id, course.status)}
                          title="Click to toggle publish status"
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase transition cursor-pointer flex items-center gap-1 ${
                            course.status === 'published'
                              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                              : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${course.status === 'published' ? 'bg-emerald-600' : 'bg-amber-600'}`}></span>
                          {course.status}
                        </button>
                      </td>

                      <td className="px-4 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {/* Edit in 16-Tab CMS */}
                          <Link
                            href={`/admin/courses/${course._id}`}
                            className="px-2.5 py-1 bg-[#00468E] text-white hover:bg-[#003870] rounded text-[11px] font-bold transition flex items-center gap-1 shadow-2xs"
                          >
                            <span className="material-symbols-outlined text-xs">edit</span>
                            Edit
                          </Link>

                          {/* Preview Draft */}
                          <button
                            disabled={isActionLoading}
                            onClick={() => handleGeneratePreview(course._id)}
                            title="Open draft preview"
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-bold transition flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-xs">visibility</span>
                            Preview
                          </button>

                          {/* Duplicate */}
                          <button
                            disabled={isActionLoading}
                            onClick={() => handleDuplicate(course._id, course.name)}
                            title="Duplicate course"
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-bold transition flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-xs">content_copy</span>
                            Clone
                          </button>

                          {/* Live View if published */}
                          {course.status === 'published' && (
                            <Link
                              href={`/courses/${course.slug}`}
                              target="_blank"
                              title="Open live course"
                              className="px-2 py-1 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded text-[11px] font-bold transition flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-xs">open_in_new</span>
                              Live
                            </Link>
                          )}

                          {/* Delete */}
                          <button
                            disabled={isActionLoading}
                            onClick={() => handleDelete(course._id, course.name)}
                            title="Delete course"
                            className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

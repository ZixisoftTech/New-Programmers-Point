'use client';

import React, { useEffect, useState } from 'react';

interface ReviewItem {
  _id: string;
  name: string;
  quote: string;
  rating: number;
  role?: string;
  company?: string;
  designation?: string;
  batchAndRole?: string;
  courseId?: any;
  courseName?: string;
  status: 'active' | 'inactive';
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [coursesList, setCoursesList] = useState<{ _id: string; name: string; title?: string; slug: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<ReviewItem | null>(null);
  const [saving, setSaving] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    rating: 5,
    quote: '',
    courseId: '',
    courseName: '',
    status: 'active' as 'active' | 'inactive',
  });

  const loadReviews = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      setError(null);
      const res = await fetch('http://localhost:5001/api/v1/admin/reviews', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setReviews(data.data || []);
      } else {
        setError(data.message || 'Failed to load reviews');
      }
    } catch (e: any) {
      setError(e.message || 'Network error loading reviews');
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
      console.error('Failed to load courses for reviews tagging', e);
    }
  };

  useEffect(() => {
    loadReviews();
    loadCourses();
  }, []);

  const openCreateModal = () => {
    setEditingReview(null);
    setFormData({
      name: '',
      role: 'Full Stack Engineer',
      company: 'TCS Indore',
      rating: 5,
      quote: '',
      courseId: '',
      courseName: '',
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (rev: ReviewItem) => {
    setEditingReview(rev);
    const cId = typeof rev.courseId === 'object' && rev.courseId ? rev.courseId._id : (rev.courseId || '');
    const cName = rev.courseName || (typeof rev.courseId === 'object' && rev.courseId ? (rev.courseId.name || rev.courseId.title) : '');

    setFormData({
      name: rev.name || '',
      role: rev.role || rev.designation || (rev.batchAndRole?.split(' at ')[0] || ''),
      company: rev.company || (rev.batchAndRole?.split(' at ')[1] || ''),
      rating: rev.rating || 5,
      quote: rev.quote || '',
      courseId: cId,
      courseName: cName,
      status: rev.status || 'active',
    });
    setIsModalOpen(true);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    if (!formData.name.trim() || !formData.quote.trim()) {
      alert('Student Name and Review quote are required');
      return;
    }

    setSaving(true);
    setError(null);

    const effectiveRole = formData.role.trim() || 'Software Engineer';
    const effectiveCompany = formData.company.trim() || 'Top IT Enterprise';
    const payload = {
      name: formData.name.trim(),
      role: effectiveRole,
      designation: effectiveRole,
      company: effectiveCompany,
      batchAndRole: `${effectiveRole} at ${effectiveCompany}`,
      rating: Number(formData.rating),
      quote: formData.quote.trim(),
      courseId: formData.courseId ? formData.courseId : undefined,
      courseName: formData.courseName || undefined,
      status: formData.status,
    };

    try {
      const url = editingReview
        ? `http://localhost:5001/api/v1/admin/reviews/${editingReview._id}`
        : 'http://localhost:5001/api/v1/admin/reviews';
      const method = editingReview ? 'PUT' : 'POST';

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
        throw new Error(data.message || 'Failed to save review');
      }

      setSuccess(editingReview ? 'Review updated successfully!' : 'Review created successfully!');
      setIsModalOpen(false);
      await loadReviews();
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.message || 'Error saving review');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteReview = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete review from "${name}"?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/reviews/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(`Review from "${name}" deleted.`);
        await loadReviews();
        setTimeout(() => setSuccess(null), 3000);
      } else {
        alert(data.message || 'Failed to delete review');
      }
    } catch (e: any) {
      alert(e.message || 'Error deleting review');
    }
  };

  const handleToggleStatus = async (rev: ReviewItem) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    const newStatus = rev.status === 'active' ? 'inactive' : 'active';
    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/reviews/${rev._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setReviews((prev) =>
          prev.map((r) => (r._id === rev._id ? { ...r, status: newStatus } : r))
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
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Verified Alumni Reviews</h1>
          <p className="text-xs text-slate-500 mt-1">
            Student testimonials, star ratings, and placement achievements.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-xs"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add New Review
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

      {/* Reviews Cards Grid */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <span className="w-8 h-8 border-3 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-3" />
          <p className="text-xs font-semibold text-slate-500">Loading student reviews...</p>
        </div>
      ) : reviews.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <span className="material-symbols-outlined text-4xl text-slate-300">star</span>
          <h3 className="text-sm font-bold text-slate-700">No student reviews added</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Add testimonials from placed alumni to showcase student success.
          </p>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 bg-[#00468E] text-white text-xs font-bold rounded-lg shadow-xs"
          >
            Add New Review
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((rev) => (
            <div
              key={rev._id}
              className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-200 transition"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-[#00468E] font-black text-sm flex items-center justify-center shrink-0">
                      {rev.name ? rev.name.slice(0, 2).toUpperCase() : 'AL'}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{rev.name}</h4>
                      <p className="text-[11px] text-[#00468E] font-semibold">
                        {rev.role || rev.designation || 'Placed Graduate'}
                        {rev.company ? ` at ${rev.company}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(rev)}
                      className="p-1.5 text-slate-400 hover:text-[#00468E] hover:bg-slate-100 rounded-lg transition"
                      title="Edit Review"
                    >
                      <span className="material-symbols-outlined text-base">edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteReview(rev._id, rev.name)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Delete Review"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-500 text-sm">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={i < (rev.rating || 5) ? 'text-amber-500' : 'text-slate-200'}>
                      ★
                    </span>
                  ))}
                  <span className="text-slate-500 font-bold text-xs ml-1.5">
                    {rev.rating || 5}.0 / 5.0
                  </span>
                </div>

                {/* Quote */}
                <p className="text-xs text-slate-700 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  &quot;{rev.quote}&quot;
                </p>

                {/* Tagged Course Badge */}
                {rev.courseName && (
                  <div className="pt-0.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/70">
                      <span className="material-symbols-outlined text-[13px]">school</span>
                      <span className="truncate">Course: {rev.courseName}</span>
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Status:</span>
                <button
                  onClick={() => handleToggleStatus(rev)}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold transition cursor-pointer ${
                    rev.status === 'active'
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {rev.status === 'active' ? 'Active Testimonial' : 'Inactive'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT REVIEW ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 my-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  {editingReview ? 'Edit Review & Alumni' : 'Add New Student Review'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure student name, designation, rating stars, and feedback text.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveReview} className="space-y-4">
              {/* Student Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Student Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rahul Verma"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
              </div>

              {/* Designation & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g. MERN Stack Developer"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Placed Company
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Infosys / TCS Indore"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                </div>
              </div>

              {/* Star Rating & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Star Rating (Star) *
                  </label>
                  <select
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-amber-600 focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  >
                    <option value={5}>★★★★★ (5 Stars - Outstanding)</option>
                    <option value={4}>★★★★☆ (4 Stars - Very Good)</option>
                    <option value={3}>★★★☆☆ (3 Stars - Good)</option>
                    <option value={2}>★★☆☆☆ (2 Stars - Average)</option>
                    <option value={1}>★☆☆☆☆ (1 Star - Poor)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e: any) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  >
                    <option value="active">Active (Visible)</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Tag Course Dropdown */}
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
                  <option value="">-- General / All Courses (Global Testimonial) --</option>
                  {coursesList.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.title || c.name}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 mt-1">
                  Tagging a course links this testimonial directly to that specific course detail page.
                </p>
              </div>

              {/* Review Text */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Review Text (Feedback) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  placeholder="The hands-on capstone projects and mentor code reviews at Programmers Point helped me crack my first tech job..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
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
                  {saving ? 'Saving...' : editingReview ? 'Update Review' : 'Save Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

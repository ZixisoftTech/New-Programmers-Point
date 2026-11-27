'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalCourses: 0,
    publishedCourses: 0,
    totalBatches: 0,
    totalTrainers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const token = localStorage.getItem('pp_admin_token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const [courseRes, batchRes, trainerRes] = await Promise.all([
          fetch('http://localhost:5001/api/v1/admin/courses?limit=10', {
            headers: { Authorization: `Bearer ${token}` },
          }).then((r) => r.json()),
          fetch('http://localhost:5001/api/v1/admin/batches', {
            headers: { Authorization: `Bearer ${token}` },
          }).then((r) => r.json()),
          fetch('http://localhost:5001/api/v1/admin/trainers', {
            headers: { Authorization: `Bearer ${token}` },
          }).then((r) => r.json()),
        ]);

        if (courseRes.success === false && (courseRes.message?.includes('token') || courseRes.message?.includes('expired'))) {
          localStorage.removeItem('pp_admin_token');
          localStorage.removeItem('pp_admin_user');
          window.location.href = '/admin/login';
          return;
        }

        if (courseRes.success) {
          setCourses(courseRes.data || []);
          const published = (courseRes.data || []).filter((c: any) => c.status === 'published').length;
          setStats({
            totalCourses: courseRes.pagination?.total || courseRes.data?.length || 0,
            publishedCourses: published,
            totalBatches: batchRes.data?.length || 0,
            totalTrainers: trainerRes.data?.length || 0,
          });
        }
      } catch (e) {
        console.error('Failed to load dashboard data', e);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-[#00468E] to-[#17233B] rounded-2xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-white/10 px-2.5 py-1 rounded-md inline-block mb-2">
            Dynamic Course CMS Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Programmers Point Administration
          </h1>
          <p className="text-sm text-blue-100 mt-1 max-w-xl">
            Create, edit, manage and publish high-converting course landing pages with 100% design preservation.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            href="/admin/courses/new"
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm rounded-lg shadow transition flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            Add New Course
          </Link>
          <Link
            href="/courses/full-stack-web-development-master-program"
            target="_blank"
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-lg transition flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base">visibility</span>
            Live Flagship
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Courses</span>
            <span className="material-symbols-outlined text-blue-600">library_books</span>
          </div>
          <div className="text-2xl font-black text-slate-900">{loading ? '...' : stats.totalCourses}</div>
          <div className="text-[11px] text-slate-500 mt-1">Configured in MongoDB</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Published</span>
            <span className="material-symbols-outlined text-emerald-600">check_circle</span>
          </div>
          <div className="text-2xl font-black text-emerald-600">{loading ? '...' : stats.publishedCourses}</div>
          <div className="text-[11px] text-slate-500 mt-1">Live on public frontend</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Batches</span>
            <span className="material-symbols-outlined text-indigo-600">calendar_month</span>
          </div>
          <div className="text-2xl font-black text-slate-900">{loading ? '...' : stats.totalBatches}</div>
          <div className="text-[11px] text-slate-500 mt-1">Indore & Online schedules</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Faculty & Mentors</span>
            <span className="material-symbols-outlined text-purple-600">school</span>
          </div>
          <div className="text-2xl font-black text-slate-900">{loading ? '...' : stats.totalTrainers}</div>
          <div className="text-[11px] text-slate-500 mt-1">Corporate architects</div>
        </div>
      </div>

      {/* Flagship Course Quick Access Card */}
      <div className="bg-white rounded-xl border border-blue-200 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 uppercase tracking-wider">
              Flagship Target
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800 uppercase tracking-wider">
              Published Live
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            Full Stack Web Development Master Program with AI Engineering
          </h2>
          <p className="text-xs text-slate-500">
            Slug: <code className="bg-slate-100 px-1 py-0.5 rounded">full-stack-web-development-master-program</code> • 6 Modules • 4 Capstones • 16 Dynamic Sections
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {courses.find((c) => c.slug === 'full-stack-web-development-master-program') && (
            <Link
              href={`/admin/courses/${courses.find((c) => c.slug === 'full-stack-web-development-master-program')._id}`}
              className="flex-1 md:flex-initial text-center px-4 py-2 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg shadow-xs transition"
            >
              Open 16-Tab CMS Editor
            </Link>
          )}
          <Link
            href="/courses/full-stack-web-development-master-program"
            target="_blank"
            className="flex-1 md:flex-initial text-center px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition"
          >
            View Live Frontend
          </Link>
        </div>
      </div>

      {/* Recent Courses List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Course Catalog in Database</h3>
            <p className="text-xs text-slate-500">All courses currently configured in MongoDB</p>
          </div>
          <Link
            href="/admin/courses"
            className="text-xs font-bold text-[#00468E] hover:underline flex items-center gap-1"
          >
            Manage All Courses
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-5 py-3">Course Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {loading && courses.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <span className="w-6 h-6 border-2 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-2" />
                    <p className="text-xs font-semibold">Loading courses from MongoDB...</p>
                  </td>
                </tr>
              )}
              {!loading && courses.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500">
                    <span className="material-symbols-outlined text-3xl text-slate-300 block mb-2">menu_book</span>
                    <p className="font-bold text-slate-700">No courses found in database</p>
                    <p className="text-xs text-slate-400 mt-0.5">Click &quot;Add New Course&quot; to configure your first course.</p>
                  </td>
                </tr>
              )}
              {courses.map((course) => (
                <tr key={course._id} className="hover:bg-slate-50/80 transition">
                  <td className="px-5 py-3.5">
                    <div className="font-bold text-slate-900 text-sm">{course.name}</div>
                    <div className="text-slate-400 font-mono text-[11px]">{course.slug}</div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{course.category || 'Full Stack'}</td>
                  <td className="px-4 py-3.5 text-slate-600">{course.duration || '6 Months'}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        course.status === 'published'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-2">
                    <Link
                      href={`/admin/courses/${course._id}`}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-[#00468E] hover:text-white rounded text-[11px] font-bold text-slate-700 transition"
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/courses/${course.slug}`}
                      target="_blank"
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-bold text-slate-700 transition"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

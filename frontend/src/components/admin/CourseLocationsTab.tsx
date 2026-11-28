'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiUrl, SITE_URL } from '@/lib/config';

interface CourseLocationsTabProps {
  courseId?: string;
  courseName: string;
  courseSlug: string;
  globalBatches: any[];
  globalTrainers: any[];
  globalReviews: any[];
  onSaveDraftFirst?: () => Promise<void>;
}

export default function CourseLocationsTab({
  courseId,
  courseName,
  courseSlug,
  globalBatches,
  globalTrainers,
  globalReviews,
  onSaveDraftFirst,
}: CourseLocationsTabProps) {
  const [cities, setCities] = useState<any[]>([]);
  const [mappings, setMappings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMappingId, setSelectedMappingId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [bulkCityIds, setBulkCityIds] = useState<string[]>([]);
  const [bulkMode, setBulkMode] = useState<'online' | 'offline' | 'hybrid'>('online');
  const [bulkStatus, setBulkStatus] = useState<'draft' | 'published'>('draft');
  const [bulkAssigning, setBulkAssigning] = useState(false);

  const fetchLocationData = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setLoading(true);
      const requests: Promise<any>[] = [
        fetch(apiUrl('/admin/cities'), {
          headers: { Authorization: `Bearer ${token}` },
        }).then((r) => r.json()),
      ];
      if (courseId) {
        requests.push(
          fetch(apiUrl(`/admin/course-cities?courseId=${courseId}`), {
            headers: { Authorization: `Bearer ${token}` },
          }).then((r) => r.json())
        );
      }

      const [citiesRes, mappingsRes] = await Promise.all(requests);
      if (citiesRes?.success) setCities(citiesRes.data || []);
      if (mappingsRes?.success) {
        setMappings(mappingsRes.data || []);
        if (!selectedMappingId && (mappingsRes.data || []).length > 0) {
          setSelectedMappingId(mappingsRes.data[0]._id);
        }
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Failed to load locations' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocationData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const handleAssignCity = async (city: any) => {
    if (!courseId) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    setMessage(null);
    const hasActiveCentres = city.offlineAvailable && (city.centres || []).some((c: any) => c.status === 'active');
    const defaultDeliveryMode = hasActiveCentres
      ? city.onlineAvailable
        ? 'hybrid'
        : 'offline'
      : 'online';

    const defaultCentreIds = hasActiveCentres
      ? (city.centres || []).filter((c: any) => c.status === 'active').map((c: any) => c._id)
      : [];

    const payload = {
      courseId,
      cityId: city._id,
      deliveryMode: defaultDeliveryMode,
      offlineAvailable: hasActiveCentres,
      onlineAvailable: city.onlineAvailable !== false,
      centreIds: defaultCentreIds,
      batchIds: [],
      localTrainerIds: [],
      localReviewIds: [],
      localIntroduction: '',
      deliveryDetails: '',
      ctaText: '',
      localFaqs: [],
      useCustomFee: false,
      seo: {
        metaTitle: `${courseName} in ${city.name} | Programmers Point`,
        metaDescription: `Enroll in ${courseName} in ${city.name}, ${city.state}. ${
          hasActiveCentres ? 'Classroom & live hybrid training' : 'Live interactive online training'
        } with capstone projects and placement support.`,
        h1: `${courseName} in ${city.name}`,
        canonicalUrl: `${SITE_URL}/${city.slug}/${courseSlug}`,
        indexingState: 'published_noindex',
        keywords: [`${courseName} in ${city.name}`, `${courseName} ${city.name}`],
      },
      status: 'draft',
    };

    try {
      setSavingId(city._id);
      const res = await fetch(apiUrl('/admin/course-cities'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Could not assign city');

      setMessage({ type: 'success', text: `Assigned ${courseName} to ${city.name} as draft.` });
      await fetchLocationData();
      if (data.data?._id) setSelectedMappingId(data.data._id);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSavingId(null);
    }
  };

  const handleUpdateMapping = async (mapping: any) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    setSavingId(mapping._id);
    setMessage(null);

    try {
      const payload = {
        deliveryMode: mapping.deliveryMode,
        offlineAvailable: mapping.deliveryMode === 'offline' || mapping.deliveryMode === 'hybrid',
        onlineAvailable: mapping.deliveryMode === 'online' || mapping.deliveryMode === 'hybrid',
        centreIds: (mapping.centreIds || []).map((c: any) => c._id || c),
        batchIds: (mapping.batchIds || []).map((b: any) => b._id || b),
        localTrainerIds: (mapping.localTrainerIds || []).map((t: any) => t._id || t),
        localReviewIds: (mapping.localReviewIds || []).map((r: any) => r._id || r),
        localIntroduction: mapping.localIntroduction || '',
        deliveryDetails: mapping.deliveryDetails || '',
        ctaText: mapping.ctaText || '',
        localFaqs: mapping.localFaqs || [],
        useCustomFee: Boolean(mapping.useCustomFee),
        feeOverride: mapping.feeOverride || {},
        seo: mapping.seo || {},
        status: mapping.status || 'draft',
      };

      const res = await fetch(apiUrl(`/admin/course-cities/${mapping._id}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to update city offering');

      setMessage({ type: 'success', text: `Saved configuration for ${mapping.cityId?.name}.` });
      await fetchLocationData();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteMapping = async (mappingId: string, cityName: string) => {
    if (!confirm(`Remove this course offering from ${cityName}?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      const res = await fetch(apiUrl(`/admin/course-cities/${mappingId}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not delete mapping');
      }
      setMessage({ type: 'success', text: `Removed mapping for ${cityName}.` });
      if (selectedMappingId === mappingId) setSelectedMappingId(null);
      fetchLocationData();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleArchiveMapping = async (mapping: any) => {
    const cityName = mapping.cityId?.name || 'this city';
    if (!confirm(`Archive "${courseName} in ${cityName}" and set a 301 redirect to /courses/${courseSlug}?`)) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setSavingId(mapping._id);
      const res = await fetch(apiUrl(`/admin/course-cities/${mapping._id}/archive`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ redirectTo: `/courses/${courseSlug}` }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not archive mapping');
      }
      setMessage({ type: 'success', text: data.message || `Archived ${cityName} offering.` });
      await fetchLocationData();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setSavingId(null);
    }
  };

  const handlePreviewMapping = async (mappingId: string) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;
    try {
      const res = await fetch(apiUrl(`/admin/course-cities/${mappingId}/preview-token`), {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.previewUrl) {
        window.open(data.previewUrl, '_blank');
      } else {
        setMessage({ type: 'error', text: data.message || 'Could not generate preview link' });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleBulkAssign = async () => {
    if (!courseId || bulkCityIds.length === 0) return;
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setBulkAssigning(true);
      setMessage(null);
      const res = await fetch(apiUrl('/admin/course-cities/bulk'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          courseId,
          cityIds: bulkCityIds,
          deliveryMode: bulkMode,
          status: bulkStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Bulk assignment failed');
      setMessage({ type: 'success', text: data.message || 'Bulk city assignment completed.' });
      setBulkCityIds([]);
      await fetchLocationData();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setBulkAssigning(false);
    }
  };

  const updateLocalMappingState = (mappingId: string, updater: (prev: any) => any) => {
    setMappings((prev) => prev.map((m) => (m._id === mappingId ? updater(m) : m)));
  };

  const toggleIdInMapping = (
    mapping: any,
    field: 'centreIds' | 'batchIds' | 'localTrainerIds' | 'localReviewIds',
    targetId: string
  ) => {
    const current = (mapping[field] || []).map((x: any) => String(x._id || x));
    const exists = current.includes(targetId);
    const nextIds = exists ? current.filter((x: string) => x !== targetId) : [...current, targetId];
    updateLocalMappingState(mapping._id, (m) => ({ ...m, [field]: nextIds }));
  };

  const selectedMapping = mappings.find((m) => m._id === selectedMappingId) || mappings[0] || null;

  if (!courseId) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-xs">
        <span className="material-symbols-outlined text-4xl text-[#00468E]">location_on</span>
        <h2 className="text-base font-extrabold text-slate-900">17. Locations &amp; Availability</h2>
        <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
          Save this course as a Draft first to create its master ObjectId. Once saved, you can assign this single master course across multiple cities without duplicating course records.
        </p>
        {onSaveDraftFirst && (
          <button
            type="button"
            onClick={onSaveDraftFirst}
            className="px-5 py-2.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-xl transition"
          >
            Save Course Draft Now
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">17. Locations &amp; Multi-City Availability</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Assign this master course to one or more cities, configure online/offline delivery, genuine centres, overrides, and city-course SEO.
          </p>
        </div>
        <Link
          href="/admin/cities"
          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition inline-flex items-center gap-1.5 shrink-0"
        >
          <span className="material-symbols-outlined text-sm">add_location</span>
          Manage Cities &amp; Centres
        </Link>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl text-xs font-semibold border flex justify-between items-center ${
            message.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)}>×</button>
        </div>
      )}

      {/* Bulk Multi-City Assignment */}
      {(() => {
        const unassigned = cities.filter(
          (city) => !mappings.some((m) => String(m.cityId?._id || m.cityId) === String(city._id))
        );
        if (unassigned.length === 0) return null;
        return (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                  Bulk City Assignment ({unassigned.length} Unassigned)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Assign this single master course across multiple cities at once without duplicating curriculum.
                </p>
              </div>
              <button
                type="button"
                disabled={bulkAssigning || bulkCityIds.length === 0}
                onClick={handleBulkAssign}
                className="px-4 py-2 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg transition disabled:opacity-50 shrink-0"
              >
                {bulkAssigning ? 'Assigning...' : `Assign Selected (${bulkCityIds.length})`}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {unassigned.map((city) => {
                const checked = bulkCityIds.includes(city._id);
                return (
                  <label
                    key={city._id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition ${
                      checked
                        ? 'bg-blue-50 border-[#00468E] text-[#00468E] font-bold'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setBulkCityIds((prev) =>
                          prev.includes(city._id) ? prev.filter((id) => id !== city._id) : [...prev, city._id]
                        )
                      }
                    />
                    <span>{city.name}</span>
                  </label>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-600 text-[11px]">Mode:</span>
                <select
                  value={bulkMode}
                  onChange={(e) => setBulkMode(e.target.value as any)}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs font-semibold"
                >
                  <option value="online">Online Only</option>
                  <option value="offline">Offline Only (requires city centres)</option>
                  <option value="hybrid">Hybrid (requires city centres)</option>
                </select>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-600 text-[11px]">Initial Status:</span>
                <select
                  value={bulkStatus}
                  onChange={(e) => setBulkStatus(e.target.value as any)}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs font-semibold"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published (Noindex)</option>
                </select>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Multi-City Selector Grid */}
      <div className="space-y-3">
        <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Available Cities ({cities.length})
        </div>
        {loading ? (
          <div className="text-xs text-slate-500 py-4">Loading cities...</div>
        ) : cities.length === 0 ? (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600">
            No cities exist yet. Create cities under <Link href="/admin/cities" className="text-[#00468E] font-bold underline">Cities &amp; Centres</Link>.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {cities.map((city) => {
              const existingMapping = mappings.find(
                (m) => String(m.cityId?._id || m.cityId) === String(city._id)
              );
              const isSelected = existingMapping && selectedMapping?._id === existingMapping._id;

              return (
                <div
                  key={city._id}
                  className={`p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-blue-50/70 border-[#00468E] ring-1 ring-[#00468E]'
                      : existingMapping
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-slate-900">{city.name}</span>
                      {existingMapping ? (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            existingMapping.status === 'published'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {existingMapping.status}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500">
                          Not Assigned
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {city.state} • {city.offlineAvailable ? `${city.centres?.length || 0} Centre(s)` : 'Online Only'}
                    </div>
                    <code className="text-[10px] font-mono text-[#00468E] block mt-1 truncate">
                      /{city.slug}/{courseSlug}
                    </code>
                  </div>

                  <div className="flex items-center gap-2">
                    {existingMapping ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setSelectedMappingId(existingMapping._id)}
                          className="flex-1 py-1.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg transition"
                        >
                          {isSelected ? 'Editing Below' : 'Configure Content & SEO'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMapping(existingMapping._id, city.name)}
                          className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg"
                          title="Remove from city"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={savingId === city._id}
                        onClick={() => handleAssignCity(city)}
                        className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition disabled:opacity-50"
                      >
                        {savingId === city._id ? 'Assigning...' : `+ Assign to ${city.name}`}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Selected City-Course Configuration & Content Override Editor */}
      {selectedMapping && (
        <div className="p-5 sm:p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-6">
          {(() => {
            const cityObj = cities.find(
              (c) => String(c._id) === String(selectedMapping.cityId?._id || selectedMapping.cityId)
            );
            const cityCentres = cityObj?.centres || [];
            const activeCentres = cityCentres.filter((c: any) => c.status === 'active');
            const previewUrl = `/${cityObj?.slug || selectedMapping.cityId?.slug}/${courseSlug}`;

            return (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-[#00468E] text-white rounded text-[11px] font-bold">
                        {cityObj?.name || selectedMapping.cityId?.name}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        City-Specific Delivery, Content &amp; SEO Overrides
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5 text-xs">
                      <span className="text-slate-500 font-semibold">Generated URL:</span>
                      <code className="px-2 py-0.5 bg-white border border-slate-200 rounded font-mono text-[#00468E]">
                        {previewUrl}
                      </code>
                      {selectedMapping.status === 'published' && (
                        <Link
                          href={previewUrl}
                          target="_blank"
                          className="text-xs font-bold text-[#00468E] hover:underline inline-flex items-center gap-0.5"
                        >
                          Open <span className="material-symbols-outlined text-xs">open_in_new</span>
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePreviewMapping(selectedMapping._id)}
                      className="px-3.5 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-extrabold rounded-xl transition inline-flex items-center gap-1 shrink-0"
                    >
                      <span className="material-symbols-outlined text-sm">visibility</span>
                      Scoped Preview
                    </button>
                    {selectedMapping.status !== 'archived' && (
                      <button
                        type="button"
                        disabled={savingId === selectedMapping._id}
                        onClick={() => handleArchiveMapping(selectedMapping)}
                        className="px-3.5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-extrabold rounded-xl transition shrink-0"
                      >
                        Archive + 301
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={savingId === selectedMapping._id}
                      onClick={() => handleUpdateMapping(selectedMapping)}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-xs transition disabled:opacity-50 shrink-0"
                    >
                      {savingId === selectedMapping._id ? 'Saving...' : `Save ${cityObj?.name || ''} Offering`}
                    </button>
                  </div>
                </div>

                {/* Live SEO Eligibility & Completeness Card */}
                {selectedMapping.seoEligibility && (
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-extrabold text-slate-800">
                        SEO Eligibility Score: {selectedMapping.seoEligibility.completenessScore ?? 0}%
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          selectedMapping.seoEligibility.canIndex
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {selectedMapping.seoEligibility.effectiveIndexingState || 'draft'} ({selectedMapping.seoEligibility.robots})
                      </span>
                    </div>
                    {Array.isArray(selectedMapping.seoEligibility.indexBlockers) &&
                      selectedMapping.seoEligibility.indexBlockers.length > 0 && (
                        <ul className="list-disc pl-4 text-[11px] text-amber-800 space-y-0.5">
                          {selectedMapping.seoEligibility.indexBlockers.map((b: string, i: number) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                  </div>
                )}

                {/* Delivery Mode, Status, Indexing */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      Delivery Mode
                    </label>
                    <select
                      value={selectedMapping.deliveryMode}
                      onChange={(e) => {
                        const mode = e.target.value;
                        updateLocalMappingState(selectedMapping._id, (m) => ({
                          ...m,
                          deliveryMode: mode,
                          offlineAvailable: mode === 'offline' || mode === 'hybrid',
                          onlineAvailable: mode === 'online' || mode === 'hybrid',
                        }));
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                    >
                      <option value="online">Online Only (Live Interactive)</option>
                      {cityObj?.offlineAvailable && <option value="offline">Offline Classroom Only</option>}
                      {cityObj?.offlineAvailable && <option value="hybrid">Hybrid (Classroom + Live Online)</option>}
                    </select>
                    {!cityObj?.offlineAvailable && (
                      <p className="text-[10px] text-amber-700 mt-1">
                        {cityObj?.name} is online-only. Classroom options are disabled automatically.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      Mapping Publish Status
                    </label>
                    <select
                      value={selectedMapping.status}
                      onChange={(e) =>
                        updateLocalMappingState(selectedMapping._id, (m) => ({ ...m, status: e.target.value }))
                      }
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                    >
                      <option value="draft">Draft (Unpublished)</option>
                      <option value="published">Published (Live Route)</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      SEO Indexing State
                    </label>
                    <select
                      value={selectedMapping.seo?.indexingState || 'published_noindex'}
                      onChange={(e) =>
                        updateLocalMappingState(selectedMapping._id, (m) => ({
                          ...m,
                          seo: { ...m.seo, indexingState: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                    >
                      <option value="draft">Draft (Noindex)</option>
                      <option value="published_index">Published — Index (In Sitemap)</option>
                      <option value="published_noindex">Published — Noindex (Excluded)</option>
                      <option value="archived">Archived (Noindex)</option>
                    </select>
                  </div>
                </div>

                {/* Genuine Centres Assignment (only when offline/hybrid) */}
                {(selectedMapping.deliveryMode === 'offline' || selectedMapping.deliveryMode === 'hybrid') && (
                  <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                    <div className="text-xs font-bold text-slate-800">
                      Assigned Genuine Training Centres in {cityObj?.name} *
                    </div>
                    {activeCentres.length === 0 ? (
                      <div className="text-xs text-red-600 font-semibold">
                        ⚠ No active physical centres found in {cityObj?.name}. Add one under <Link href="/admin/cities" className="underline">Cities &amp; Centres</Link> before saving offline mode.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeCentres.map((centre: any) => {
                          const checked = (selectedMapping.centreIds || []).some(
                            (c: any) => String(c._id || c) === String(centre._id)
                          );
                          return (
                            <label key={centre._id} className="flex items-start gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs cursor-pointer">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleIdInMapping(selectedMapping, 'centreIds', String(centre._id))}
                              />
                              <div>
                                <div className="font-bold text-slate-900">{centre.name}</div>
                                <div className="text-[11px] text-slate-500">{centre.addressLine}</div>
                              </div>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Content Overrides */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-slate-800 uppercase">
                      Local Content Overrides (Blank fields inherit Master Course content)
                    </h4>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                      Local Introduction Paragraph
                    </label>
                    <textarea
                      rows={2}
                      value={selectedMapping.localIntroduction || ''}
                      onChange={(e) =>
                        updateLocalMappingState(selectedMapping._id, (m) => ({
                          ...m,
                          localIntroduction: e.target.value,
                        }))
                      }
                      placeholder="Leave blank to inherit master course tagline/overview, or write authentic city context..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Delivery Details Note
                      </label>
                      <input
                        type="text"
                        value={selectedMapping.deliveryDetails || ''}
                        onChange={(e) =>
                          updateLocalMappingState(selectedMapping._id, (m) => ({
                            ...m,
                            deliveryDetails: e.target.value,
                          }))
                        }
                        placeholder="e.g. Live interactive evening cohort with cloud lab access"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                        Custom Primary CTA Text (Optional)
                      </label>
                      <input
                        type="text"
                        value={selectedMapping.ctaText || ''}
                        onChange={(e) =>
                          updateLocalMappingState(selectedMapping._id, (m) => ({
                            ...m,
                            ctaText: e.target.value,
                          }))
                        }
                        placeholder="e.g. Book Free Demo Session in Vadodara"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* City-Specific Batches, Trainers, Reviews & Fee Override */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 max-h-44 overflow-y-auto">
                    <div className="text-[10px] font-bold text-slate-600 uppercase">City-Specific Batches</div>
                    {globalBatches.map((b) => {
                      const checked = (selectedMapping.batchIds || []).some(
                        (x: any) => String(x._id || x) === String(b._id)
                      );
                      return (
                        <label key={b._id} className="flex items-start gap-2 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleIdInMapping(selectedMapping, 'batchIds', String(b._id))}
                          />
                          <span>
                            <strong>{b.name}</strong> ({b.mode}) — {b.timing}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 max-h-44 overflow-y-auto">
                    <div className="text-[10px] font-bold text-slate-600 uppercase">Local Trainer Overrides</div>
                    {globalTrainers.map((t) => {
                      const checked = (selectedMapping.localTrainerIds || []).some(
                        (x: any) => String(x._id || x) === String(t._id)
                      );
                      return (
                        <label key={t._id} className="flex items-start gap-2 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleIdInMapping(selectedMapping, 'localTrainerIds', String(t._id))}
                          />
                          <span>
                            <strong>{t.name}</strong> ({t.experience})
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 max-h-44 overflow-y-auto">
                    <div className="text-[10px] font-bold text-slate-600 uppercase">Local Testimonial Overrides</div>
                    {globalReviews.map((r) => {
                      const checked = (selectedMapping.localReviewIds || []).some(
                        (x: any) => String(x._id || x) === String(r._id)
                      );
                      return (
                        <label key={r._id} className="flex items-start gap-2 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleIdInMapping(selectedMapping, 'localReviewIds', String(r._id))}
                          />
                          <span>
                            <strong>{r.name}</strong> ({r.rating}★)
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* City-Specific Fee Override */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(selectedMapping.useCustomFee)}
                      onChange={(e) =>
                        updateLocalMappingState(selectedMapping._id, (m) => ({
                          ...m,
                          useCustomFee: e.target.checked,
                        }))
                      }
                    />
                    <span>Override Master Course Fees for {cityObj?.name}</span>
                  </label>

                  {selectedMapping.useCustomFee && (
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Display Mode</label>
                        <select
                          value={selectedMapping.feeOverride?.feeDisplayMode || 'exact'}
                          onChange={(e) =>
                            updateLocalMappingState(selectedMapping._id, (m) => ({
                              ...m,
                              feeOverride: { ...m.feeOverride, feeDisplayMode: e.target.value },
                            }))
                          }
                          className="w-full px-2.5 py-1.5 border border-slate-200 rounded text-xs"
                        >
                          <option value="exact">Exact Fee</option>
                          <option value="startingFrom">Starting From</option>
                          <option value="enquiryOnly">Enquiry Only</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Base Fee (₹)</label>
                        <input
                          type="number"
                          value={selectedMapping.feeOverride?.baseFee ?? ''}
                          onChange={(e) =>
                            updateLocalMappingState(selectedMapping._id, (m) => ({
                              ...m,
                              feeOverride: { ...m.feeOverride, baseFee: Number(e.target.value) },
                            }))
                          }
                          className="w-full px-2.5 py-1.5 border border-slate-200 rounded text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Discounted Fee (₹)</label>
                        <input
                          type="number"
                          value={selectedMapping.feeOverride?.discountedFee ?? ''}
                          onChange={(e) =>
                            updateLocalMappingState(selectedMapping._id, (m) => ({
                              ...m,
                              feeOverride: { ...m.feeOverride, discountedFee: Number(e.target.value) },
                            }))
                          }
                          className="w-full px-2.5 py-1.5 border border-slate-200 rounded text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Fee Note</label>
                        <input
                          type="text"
                          value={selectedMapping.feeOverride?.feeNote || ''}
                          onChange={(e) =>
                            updateLocalMappingState(selectedMapping._id, (m) => ({
                              ...m,
                              feeOverride: { ...m.feeOverride, feeNote: e.target.value },
                            }))
                          }
                          className="w-full px-2.5 py-1.5 border border-slate-200 rounded text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Local FAQs */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-800 uppercase">Local FAQs (Appended / Priority)</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateLocalMappingState(selectedMapping._id, (m) => ({
                          ...m,
                          localFaqs: [...(m.localFaqs || []), { question: '', answer: '' }],
                        }))
                      }
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-xs font-bold text-slate-700"
                    >
                      + Add Local FAQ
                    </button>
                  </div>
                  {(selectedMapping.localFaqs || []).map((faq: any, idx: number) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                      <div className="flex justify-between gap-2">
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) => {
                            const updated = [...(selectedMapping.localFaqs || [])];
                            updated[idx] = { ...updated[idx], question: e.target.value };
                            updateLocalMappingState(selectedMapping._id, (m) => ({ ...m, localFaqs: updated }));
                          }}
                          placeholder="Local question..."
                          className="flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateLocalMappingState(selectedMapping._id, (m) => ({
                              ...m,
                              localFaqs: (m.localFaqs || []).filter((_: any, i: number) => i !== idx),
                            }))
                          }
                          className="text-red-600 text-xs font-bold"
                        >
                          Remove
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={faq.answer}
                        onChange={(e) => {
                          const updated = [...(selectedMapping.localFaqs || [])];
                          updated[idx] = { ...updated[idx], answer: e.target.value };
                          updateLocalMappingState(selectedMapping._id, (m) => ({ ...m, localFaqs: updated }));
                        }}
                        placeholder="Answer..."
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                      />
                    </div>
                  ))}
                </div>

                {/* SEO Configuration */}
                <div className="p-4 bg-blue-50/70 rounded-xl border border-blue-200 space-y-3">
                  <h4 className="text-xs font-extrabold text-[#00468E] uppercase">
                    City-Course SEO Metadata
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">SEO Title</label>
                      <input
                        type="text"
                        value={selectedMapping.seo?.metaTitle || ''}
                        onChange={(e) =>
                          updateLocalMappingState(selectedMapping._id, (m) => ({
                            ...m,
                            seo: { ...m.seo, metaTitle: e.target.value },
                          }))
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">H1 Heading</label>
                      <input
                        type="text"
                        value={selectedMapping.seo?.h1 || ''}
                        onChange={(e) =>
                          updateLocalMappingState(selectedMapping._id, (m) => ({
                            ...m,
                            seo: { ...m.seo, h1: e.target.value },
                          }))
                        }
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Meta Description</label>
                    <textarea
                      rows={2}
                      value={selectedMapping.seo?.metaDescription || ''}
                      onChange={(e) =>
                        updateLocalMappingState(selectedMapping._id, (m) => ({
                          ...m,
                          seo: { ...m.seo, metaDescription: e.target.value },
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Canonical URL</label>
                      <input
                        type="text"
                        value={selectedMapping.seo?.canonicalUrl || ''}
                        onChange={(e) =>
                          updateLocalMappingState(selectedMapping._id, (m) => ({
                            ...m,
                            seo: { ...m.seo, canonicalUrl: e.target.value },
                          }))
                        }
                        placeholder={`${SITE_URL}${previewUrl}`}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Effective Robots Meta</label>
                      <input
                        type="text"
                        readOnly
                        value={
                          selectedMapping.status === 'published' &&
                          selectedMapping.seo?.indexingState === 'published_index'
                            ? 'index, follow'
                            : selectedMapping.status === 'published'
                            ? 'noindex, follow'
                            : 'noindex, nofollow'
                        }
                        className="w-full px-2.5 py-1.5 bg-slate-100 border border-slate-200 rounded text-xs font-mono text-slate-600"
                      />
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}

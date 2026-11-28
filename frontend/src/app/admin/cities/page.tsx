'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { isReservedCitySlug, normalizeSlug } from '@/lib/reservedSlugs';
import { apiUrl, SITE_URL } from '@/lib/config';

interface CentreItem {
  _id: string;
  cityId: string;
  name: string;
  slug: string;
  isHQ: boolean;
  addressLine: string;
  landmark?: string;
  pincode?: string;
  phone: string;
  email?: string;
  timings: string;
  facilities: string[];
  mapUrl?: string;
  status: 'active' | 'inactive';
}

interface CityItem {
  _id: string;
  name: string;
  slug: string;
  state: string;
  country: string;
  isPriority: boolean;
  displayOrder: number;
  offlineAvailable: boolean;
  onlineAvailable: boolean;
  introHeading?: string;
  introduction: string;
  highlights: string[];
  whyLearnHere?: string;
  localTrainerIds: any[];
  localReviewIds: any[];
  localBatchIds: any[];
  faqs: { question: string; answer: string }[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    canonicalUrl?: string;
    indexingState: 'draft' | 'published_index' | 'published_noindex' | 'archived';
    keywords: string[];
  };
  status: 'draft' | 'published' | 'archived';
  centres: CentreItem[];
  courseStats?: { total: number; published: number };
}

const INDIAN_STATES = [
  'Madhya Pradesh',
  'Maharashtra',
  'Gujarat',
  'Karnataka',
  'Telangana',
  'Delhi NCR',
  'Rajasthan',
  'Uttar Pradesh',
  'Tamil Nadu',
  'West Bengal',
  'Punjab',
  'Haryana',
  'Chhattisgarh',
  'Bihar',
  'Odisha',
  'Kerala',
  'Assam',
  'Other',
];

export default function AdminCitiesPage() {
  const [cities, setCities] = useState<CityItem[]>([]);
  const [trainers, setTrainers] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // City Modal
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [editingCity, setEditingCity] = useState<CityItem | null>(null);
  const [isSlugManual, setIsSlugManual] = useState(false);
  const [savingCity, setSavingCity] = useState(false);

  const [cityForm, setCityForm] = useState<any>({
    name: '',
    slug: '',
    state: 'Madhya Pradesh',
    country: 'India',
    isPriority: false,
    displayOrder: 10,
    offlineAvailable: false,
    onlineAvailable: true,
    introHeading: '',
    introduction: '',
    highlightsText: '',
    whyLearnHere: '',
    localTrainerIds: [] as string[],
    localReviewIds: [] as string[],
    localBatchIds: [] as string[],
    faqs: [] as { question: string; answer: string }[],
    seo: {
      metaTitle: '',
      metaDescription: '',
      h1: '',
      canonicalUrl: '',
      indexingState: 'published_noindex',
      keywordsText: '',
    },
    status: 'draft',
  });

  // Centres Modal
  const [centresModalCity, setCentresModalCity] = useState<CityItem | null>(null);
  const [editingCentreId, setEditingCentreId] = useState<string | null>(null);
  const [savingCentre, setSavingCentre] = useState(false);
  const [centreForm, setCentreForm] = useState({
    name: '',
    isHQ: false,
    addressLine: '',
    landmark: '',
    pincode: '',
    phone: '+91 93407 85115',
    email: 'info@programmerspoint.in',
    timings: 'Mon – Sat: 8:00 AM – 9:00 PM',
    facilitiesText: 'High-Speed Coding Lab, Air-Conditioned Classrooms, Wi-Fi',
    mapUrl: '',
    status: 'active' as 'active' | 'inactive',
  });

  const getToken = () => localStorage.getItem('pp_admin_token');

  const fetchAllData = async () => {
    const token = getToken();
    if (!token) return;
    try {
      setLoading(true);
      const [cRes, tRes, rRes, bRes] = await Promise.all([
        fetch(apiUrl('/admin/cities'), { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
        fetch(apiUrl('/admin/trainers'), { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
        fetch(apiUrl('/admin/reviews'), { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
        fetch(apiUrl('/admin/batches'), { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
      ]);
      if (cRes.success) {
        setCities(cRes.data || []);
        if (centresModalCity) {
          const refreshed = (cRes.data || []).find((ct: CityItem) => ct._id === centresModalCity._id);
          if (refreshed) setCentresModalCity(refreshed);
        }
      }
      if (tRes.success) setTrainers(tRes.data || []);
      if (rRes.success) setReviews(rRes.data || []);
      if (bRes.success) setBatches(bRes.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load cities data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openNewCityModal = () => {
    setEditingCity(null);
    setIsSlugManual(false);
    setCityForm({
      name: '',
      slug: '',
      state: 'Madhya Pradesh',
      country: 'India',
      isPriority: false,
      displayOrder: cities.length + 1,
      offlineAvailable: false,
      onlineAvailable: true,
      introHeading: '',
      introduction: '',
      highlightsText: 'Live Instructor-Led Online Classes\n15+ Production Portfolio Capstones\n100% Placement Support Across India',
      whyLearnHere: '',
      localTrainerIds: [],
      localReviewIds: [],
      localBatchIds: [],
      faqs: [],
      seo: {
        metaTitle: '',
        metaDescription: '',
        h1: '',
        canonicalUrl: '',
        indexingState: 'draft',
        keywordsText: '',
      },
      status: 'draft',
    });
    setCityModalOpen(true);
  };

  const openEditCityModal = (city: CityItem) => {
    setEditingCity(city);
    setIsSlugManual(true);
    setCityForm({
      name: city.name,
      slug: city.slug,
      state: city.state,
      country: city.country || 'India',
      isPriority: Boolean(city.isPriority),
      displayOrder: city.displayOrder || 0,
      offlineAvailable: Boolean(city.offlineAvailable),
      onlineAvailable: city.onlineAvailable !== false,
      introHeading: city.introHeading || '',
      introduction: city.introduction || '',
      highlightsText: (city.highlights || []).join('\n'),
      whyLearnHere: city.whyLearnHere || '',
      localTrainerIds: (city.localTrainerIds || []).map((x: any) => x._id || x),
      localReviewIds: (city.localReviewIds || []).map((x: any) => x._id || x),
      localBatchIds: (city.localBatchIds || []).map((x: any) => x._id || x),
      faqs: city.faqs || [],
      seo: {
        metaTitle: city.seo?.metaTitle || '',
        metaDescription: city.seo?.metaDescription || '',
        h1: city.seo?.h1 || '',
        canonicalUrl: city.seo?.canonicalUrl || '',
        indexingState: city.seo?.indexingState || 'draft',
        keywordsText: (city.seo?.keywords || []).join(', '),
      },
      status: city.status || 'draft',
    });
    setCityModalOpen(true);
  };

  const handleSaveCity = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = getToken();
    if (!token) return;

    const cleanSlug = normalizeSlug(cityForm.slug || cityForm.name);
    if (!cleanSlug) {
      alert('City name and slug are required.');
      return;
    }
    if (isReservedCitySlug(cleanSlug)) {
      alert(`"${cleanSlug}" is a reserved application path and cannot be used as a city slug.`);
      return;
    }

    setSavingCity(true);
    setError(null);
    setSuccess(null);

    const payload = {
      name: cityForm.name.trim(),
      slug: cleanSlug,
      state: cityForm.state,
      country: cityForm.country,
      isPriority: cityForm.isPriority,
      displayOrder: Number(cityForm.displayOrder) || 0,
      offlineAvailable: cityForm.offlineAvailable,
      onlineAvailable: cityForm.onlineAvailable,
      introHeading: cityForm.introHeading,
      introduction: cityForm.introduction,
      highlights: cityForm.highlightsText.split('\n').map((s: string) => s.trim()).filter(Boolean),
      whyLearnHere: cityForm.whyLearnHere,
      localTrainerIds: cityForm.localTrainerIds,
      localReviewIds: cityForm.localReviewIds,
      localBatchIds: cityForm.localBatchIds,
      faqs: cityForm.faqs,
      status: cityForm.status,
      seo: {
        metaTitle: cityForm.seo.metaTitle || `IT Courses & Software Training in ${cityForm.name} | Programmers Point`,
        metaDescription:
          cityForm.seo.metaDescription ||
          `Join Programmers Point in ${cityForm.name}, ${cityForm.state} for job-oriented Full Stack, Python, Data Science & Cloud courses.`,
        h1: cityForm.seo.h1 || `IT Training & Software Courses in ${cityForm.name}`,
        canonicalUrl: cityForm.seo.canonicalUrl || `${SITE_URL}/${cleanSlug}`,
        indexingState: cityForm.seo.indexingState,
        keywords: cityForm.seo.keywordsText.split(',').map((s: string) => s.trim()).filter(Boolean),
      },
    };

    try {
      const url = editingCity
        ? apiUrl(`/admin/cities/${editingCity._id}`)
        : apiUrl('/admin/cities');
      const method = editingCity ? 'PUT' : 'POST';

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
        throw new Error(data.message || 'Failed to save city');
      }

      setSuccess(editingCity ? `Updated city "${data.data.name}"` : `Created city "${data.data.name}"`);
      setCityModalOpen(false);
      await fetchAllData();
    } catch (err: any) {
      setError(err.message || 'Error saving city');
    } finally {
      setSavingCity(false);
    }
  };

  const handleToggleCityStatus = async (city: CityItem) => {
    const token = getToken();
    if (!token) return;
    const nextStatus = city.status === 'published' ? 'draft' : 'published';
    // Never auto-index based on character count; keep existing published_index if set, else default safely to published_noindex
    const nextIndexing =
      nextStatus === 'published'
        ? city.seo?.indexingState === 'published_index'
          ? 'published_index'
          : 'published_noindex'
        : 'draft';

    try {
      const res = await fetch(apiUrl(`/admin/cities/${city._id}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          status: nextStatus,
          seo: { ...city.seo, indexingState: nextIndexing },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not update city status');
      }
      setSuccess(`City "${city.name}" is now ${nextStatus} (${data.data?.seoEligibility?.effectiveIndexingState || nextIndexing}).`);
      fetchAllData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handlePreviewCity = async (cityId: string) => {
    const token = getToken();
    if (!token) return;
    try {
      const res = await fetch(apiUrl(`/admin/cities/${cityId}/preview-token`), {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.previewUrl) {
        window.open(data.previewUrl, '_blank');
      } else {
        setError(data.message || 'Could not generate preview link');
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleArchiveCity = async (city: CityItem) => {
    if (!confirm(`Archive "${city.name}" and mark its course-city mappings as archived (noindex)?`)) return;
    const token = getToken();
    if (!token) return;
    try {
      const res = await fetch(apiUrl(`/admin/cities/${city._id}/archive`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not archive city');
      }
      setSuccess(data.message || `Archived city "${city.name}".`);
      fetchAllData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteCity = async (city: CityItem) => {
    if (!confirm(`Delete city "${city.name}"? Any inactive mappings will also be removed.`)) return;
    const token = getToken();
    if (!token) return;
    try {
      const res = await fetch(apiUrl(`/admin/cities/${city._id}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not delete city');
      }
      setSuccess(`Deleted city "${city.name}"`);
      fetchAllData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Centre Handlers
  const openCentresManager = (city: CityItem) => {
    setCentresModalCity(city);
    setEditingCentreId(null);
    setCentreForm({
      name: '',
      isHQ: false,
      addressLine: '',
      landmark: '',
      pincode: '',
      phone: '+91 93407 85115',
      email: 'info@programmerspoint.in',
      timings: 'Mon – Sat: 8:00 AM – 9:00 PM',
      facilitiesText: 'High-Speed Coding Lab, Air-Conditioned Classrooms, Wi-Fi',
      mapUrl: '',
      status: 'active',
    });
  };

  const handleEditCentre = (centre: CentreItem) => {
    setEditingCentreId(centre._id);
    setCentreForm({
      name: centre.name,
      isHQ: centre.isHQ,
      addressLine: centre.addressLine,
      landmark: centre.landmark || '',
      pincode: centre.pincode || '',
      phone: centre.phone,
      email: centre.email || 'info@programmerspoint.in',
      timings: centre.timings,
      facilitiesText: (centre.facilities || []).join(', '),
      mapUrl: centre.mapUrl || '',
      status: centre.status,
    });
  };

  const handleSaveCentre = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!centresModalCity) return;
    const token = getToken();
    if (!token) return;

    setSavingCentre(true);
    try {
      const payload = {
        cityId: centresModalCity._id,
        name: centreForm.name.trim(),
        isHQ: centreForm.isHQ,
        addressLine: centreForm.addressLine.trim(),
        landmark: centreForm.landmark.trim(),
        pincode: centreForm.pincode.trim(),
        phone: centreForm.phone.trim(),
        email: centreForm.email.trim(),
        timings: centreForm.timings.trim(),
        facilities: centreForm.facilitiesText.split(',').map((s) => s.trim()).filter(Boolean),
        mapUrl: centreForm.mapUrl.trim(),
        status: centreForm.status,
      };

      const url = editingCentreId
        ? apiUrl(`/admin/centres/${editingCentreId}`)
        : apiUrl('/admin/centres');
      const method = editingCentreId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to save centre');

      setSuccess(editingCentreId ? 'Physical centre updated.' : 'Genuine physical centre added.');
      setEditingCentreId(null);
      setCentreForm({
        name: '',
        isHQ: false,
        addressLine: '',
        landmark: '',
        pincode: '',
        phone: '+91 93407 85115',
        email: 'info@programmerspoint.in',
        timings: 'Mon – Sat: 8:00 AM – 9:00 PM',
        facilitiesText: 'High-Speed Coding Lab, Air-Conditioned Classrooms, Wi-Fi',
        mapUrl: '',
        status: 'active',
      });
      await fetchAllData();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSavingCentre(false);
    }
  };

  const handleDeleteCentre = async (centreId: string) => {
    if (!confirm('Remove this physical training centre?')) return;
    const token = getToken();
    if (!token) return;
    try {
      const res = await fetch(apiUrl(`/admin/centres/${centreId}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccess('Training centre deleted.');
        fetchAllData();
      }
    } catch (err: any) {
      alert(err.message);
    }
  };

  const toggleSelection = (field: 'localTrainerIds' | 'localReviewIds' | 'localBatchIds', id: string) => {
    setCityForm((prev: any) => {
      const curr: string[] = prev[field] || [];
      return {
        ...prev,
        [field]: curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id],
      };
    });
  };

  const slugReservedError = cityForm.slug && isReservedCitySlug(cityForm.slug);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Cities &amp; Training Centres</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage city landing pages, online vs offline delivery availability, genuine physical centres, and local SEO controls.
          </p>
        </div>
        <button
          onClick={openNewCityModal}
          className="px-4 py-2.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-extrabold rounded-xl transition flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <span className="material-symbols-outlined text-base">add_location_alt</span>
          Add New City
        </button>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}
      {success && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex justify-between">
          <span>{success}</span>
          <button onClick={() => setSuccess(null)}>×</button>
        </div>
      )}

      {/* Cities Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">Loading cities and centres...</div>
        ) : cities.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-slate-300">location_city</span>
            <p className="text-sm font-bold text-slate-700">No cities configured yet</p>
            <p className="text-xs text-slate-500">Add a city to start creating multi-city landing pages and local course offerings.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">City &amp; URL</th>
                  <th className="py-3.5 px-4">Delivery Modes</th>
                  <th className="py-3.5 px-4">Physical Centres</th>
                  <th className="py-3.5 px-4">Mapped Courses</th>
                  <th className="py-3.5 px-4">Status &amp; Indexing</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {cities.map((city) => (
                  <tr key={city._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{city.name}</span>
                        {city.isPriority && (
                          <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded text-[10px] font-bold">
                            Priority
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">{city.state}</div>
                      <code className="text-[11px] text-[#00468E] font-mono">/{city.slug}</code>
                    </td>
                    <td className="py-3.5 px-4 space-y-1">
                      <div className="flex flex-wrap gap-1">
                        {city.offlineAvailable && (
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-[10px] font-bold">
                            Offline Classroom
                          </span>
                        )}
                        {city.onlineAvailable && (
                          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-bold">
                            Live Online
                          </span>
                        )}
                      </div>
                      {city.offlineAvailable && (!city.centres || city.centres.length === 0) && (
                        <div className="text-[10px] text-red-600 font-semibold">
                          ⚠ Offline enabled without physical centre!
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => openCentresManager(city)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold text-[11px] transition"
                      >
                        <span className="material-symbols-outlined text-sm text-[#00468E]">apartment</span>
                        <span>{city.centres?.length || 0} Centre(s)</span>
                      </button>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">
                      {city.courseStats?.published || 0} published / {city.courseStats?.total || 0} total
                    </td>
                    <td className="py-3.5 px-4 space-y-1">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          city.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800'
                            : city.status === 'archived'
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {city.status}
                      </span>
                      <div className="text-[10px] font-mono text-slate-500">
                        SEO: {(city as any).seoEligibility?.effectiveIndexingState || city.seo?.indexingState || 'draft'} ({(city as any).seoEligibility?.completenessScore ?? 0}%)
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handlePreviewCity(city._id)}
                          className="p-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg"
                          title="Scoped Preview City Page"
                        >
                          <span className="material-symbols-outlined text-base">visibility</span>
                        </button>
                        {city.status === 'published' && (
                          <Link
                            href={`/${city.slug}`}
                            target="_blank"
                            className="p-1.5 bg-blue-50 text-[#00468E] hover:bg-blue-100 rounded-lg"
                            title="View Live City Page"
                          >
                            <span className="material-symbols-outlined text-base">open_in_new</span>
                          </Link>
                        )}
                        <button
                          onClick={() => handleToggleCityStatus(city)}
                          className="p-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg"
                          title={city.status === 'published' ? 'Unpublish to Draft' : 'Publish City'}
                        >
                          <span className="material-symbols-outlined text-base">
                            {city.status === 'published' ? 'unpublished' : 'publish'}
                          </span>
                        </button>
                        <button
                          onClick={() => openEditCityModal(city)}
                          className="p-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg"
                          title="Edit City"
                        >
                          <span className="material-symbols-outlined text-base">edit</span>
                        </button>
                        {city.status !== 'archived' && (
                          <button
                            onClick={() => handleArchiveCity(city)}
                            className="p-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg"
                            title="Archive City"
                          >
                            <span className="material-symbols-outlined text-base">archive</span>
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteCity(city)}
                          className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg"
                          title="Delete City"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ==================== ADD / EDIT CITY MODAL ==================== */}
      {cityModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between z-10">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {editingCity ? `Edit City: ${editingCity.name}` : 'Create New City Landing Page'}
                </h2>
                <p className="text-xs text-slate-500">
                  Configure location identity, delivery availability, local content, and indexing rules.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCityModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveCity} className="p-6 space-y-6">
              {/* Identity */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">City Name *</label>
                  <input
                    type="text"
                    required
                    value={cityForm.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      setCityForm((prev: any) => ({
                        ...prev,
                        name,
                        slug: !isSlugManual ? normalizeSlug(name) : prev.slug,
                      }));
                    }}
                    placeholder="e.g. Vadodara"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">City Slug *</label>
                  <input
                    type="text"
                    required
                    value={cityForm.slug}
                    onChange={(e) => {
                      setIsSlugManual(true);
                      setCityForm((prev: any) => ({ ...prev, slug: normalizeSlug(e.target.value) }));
                    }}
                    placeholder="e.g. vadodara"
                    className={`w-full px-3 py-2 border rounded-lg text-sm font-mono ${
                      slugReservedError ? 'border-red-500 bg-red-50 text-red-700' : 'border-slate-200'
                    }`}
                  />
                  {slugReservedError && (
                    <p className="text-[10px] text-red-600 font-bold mt-1">
                      Reserved path! Choose a different city slug.
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">State *</label>
                  <select
                    value={cityForm.state}
                    onChange={(e) => setCityForm((prev: any) => ({ ...prev, state: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Delivery Mode & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cityForm.onlineAvailable}
                    onChange={(e) => setCityForm((prev: any) => ({ ...prev, onlineAvailable: e.target.checked }))}
                    className="rounded text-[#00468E]"
                  />
                  <span>Online Training Available</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cityForm.offlineAvailable}
                    onChange={(e) => setCityForm((prev: any) => ({ ...prev, offlineAvailable: e.target.checked }))}
                    className="rounded text-[#00468E]"
                  />
                  <span>Offline Classroom Available</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cityForm.isPriority}
                    onChange={(e) => setCityForm((prev: any) => ({ ...prev, isPriority: e.target.checked }))}
                    className="rounded text-[#00468E]"
                  />
                  <span>Priority City (Homepage/Footer)</span>
                </label>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Publish Status</label>
                  <select
                    value={cityForm.status}
                    onChange={(e) => setCityForm((prev: any) => ({ ...prev, status: e.target.value }))}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              {cityForm.offlineAvailable && (!editingCity || !editingCity.centres || editingCity.centres.length === 0) && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
                  <strong>Note:</strong> Because Offline Classroom is enabled, remember to add at least one genuine Physical Centre under &quot;Centres&quot; before mapping offline courses here.
                </div>
              )}

              {/* City Introduction & Highlights */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                    City Introduction Heading
                  </label>
                  <input
                    type="text"
                    value={cityForm.introHeading}
                    onChange={(e) => setCityForm((prev: any) => ({ ...prev, introHeading: e.target.value }))}
                    placeholder={`e.g. Industry-Aligned Software & IT Training in ${cityForm.name || 'City'}`}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                    City-Specific Introduction (At least 40 chars required to become indexable)
                  </label>
                  <textarea
                    rows={3}
                    value={cityForm.introduction}
                    onChange={(e) => setCityForm((prev: any) => ({ ...prev, introduction: e.target.value }))}
                    placeholder="Authentic overview of training offerings, delivery model, and career support for students in this city..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      City Highlights (One per line)
                    </label>
                    <textarea
                      rows={3}
                      value={cityForm.highlightsText}
                      onChange={(e) => setCityForm((prev: any) => ({ ...prev, highlightsText: e.target.value }))}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      Local Tech Career Context (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={cityForm.whyLearnHere}
                      onChange={(e) => setCityForm((prev: any) => ({ ...prev, whyLearnHere: e.target.value }))}
                      placeholder="Why students in this city pursue Full Stack, Data Science, Cloud, etc..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Select Local Batches, Trainers, Reviews */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 max-h-44 overflow-y-auto">
                  <div className="text-[11px] font-bold text-slate-700 uppercase">Assigned Batches</div>
                  {batches.map((b) => (
                    <label key={b._id} className="flex items-start gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cityForm.localBatchIds.includes(b._id)}
                        onChange={() => toggleSelection('localBatchIds', b._id)}
                      />
                      <span>
                        <strong>{b.name}</strong> ({b.mode}) — {b.timing}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 max-h-44 overflow-y-auto">
                  <div className="text-[11px] font-bold text-slate-700 uppercase">Assigned Trainers</div>
                  {trainers.map((t) => (
                    <label key={t._id} className="flex items-start gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cityForm.localTrainerIds.includes(t._id)}
                        onChange={() => toggleSelection('localTrainerIds', t._id)}
                      />
                      <span>
                        <strong>{t.name}</strong> ({t.experience})
                      </span>
                    </label>
                  ))}
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 max-h-44 overflow-y-auto">
                  <div className="text-[11px] font-bold text-slate-700 uppercase">Assigned Testimonials</div>
                  {reviews.map((r) => (
                    <label key={r._id} className="flex items-start gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cityForm.localReviewIds.includes(r._id)}
                        onChange={() => toggleSelection('localReviewIds', r._id)}
                      />
                      <span>
                        <strong>{r.name}</strong> ({r.rating}★)
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase">City FAQs</span>
                  <button
                    type="button"
                    onClick={() =>
                      setCityForm((prev: any) => ({
                        ...prev,
                        faqs: [...(prev.faqs || []), { question: '', answer: '' }],
                      }))
                    }
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-xs font-bold text-slate-700"
                  >
                    + Add FAQ
                  </button>
                </div>
                {(cityForm.faqs || []).map((faq: any, idx: number) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <div className="flex justify-between gap-2">
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => {
                          const updated = [...cityForm.faqs];
                          updated[idx].question = e.target.value;
                          setCityForm((prev: any) => ({ ...prev, faqs: updated }));
                        }}
                        placeholder="Question..."
                        className="flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setCityForm((prev: any) => ({
                            ...prev,
                            faqs: prev.faqs.filter((_: any, i: number) => i !== idx),
                          }))
                        }
                        className="text-red-600 text-xs font-bold px-2"
                      >
                        Remove
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) => {
                        const updated = [...cityForm.faqs];
                        updated[idx].answer = e.target.value;
                        setCityForm((prev: any) => ({ ...prev, faqs: updated }));
                      }}
                      placeholder="Answer..."
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                ))}
              </div>

              {/* City SEO Configuration */}
              <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#00468E] uppercase">City SEO &amp; Indexing Control</span>
                  <select
                    value={cityForm.seo.indexingState}
                    onChange={(e) =>
                      setCityForm((prev: any) => ({
                        ...prev,
                        seo: { ...prev.seo, indexingState: e.target.value },
                      }))
                    }
                    className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs font-bold text-slate-800"
                  >
                    <option value="draft">Draft (Noindex)</option>
                    <option value="published_index">Published — Index (In Sitemap)</option>
                    <option value="published_noindex">Published — Noindex (Excluded from Sitemap)</option>
                    <option value="archived">Archived (Noindex)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">SEO Title</label>
                    <input
                      type="text"
                      value={cityForm.seo.metaTitle}
                      onChange={(e) =>
                        setCityForm((prev: any) => ({ ...prev, seo: { ...prev.seo, metaTitle: e.target.value } }))
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">H1 Heading</label>
                    <input
                      type="text"
                      value={cityForm.seo.h1}
                      onChange={(e) =>
                        setCityForm((prev: any) => ({ ...prev, seo: { ...prev.seo, h1: e.target.value } }))
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Meta Description</label>
                  <textarea
                    rows={2}
                    value={cityForm.seo.metaDescription}
                    onChange={(e) =>
                      setCityForm((prev: any) => ({
                        ...prev,
                        seo: { ...prev.seo, metaDescription: e.target.value },
                      }))
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Canonical URL</label>
                    <input
                      type="text"
                      value={cityForm.seo.canonicalUrl}
                      onChange={(e) =>
                        setCityForm((prev: any) => ({
                          ...prev,
                          seo: { ...prev.seo, canonicalUrl: e.target.value },
                        }))
                      }
                      placeholder={`${SITE_URL}/${cityForm.slug || 'city'}`}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Keywords (Comma-separated)</label>
                    <input
                      type="text"
                      value={cityForm.seo.keywordsText}
                      onChange={(e) =>
                        setCityForm((prev: any) => ({
                          ...prev,
                          seo: { ...prev.seo, keywordsText: e.target.value },
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCityModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCity || Boolean(slugReservedError)}
                  className="px-5 py-2 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-xl disabled:opacity-50"
                >
                  {savingCity ? 'Saving...' : editingCity ? 'Save City Changes' : 'Create City'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== CENTRES MANAGER MODAL ==================== */}
      {centresModalCity && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Physical Centres — {centresModalCity.name}
                </h2>
                <p className="text-xs text-slate-500">
                  Add only genuine verified training centres. LocalBusiness schema is generated strictly from these records.
                </p>
              </div>
              <button
                onClick={() => setCentresModalCity(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Existing Centres */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-600 uppercase">Existing Centres in {centresModalCity.name}</h3>
                {(!centresModalCity.centres || centresModalCity.centres.length === 0) ? (
                  <p className="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    No physical centres registered for {centresModalCity.name}. Offline classroom mode requires a genuine centre here.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-3">
                    {centresModalCity.centres.map((centre) => (
                      <div key={centre._id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between gap-4">
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">{centre.name}</span>
                            {centre.isHQ && (
                              <span className="px-2 py-0.5 bg-[#00468E] text-white rounded text-[10px] font-bold">HQ</span>
                            )}
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${centre.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                              {centre.status}
                            </span>
                          </div>
                          <p className="text-slate-700">{centre.addressLine} {centre.pincode ? `- ${centre.pincode}` : ''}</p>
                          <p className="text-slate-500">{centre.timings} • {centre.phone}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => handleEditCentre(centre)}
                            className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-100"
                          >
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteCentre(centre._id)}
                            className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add / Edit Centre Form */}
              <form onSubmit={handleSaveCentre} className="p-4 bg-blue-50/50 rounded-xl border border-blue-200 space-y-4">
                <h3 className="text-xs font-extrabold text-[#00468E] uppercase">
                  {editingCentreId ? 'Edit Physical Centre' : 'Add Genuine Physical Centre'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Centre Name *</label>
                    <input
                      type="text"
                      required
                      value={centreForm.name}
                      onChange={(e) => setCentreForm({ ...centreForm, name: e.target.value })}
                      placeholder="e.g. Bhawarkua Campus (HQ)"
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Phone *</label>
                    <input
                      type="text"
                      required
                      value={centreForm.phone}
                      onChange={(e) => setCentreForm({ ...centreForm, phone: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Full Street Address *</label>
                  <input
                    type="text"
                    required
                    value={centreForm.addressLine}
                    onChange={(e) => setCentreForm({ ...centreForm, addressLine: e.target.value })}
                    placeholder="Floor, Complex, Road, Area..."
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Landmark</label>
                    <input
                      type="text"
                      value={centreForm.landmark}
                      onChange={(e) => setCentreForm({ ...centreForm, landmark: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Pincode</label>
                    <input
                      type="text"
                      value={centreForm.pincode}
                      onChange={(e) => setCentreForm({ ...centreForm, pincode: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Timings</label>
                    <input
                      type="text"
                      value={centreForm.timings}
                      onChange={(e) => setCentreForm({ ...centreForm, timings: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Facilities (Comma-separated)</label>
                    <input
                      type="text"
                      value={centreForm.facilitiesText}
                      onChange={(e) => setCentreForm({ ...centreForm, facilitiesText: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Google Maps URL</label>
                    <input
                      type="text"
                      value={centreForm.mapUrl}
                      onChange={(e) => setCentreForm({ ...centreForm, mapUrl: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={centreForm.isHQ}
                        onChange={(e) => setCentreForm({ ...centreForm, isHQ: e.target.checked })}
                      />
                      <span>Headquarters / Flagship</span>
                    </label>
                    <select
                      value={centreForm.status}
                      onChange={(e) => setCentreForm({ ...centreForm, status: e.target.value as 'active' | 'inactive' })}
                      className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    {editingCentreId && (
                      <button
                        type="button"
                        onClick={() => setEditingCentreId(null)}
                        className="px-3 py-1.5 bg-slate-200 text-slate-700 text-xs font-bold rounded-lg"
                      >
                        Cancel Edit
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={savingCentre}
                      className="px-4 py-1.5 bg-[#00468E] text-white text-xs font-bold rounded-lg hover:bg-[#003870]"
                    >
                      {savingCentre ? 'Saving...' : editingCentreId ? 'Update Centre' : 'Save Centre'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

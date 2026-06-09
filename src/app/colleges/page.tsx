'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import CollegeCard from '@/components/search/CollegeCard';
import { useSavedColleges } from '@/context/SavedCollegesContext';
import { Search, Filter, SlidersHorizontal, RefreshCw, Layers } from 'lucide-react';

// Separate wrapper to satisfy Next.js useSearchParams client requirement
export default function SearchPage() {
  return (
    <Suspense fallback={<SearchPageSkeleton />}>
      <SearchPageContent />
    </Suspense>
  );
}

function SearchPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-pulse">
      <div className="h-10 w-48 bg-slate-200 rounded mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="h-96 bg-slate-200 rounded-2xl" />
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-72 bg-slate-200 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { savedIds } = useSavedColleges();

  // Load initial filter states from URL SearchParams
  const urlQ = searchParams.get('q') || '';
  const urlState = searchParams.get('state') || '';
  const urlType = searchParams.get('type') || '';
  const urlDegree = searchParams.get('degree') || '';
  const urlMaxFees = searchParams.get('maxFees') || '';
  const urlMinRating = searchParams.get('minRating') || '';
  const urlSort = searchParams.get('sort') || 'popularity';
  const urlSaved = searchParams.get('saved') === 'true';

  // State Management
  const [q, setQ] = useState(urlQ);
  const [debouncedQ, setDebouncedQ] = useState(urlQ);
  const [stateFilter, setStateFilter] = useState(urlState);
  const [typeFilter, setTypeFilter] = useState(urlType);
  const [degreeFilter, setDegreeFilter] = useState(urlDegree);
  const [maxFees, setMaxFees] = useState(urlMaxFees);
  const [minRating, setMinRating] = useState(urlMinRating);
  const [sort, setSort] = useState(urlSort);
  const [showSavedOnly, setShowSavedOnly] = useState(urlSaved);

  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalColleges, setTotalColleges] = useState(0);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Debounce search query input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQ(q);
    }, 400);
    return () => clearTimeout(handler);
  }, [q]);

  // Sync state with URL change (e.g. when back/forward is clicked)
  useEffect(() => {
    setQ(urlQ);
    setDebouncedQ(urlQ);
    setStateFilter(urlState);
    setTypeFilter(urlType);
    setDegreeFilter(urlDegree);
    setMaxFees(urlMaxFees);
    setMinRating(urlMinRating);
    setSort(urlSort);
    setShowSavedOnly(urlSaved);
  }, [urlQ, urlState, urlType, urlDegree, urlMaxFees, urlMinRating, urlSort, urlSaved]);

  // Fetch colleges whenever URL-synced filters trigger
  useEffect(() => {
    const fetchColleges = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (debouncedQ) query.set('q', debouncedQ);
        if (stateFilter) query.set('state', stateFilter);
        if (typeFilter) query.set('type', typeFilter);
        if (degreeFilter) query.set('degree', degreeFilter);
        if (maxFees) query.set('maxFees', maxFees);
        if (minRating) query.set('minRating', minRating);
        if (sort) query.set('sort', sort);
        
        // Handle bookmark filtering
        if (showSavedOnly) {
          query.set('saved', 'true');
          query.set('savedIds', savedIds.join(','));
        }

        query.set('page', page.toString());
        query.set('limit', '6');

        const res = await fetch(`/api/colleges?${query.toString()}`);
        if (!res.ok) throw new Error('API failed');
        const data = await res.json();
        
        if (page === 1) {
          setColleges(data.colleges);
        } else {
          setColleges((prev) => [...prev, ...data.colleges]);
        }
        setTotalPages(data.pagination.totalPages);
        setTotalColleges(data.pagination.total);
      } catch (err) {
        console.error('Failed to load colleges', err);
      } finally {
        setLoading(false);
      }
    };

    fetchColleges();
  }, [debouncedQ, stateFilter, typeFilter, degreeFilter, maxFees, minRating, sort, showSavedOnly, savedIds, page]);

  // Update URL SearchParams when filters change
  const updateUrl = (updates: Record<string, string | boolean | null>) => {
    const current = new URLSearchParams(searchParams.toString());
    
    // Always reset to page 1 on filter changes
    current.set('page', '1');
    setPage(1);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '' || value === false) {
        current.delete(key);
      } else {
        current.set(key, String(value));
      }
    });

    router.push(`${pathname}?${current.toString()}`);
  };

  const resetFilters = () => {
    setQ('');
    setStateFilter('');
    setTypeFilter('');
    setDegreeFilter('');
    setMaxFees('');
    setMinRating('');
    setSort('popularity');
    setShowSavedOnly(false);
    
    router.push(pathname);
  };

  // Helper values
  const states = ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Rajasthan', 'Gujarat'];
  const degrees = ['B.Tech', 'MBA', 'MBBS', 'B.E.'];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Header and Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {showSavedOnly ? 'Your Saved Colleges' : 'Discover Colleges'}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Search, filter, and choose from India's finest academic institutions.
          </p>
        </div>
        
        {/* Toggle Saved Only */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => updateUrl({ saved: !showSavedOnly })}
            className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-all shadow-sm ${
              showSavedOnly
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {showSavedOnly ? 'Show All Colleges' : 'Show Bookmarks Only'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Mobile Filters Toggle */}
        <div className="flex lg:hidden justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center gap-2 text-sm font-semibold text-slate-700"
          >
            <Filter className="h-4 w-4 text-indigo-600" />
            Filters {showMobileFilters ? 'Hide' : 'Show'}
          </button>
          <span className="text-xs font-medium text-slate-500">
            {totalColleges} Results
          </span>
        </div>

        {/* Sidebar Filters (Desktop Panel / Mobile Collapse) */}
        <aside
          className={`bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm lg:block ${
            showMobileFilters ? 'block' : 'hidden'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <h2 className="flex items-center gap-2 font-bold text-slate-900">
              <SlidersHorizontal className="h-4.5 w-4.5 text-indigo-600" />
              <span>Filters</span>
            </h2>
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <RefreshCw className="h-3 w-3" />
              Reset All
            </button>
          </div>

          <div className="space-y-6">
            
            {/* Keyword Search */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Search Keyword
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    updateUrl({ q: e.target.value });
                  }}
                  placeholder="e.g. IIT, Mumbai, Placement"
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-4 text-sm focus:border-indigo-500 focus:outline-none"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Location (State) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                State
              </label>
              <select
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  updateUrl({ state: e.target.value });
                }}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm bg-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="">All States</option>
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* College Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                College Type
              </label>
              <div className="flex gap-4 text-sm text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    checked={typeFilter === ''}
                    onChange={() => {
                      setTypeFilter('');
                      updateUrl({ type: null });
                    }}
                    className="accent-indigo-600"
                  />
                  <span>All</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    checked={typeFilter === 'Public'}
                    onChange={() => {
                      setTypeFilter('Public');
                      updateUrl({ type: 'Public' });
                    }}
                    className="accent-indigo-600"
                  />
                  <span>Public</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    checked={typeFilter === 'Private'}
                    onChange={() => {
                      setTypeFilter('Private');
                      updateUrl({ type: 'Private' });
                    }}
                    className="accent-indigo-600"
                  />
                  <span>Private</span>
                </label>
              </div>
            </div>

            {/* Degree Stream */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Degree Stream
              </label>
              <select
                value={degreeFilter}
                onChange={(e) => {
                  setDegreeFilter(e.target.value);
                  updateUrl({ degree: e.target.value });
                }}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm bg-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="">All Degrees</option>
                {degrees.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Max Fees slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Max Annual Fees
                </label>
                <span className="text-xs font-bold text-indigo-600">
                  {maxFees ? `₹${(parseFloat(maxFees) / 100000).toFixed(1)}L` : 'Unlimited'}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="2500000"
                step="50000"
                value={maxFees || '2500000'}
                onChange={(e) => {
                  const val = e.target.value;
                  setMaxFees(val === '2500000' ? '' : val);
                  updateUrl({ maxFees: val === '2500000' ? null : val });
                }}
                className="w-full accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>₹50K</span>
                <span>₹25L+</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Minimum Rating
              </label>
              <select
                value={minRating}
                onChange={(e) => {
                  setMinRating(e.target.value);
                  updateUrl({ minRating: e.target.value });
                }}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm bg-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="">Any Rating</option>
                <option value="4.5">4.5+ ★ Outstanding</option>
                <option value="4.0">4.0+ ★ Very Good</option>
                <option value="3.5">3.5+ ★ Good</option>
              </select>
            </div>

          </div>
        </aside>

        {/* Colleges Grid and Controls */}
        <section className="lg:col-span-3">
          
          {/* Controls: Summary and Sort */}
          <div className="flex items-center justify-between bg-white border border-slate-200/80 p-4 rounded-2xl mb-6 shadow-sm">
            <span className="text-sm font-semibold text-slate-600 hidden lg:inline">
              Found <strong className="text-indigo-600">{totalColleges}</strong> colleges
            </span>
            
            {/* Sort controls */}
            <div className="flex items-center gap-2 text-sm ml-auto">
              <span className="text-slate-500">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  updateUrl({ sort: e.target.value });
                }}
                className="font-bold text-slate-800 focus:outline-none border-b border-transparent hover:border-slate-300 pb-0.5 cursor-pointer bg-transparent"
              >
                <option value="popularity">Popularity (Rating)</option>
                <option value="rating_desc">Rating (High to Low)</option>
                <option value="fees_asc">Fees (Low to High)</option>
                <option value="fees_desc">Fees (High to Low)</option>
                <option value="nirf_asc">NIRF Rank (Ascending)</option>
              </select>
            </div>
          </div>

          {/* Cards Grid */}
          {colleges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {colleges.map((college) => (
                <CollegeCard key={college.id} college={college} />
              ))}
            </div>
          ) : (
            !loading && (
              <div className="flex flex-col items-center justify-center bg-white border border-dashed border-slate-350 rounded-2xl p-16 text-center">
                <Layers className="h-12 w-12 text-slate-300 mb-4" />
                <h3 className="text-lg font-bold text-slate-900">No colleges match your criteria</h3>
                <p className="mt-2 text-sm text-slate-500 max-w-xs">
                  Try adjusting your keywords, broadening filters, or checking your bookmarks.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-700 transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )
          )}

          {/* Shimmer loading skeletons */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 animate-pulse h-96">
                  <div className="h-44 w-full bg-slate-100 rounded-xl mb-4" />
                  <div className="h-5 bg-slate-200 rounded w-3/4 mb-3" />
                  <div className="h-4 bg-slate-100 rounded w-1/2 mb-5" />
                  <div className="grid grid-cols-2 gap-4 border-y border-slate-100 py-3 mb-4">
                    <div>
                      <div className="h-3 bg-slate-100 rounded w-1/2 mb-1" />
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                    </div>
                    <div>
                      <div className="h-3 bg-slate-100 rounded w-1/2 mb-1" />
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                    </div>
                  </div>
                  <div className="mt-auto flex justify-between">
                    <div className="h-8 bg-slate-100 rounded w-1/3" />
                    <div className="h-8 bg-slate-200 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Load More Button */}
          {!loading && page < totalPages && (
            <div className="mt-12 flex justify-center">
              <button
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded-lg border border-slate-300 bg-white px-8 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98]"
              >
                Load More Colleges
              </button>
            </div>
          )}

        </section>

      </div>
    </div>
  );
}

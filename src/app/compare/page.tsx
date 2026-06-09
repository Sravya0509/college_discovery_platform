'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCompare } from '@/context/CompareContext';
import { Star, MapPin, Landmark, Award, Calendar, DollarSign, Briefcase, Trash2, ArrowLeft, CheckCircle } from 'lucide-react';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  
  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [highlightDiff, setHighlightDiff] = useState(false);

  // Fetch full details of all compared colleges on mount/change
  useEffect(() => {
    if (compareList.length === 0) {
      setColleges([]);
      return;
    }

    const fetchAllDetails = async () => {
      setLoading(true);
      try {
        const promises = compareList.map((c) =>
          fetch(`/api/colleges/${c.id}`).then((res) => {
            if (!res.ok) throw new Error();
            return res.json();
          })
        );
        const results = await Promise.all(promises);
        setColleges(results);
      } catch (err) {
        console.error('Failed to load comparison profiles', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllDetails();
  }, [compareList]);

  if (compareList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center flex-grow p-12 text-center">
        <div className="rounded-full bg-slate-100 p-4 mb-4">
          <Trash2 className="h-10 w-10 text-slate-400" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">No colleges selected for comparison</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-sm">
          Please go back to the search page and select at least 2 colleges to compare their fees, placements, and ratings.
        </p>
        <Link
          href="/colleges"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-indigo-700 transition-colors"
        >
          Browse Colleges
        </Link>
      </div>
    );
  }

  // Helper function to find the "best" value in a list of colleges for highlighting
  const getBestIndex = (field: 'fees' | 'highestPackage' | 'medianPackage' | 'rating' | 'nirfRank') => {
    if (colleges.length < 2) return -1;
    
    let bestVal = field === 'fees' || field === 'nirfRank' ? Infinity : -Infinity;
    let bestIdx = -1;

    colleges.forEach((c, idx) => {
      let val = c[field];
      if (val === null || val === undefined) return;

      if (field === 'fees') {
        if (val < bestVal) {
          bestVal = val;
          bestIdx = idx;
        }
      } else if (field === 'nirfRank') {
        if (val < bestVal) {
          bestVal = val;
          bestIdx = idx;
        }
      } else {
        if (val > bestVal) {
          bestVal = val;
          bestIdx = idx;
        }
      }
    });

    return bestIdx;
  };

  const bestFeesIdx = getBestIndex('fees');
  const bestHighestPackageIdx = getBestIndex('highestPackage');
  const bestMedianPackageIdx = getBestIndex('medianPackage');
  const bestRatingIdx = getBestIndex('rating');
  const bestNirfIdx = getBestIndex('nirfRank');

  const formatCurrency = (val: number) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakhs`;
    return `₹${val.toLocaleString()}`;
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Link href="/colleges" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-indigo-650 mb-2 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to search
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Compare Colleges
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Compare side-by-side details of your chosen institutions.
          </p>
        </div>

        {/* Highlight differences toggle */}
        {colleges.length > 1 && (
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center cursor-pointer select-none text-sm font-semibold text-slate-700 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm hover:bg-slate-50 transition-colors">
              <input
                type="checkbox"
                checked={highlightDiff}
                onChange={() => setHighlightDiff(!highlightDiff)}
                className="h-4 w-4 text-indigo-600 rounded border-slate-300 mr-2 accent-indigo-600 cursor-pointer"
              />
              <span>Highlight Best Option</span>
            </label>
            <button
              onClick={clearCompare}
              className="inline-flex items-center justify-center rounded-xl bg-rose-50 border border-rose-100 hover:bg-rose-100/70 text-rose-600 text-sm font-semibold px-4 py-2 transition-colors"
            >
              Clear Comparison
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <CompareSkeleton />
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
              
              {/* Header row with Logo and Names */}
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <th className="w-64 p-6 font-bold text-slate-400 text-xs uppercase tracking-wider">Features</th>
                  {colleges.map((c, idx) => (
                    <th key={c.id} className="p-6 relative group">
                      <button
                        onClick={() => removeFromCompare(c.id)}
                        className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Remove from comparison"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="flex flex-col items-center text-center">
                        <img
                          src={c.logoImage}
                          alt={c.name}
                          className="h-16 w-16 rounded-xl object-cover bg-white border border-slate-150 p-0.5 shadow-sm mb-3"
                        />
                        <h3 className="font-extrabold text-slate-900 text-sm line-clamp-2 hover:text-indigo-600 transition-colors leading-tight">
                          <Link href={`/colleges/${c.slug}`}>{c.name}</Link>
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-0.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          <span>{c.city}, {c.state}</span>
                        </p>
                      </div>
                    </th>
                  ))}
                  {/* Fill empty slots in table header */}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <th key={idx} className="p-6 bg-slate-50/10 border-l border-slate-100">
                      <div className="flex flex-col items-center justify-center text-center text-slate-400 py-8">
                        <div className="h-12 w-12 rounded-full border border-dashed border-slate-350 flex items-center justify-center mb-2 text-lg">+</div>
                        <p className="text-xs font-semibold">Select another college</p>
                        <Link href="/colleges" className="text-[10px] text-indigo-600 hover:underline mt-1">
                          Browse List
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {/* 1. Basic Information Section */}
                <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-400 uppercase text-[10px] tracking-wider font-bold">
                  <td colSpan={4} className="py-2.5 px-6">Basic Profile</td>
                </tr>
                <tr className="border-b border-slate-100 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Established Year</td>
                  {colleges.map((c) => (
                    <td key={c.id} className="py-4 px-6 text-slate-800 font-semibold">{c.established}</td>
                  ))}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>
                <tr className="border-b border-slate-100 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Institute Type</td>
                  {colleges.map((c) => (
                    <td key={c.id} className="py-4 px-6 text-slate-800 font-semibold">{c.type}</td>
                  ))}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>
                <tr className="border-b border-slate-200 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">NIRF Ranking</td>
                  {colleges.map((c, idx) => {
                    const isBest = highlightDiff && idx === bestNirfIdx;
                    return (
                      <td key={c.id} className={`py-4 px-6 transition-all duration-300 ${isBest ? 'bg-emerald-50/70 text-emerald-800' : 'text-slate-800'}`}>
                        <span className="font-extrabold">{c.nirfRank ? `#${c.nirfRank}` : 'N/A'}</span>
                        {isBest && <span className="ml-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">Best</span>}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>

                {/* 2. Rating & Reviews Section */}
                <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-400 uppercase text-[10px] tracking-wider font-bold">
                  <td colSpan={4} className="py-2.5 px-6">Academics & Student Opinion</td>
                </tr>
                <tr className="border-b border-slate-200 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Student Rating</td>
                  {colleges.map((c, idx) => {
                    const isBest = highlightDiff && idx === bestRatingIdx;
                    return (
                      <td key={c.id} className={`py-4 px-6 transition-all duration-300 ${isBest ? 'bg-emerald-50/70 text-emerald-800' : 'text-slate-800'}`}>
                        <div className="flex items-center gap-1">
                          <span className="font-extrabold text-base">{c.rating}</span>
                          <Star className="h-4 w-4 fill-amber-500 text-amber-500 shrink-0" />
                          <span className="text-xs text-slate-400">({c.reviews?.length || 0})</span>
                          {isBest && <span className="ml-1 text-[10px] font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">Best</span>}
                        </div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>

                {/* 3. Cost & Courses Section */}
                <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-400 uppercase text-[10px] tracking-wider font-bold">
                  <td colSpan={4} className="py-2.5 px-6">Course Options & Fees</td>
                </tr>
                <tr className="border-b border-slate-100 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Average Annual Fees</td>
                  {colleges.map((c, idx) => {
                    const isBest = highlightDiff && idx === bestFeesIdx;
                    return (
                      <td key={c.id} className={`py-4 px-6 transition-all duration-300 ${isBest ? 'bg-emerald-50/70 text-emerald-800' : 'text-slate-800'}`}>
                        <span className="font-extrabold text-indigo-600">{formatCurrency(c.fees)}</span>
                        {isBest && <span className="ml-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">Lowest</span>}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>
                <tr className="border-b border-slate-200 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Degrees Offered</td>
                  {colleges.map((c) => (
                    <td key={c.id} className="py-4 px-6">
                      <div className="flex flex-wrap gap-1">
                        {Array.from(new Set(c.courses?.map((course: any) => course.degree) || [])).map((deg: any) => (
                          <span key={deg} className="inline-block bg-slate-100 text-slate-650 px-2 py-0.5 rounded text-[10px] font-bold">
                            {deg}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>

                {/* 4. Placement Section */}
                <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-400 uppercase text-[10px] tracking-wider font-bold">
                  <td colSpan={4} className="py-2.5 px-6">Placement Packages</td>
                </tr>
                <tr className="border-b border-slate-100 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Median Placement Package</td>
                  {colleges.map((c, idx) => {
                    const isBest = highlightDiff && idx === bestMedianPackageIdx;
                    return (
                      <td key={c.id} className={`py-4 px-6 transition-all duration-300 ${isBest ? 'bg-emerald-50/70 text-emerald-800' : 'text-slate-800'}`}>
                        <span className="font-extrabold text-emerald-600">₹{c.medianPackage} LPA</span>
                        {isBest && <span className="ml-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">Highest</span>}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>
                <tr className="border-b border-slate-100 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Highest Salary Package</td>
                  {colleges.map((c, idx) => {
                    const isBest = highlightDiff && idx === bestHighestPackageIdx;
                    return (
                      <td key={c.id} className={`py-4 px-6 transition-all duration-300 ${isBest ? 'bg-emerald-50/70 text-emerald-800' : 'text-slate-855'}`}>
                        <span className="font-extrabold text-purple-650">₹{c.highestPackage} LPA</span>
                        {isBest && <span className="ml-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">Highest</span>}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>
                <tr className="border-b border-slate-200 text-sm hover:bg-slate-50/35 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-500">Top Hiring Partners</td>
                  {colleges.map((c) => (
                    <td key={c.id} className="py-4 px-6">
                      <div className="flex flex-wrap gap-1 max-h-[120px] overflow-y-auto">
                        {c.topRecruiters?.split(',').map((rec: string, i: number) => (
                          <span key={i} className="inline-flex items-center gap-0.5 bg-slate-50 text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded text-[9px] font-bold">
                            <CheckCircle className="h-2.5 w-2.5 text-emerald-500 shrink-0" />
                            {rec.trim()}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-6 bg-slate-50/10 border-l border-slate-100" />
                  ))}
                </tr>

                {/* 5. Direct Link Row */}
                <tr className="text-sm">
                  <td className="py-6 px-6 font-bold text-slate-500 bg-slate-50/30">Actions</td>
                  {colleges.map((c) => (
                    <td key={c.id} className="py-6 px-6 bg-slate-50/30 text-center">
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                        <Link
                          href={`/colleges/${c.slug}`}
                          className="w-full rounded-lg bg-indigo-600 text-white font-semibold py-2 px-3 text-xs shadow hover:bg-indigo-700 transition-colors"
                        >
                          View Full Details
                        </Link>
                        <button
                          onClick={() => removeFromCompare(c.id)}
                          className="w-full rounded-lg border border-slate-200 bg-white text-slate-600 py-2 px-3 text-xs font-semibold hover:bg-rose-50 hover:text-rose-600 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                    <td key={idx} className="py-6 px-6 bg-slate-50/40 border-l border-slate-100" />
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}

function CompareSkeleton() {
  return (
    <div className="w-full bg-white border border-slate-200 rounded-2xl p-6 shadow animate-pulse">
      <div className="h-28 bg-slate-100 rounded-xl mb-6" />
      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid grid-cols-4 gap-4 py-3 border-b border-slate-100">
            <div className="h-4 bg-slate-200 rounded w-1/2" />
            <div className="h-4 bg-slate-150 rounded w-3/4" />
            <div className="h-4 bg-slate-150 rounded w-3/4" />
            <div className="h-4 bg-slate-150 rounded w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { useCompare } from '@/context/CompareContext';
import { X, Columns, Trash2 } from 'lucide-react';

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-[0_-8px_30px_rgb(0,0,0,0.06)] animate-in slide-in-from-bottom duration-300">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Info Header */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Columns className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Compare Colleges ({compareList.length} of 3)
              </h3>
              <p className="text-xs text-slate-500 hidden sm:block">
                Compare fees, placements, ratings, and locations side-by-side.
              </p>
            </div>
          </div>

          {/* College Cards Grid */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {compareList.map((college) => (
              <div
                key={college.id}
                className="flex items-center gap-2 rounded-lg border border-slate-150 bg-slate-50/50 p-2 text-xs pr-1 relative group hover:border-slate-300 transition-colors"
              >
                <img
                  src={college.logoImage}
                  alt={college.name}
                  className="h-8 w-8 rounded object-cover bg-white border border-slate-100"
                />
                <div className="max-w-[120px] sm:max-w-[150px]">
                  <p className="font-semibold text-slate-900 truncate" title={college.name}>
                    {college.name}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {college.location}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCompare(college.id)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
                  aria-label={`Remove ${college.name} from comparison`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            {/* Empty slots placeholders */}
            {Array.from({ length: 3 - compareList.length }).map((_, index) => (
              <div
                key={index}
                className="hidden sm:flex h-[46px] w-[180px] items-center justify-center rounded-lg border border-dashed border-slate-200 text-xs text-slate-400 bg-slate-50/20"
              >
                + Add College
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0">
            <button
              onClick={clearCompare}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50/50 rounded-lg transition-colors"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </button>
            <Link
              href="/compare"
              className="flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-indigo-100 hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-center"
            >
              Compare Now
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

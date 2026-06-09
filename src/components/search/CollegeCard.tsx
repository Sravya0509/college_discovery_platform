'use client';

import React from 'react';
import Link from 'next/link';
import { useCompare } from '@/context/CompareContext';
import { useSavedColleges } from '@/context/SavedCollegesContext';
import { Star, Heart, MapPin, Landmark, Award, BookOpen } from 'lucide-react';

export interface CollegeCardProps {
  college: {
    id: string;
    name: string;
    slug: string;
    location: string;
    state: string;
    city: string;
    fees: number;
    rating: number;
    type: string;
    established: number;
    nirfRank: number | null;
    bannerImage: string;
    logoImage: string;
    medianPackage: number;
    highestPackage: number;
  };
}

export default function CollegeCard({ college }: CollegeCardProps) {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { toggleSave, isSaved } = useSavedColleges();

  const inCompare = isInCompare(college.id);
  const saved = isSaved(college.id);

  const handleCompareChange = () => {
    if (inCompare) {
      removeFromCompare(college.id);
    } else {
      addToCompare({
        id: college.id,
        name: college.name,
        logoImage: college.logoImage,
        location: college.location,
        fees: college.fees,
        rating: college.rating,
        highestPackage: college.highestPackage,
        medianPackage: college.medianPackage,
      });
    }
  };

  const formatCurrency = (val: number) => {
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakhs`;
    }
    return `₹${val.toLocaleString()}`;
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_12px_24px_rgba(0,0,0,0.04)]">
      
      {/* Banner & Floating Actions */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={college.bannerImage}
          alt={college.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Save Toggle */}
        <button
          onClick={() => toggleSave(college.id)}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-500 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:text-rose-600 hover:scale-105 active:scale-95"
          title={saved ? 'Remove from Saved' : 'Save College'}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`} />
        </button>

        {/* Established & Type Tag */}
        <span className="absolute left-3 top-3 rounded-lg bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
          Estd. {college.established} | {college.type}
        </span>

        {/* NIRF Rank Tag */}
        {college.nirfRank && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md bg-indigo-600/90 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
            <Award className="h-3 w-3" />
            <span>NIRF #{college.nirfRank}</span>
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-md bg-amber-500/95 px-2.5 py-0.5 text-xs font-bold text-white shadow-sm backdrop-blur-sm">
          <span>{college.rating}</span>
          <Star className="h-3 w-3 fill-white text-white" />
        </div>
      </div>

      {/* College Info */}
      <div className="flex flex-1 flex-col p-5">
        
        {/* Name and Location */}
        <div className="flex gap-3 items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <Link href={`/colleges/${college.slug}`} className="block">
              <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-base line-clamp-1 hover:underline">
                {college.name}
              </h3>
            </Link>
            <p className="flex items-center gap-1 mt-1 text-xs text-slate-500">
              <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
              <span className="truncate">{college.location}</span>
            </p>
          </div>
          <img
            src={college.logoImage}
            alt={`${college.name} logo`}
            className="h-10 w-10 shrink-0 rounded-lg object-cover bg-white border border-slate-100 p-0.5"
          />
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 my-4 py-3 border-y border-slate-100 text-xs">
          <div>
            <span className="block text-slate-400 text-[10px] uppercase font-medium">Avg Annual Fees</span>
            <span className="font-bold text-slate-900 mt-0.5 block">{formatCurrency(college.fees)}</span>
          </div>
          <div>
            <span className="block text-slate-400 text-[10px] uppercase font-medium">Median Placement</span>
            <span className="font-bold text-emerald-600 mt-0.5 block">₹{college.medianPackage} LPA</span>
          </div>
        </div>

        {/* Compare & View Actions */}
        <div className="mt-auto pt-2 flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-600 select-none">
            <input
              type="checkbox"
              checked={inCompare}
              onChange={handleCompareChange}
              className="h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 accent-indigo-600"
            />
            <span>Add to Compare</span>
          </label>

          <Link
            href={`/colleges/${college.slug}`}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
          >
            View Details
          </Link>
        </div>

      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCompare } from '@/context/CompareContext';
import { useSavedColleges } from '@/context/SavedCollegesContext';
import { GraduationCap, BarChart2, Search, Heart, Columns } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { compareList } = useCompare();
  const { savedIds } = useSavedColleges();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600 transition-colors hover:text-indigo-700">
          <GraduationCap className="h-7 w-7" />
          <span>PathFinder</span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link
            href="/colleges"
            className={`flex items-center gap-1.5 transition-colors hover:text-indigo-600 ${
              isActive('/colleges') ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            <Search className="h-4 w-4" />
            Find Colleges
          </Link>
          <Link
            href="/compare"
            className={`flex items-center gap-1.5 transition-colors hover:text-indigo-600 relative ${
              isActive('/compare') ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            <Columns className="h-4 w-4" />
            Compare
            {compareList.length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white animate-pulse">
                {compareList.length}
              </span>
            )}
          </Link>
          <Link
            href="/predictor"
            className={`flex items-center gap-1.5 transition-colors hover:text-indigo-600 ${
              isActive('/predictor') ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            <BarChart2 className="h-4 w-4" />
            Predictor Tool
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/colleges?saved=true"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-rose-600"
            title="Saved Colleges"
          >
            <Heart className={`h-5 w-5 ${savedIds.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`} />
            <span className="hidden sm:inline">Saved</span>
            {savedIds.length > 0 && (
              <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-xs font-semibold text-rose-600">
                {savedIds.length}
              </span>
            )}
          </Link>

          <Link
            href="/predictor"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-indigo-100 hover:scale-[1.02] active:scale-[0.98]"
          >
            Check Admission
          </Link>
        </div>
      </div>
    </header>
  );
}

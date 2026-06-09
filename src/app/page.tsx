'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  GraduationCap, Search, Columns, BarChart2, Star, 
  MapPin, Landmark, ArrowRight, ShieldCheck, HelpCircle, Users 
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/colleges?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/colleges');
    }
  };

  const featured = [
    {
      name: 'Indian Institute of Technology Bombay',
      slug: 'iit-bombay',
      location: 'Mumbai, Maharashtra',
      logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=80',
      banner: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop&q=80',
      fees: '₹2.20L / year',
      package: '₹21.8 LPA',
      rating: 4.8,
    },
    {
      name: 'Indian Institute of Management Ahmedabad',
      slug: 'iim-ahmedabad',
      location: 'Ahmedabad, Gujarat',
      logo: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=120&auto=format&fit=crop&q=80',
      banner: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?w=600&auto=format&fit=crop&q=80',
      fees: '₹12.50L / year',
      package: '₹31.5 LPA',
      rating: 4.9,
    },
    {
      name: 'Birla Institute of Technology and Science, Pilani',
      slug: 'bits-pilani',
      location: 'Pilani, Rajasthan',
      logo: 'https://images.unsplash.com/photo-1560780552-ba54683cb263?w=120&auto=format&fit=crop&q=80',
      banner: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80',
      fees: '₹5.40L / year',
      package: '₹18.0 LPA',
      rating: 4.6,
    },
  ];

  return (
    <div className="flex-grow">
      
      {/* 1. Hero Search Section */}
      <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32 text-white">
        
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/60 via-slate-950 to-slate-950" />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 h-[300px] w-[300px] rounded-full bg-indigo-650/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-[350px] w-[350px] rounded-full bg-emerald-650/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <GraduationCap className="h-14 w-14 text-indigo-400 mx-auto mb-6 animate-bounce" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Find Your Future, <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-indigo-200 to-emerald-400 bg-clip-text text-transparent">
              One College at a Time
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover premier engineering, management, and medical institutes in India. 
            Evaluate courses, compare placements, and predict your admission probability.
          </p>

          {/* Quick Search Form */}
          <form onSubmit={handleSearchSubmit} className="mt-10 max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by college name, city, location, or stream..."
                className="w-full rounded-xl bg-white/10 px-5 py-4 pl-12 text-base text-white placeholder-slate-400 border border-slate-700/50 focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all backdrop-blur-md"
              />
              <Search className="absolute left-4 top-4.5 h-5 w-5 text-slate-400" />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-8 py-4 font-bold text-white shadow-lg transition-all hover:bg-indigo-750 hover:scale-[1.02] active:scale-[0.98] shrink-0"
            >
              Search Colleges
            </button>
          </form>

          {/* Quick Links / stats */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <span className="font-semibold">Popular:</span>
            <Link href="/colleges?q=IIT" className="hover:text-white transition-colors underline decoration-slate-600 underline-offset-4">IITs</Link>
            <span className="text-slate-700">•</span>
            <Link href="/colleges?q=IIM" className="hover:text-white transition-colors underline decoration-slate-600 underline-offset-4">IIMs</Link>
            <span className="text-slate-700">•</span>
            <Link href="/colleges?degree=MBBS" className="hover:text-white transition-colors underline decoration-slate-600 underline-offset-4">MBBS Colleges</Link>
            <span className="text-slate-700">•</span>
            <Link href="/colleges?type=Private" className="hover:text-white transition-colors underline decoration-slate-600 underline-offset-4">Private Universities</Link>
          </div>
        </div>
      </section>

      {/* 2. Core Features Grid Section */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Why Students Choose PathFinder
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              We provide tools and data-driven insights to make your college choice objective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm transition-all hover:border-indigo-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-6">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Smart Searching</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Filter colleges dynamically by state, maximum fees, courses offered, NIRF ranking, and average ratings to pinpoint your ideal candidates.
              </p>
              <Link href="/colleges" className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-indigo-650 hover:underline">
                Find Colleges <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm transition-all hover:border-indigo-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-6">
                <Columns className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Side-by-Side Comparison</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Compare fees, course intakes, placement percentages, packages, and student feedback directly across up to 3 colleges simultaneously.
              </p>
              <Link href="/compare" className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-indigo-650 hover:underline">
                Compare Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm transition-all hover:border-indigo-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-6">
                <BarChart2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Admission Predictor</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Enter your entrance exam score (JEE, NEET, CAT, BITSAT) to discover matching cutoffs and map out your realistic admission odds.
              </p>
              <Link href="/predictor" className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-indigo-650 hover:underline">
                Try Predictor <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Featured Colleges Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Featured Institutes
              </h2>
              <p className="text-sm text-slate-500 mt-2">
                Take a closer look at India's highest-ranked colleges.
              </p>
            </div>
            <Link href="/colleges" className="inline-flex items-center gap-1 text-sm font-bold text-indigo-600 hover:underline shrink-0">
              View All Colleges <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((f, i) => (
              <div key={i} className="group flex flex-col rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                  <img src={f.banner} alt={f.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-amber-500 px-2 py-0.5 rounded text-xs font-bold text-white">
                    {f.rating} <Star className="h-3 w-3 fill-white text-white" />
                  </span>
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{f.name}</h3>
                    <p className="flex items-center gap-0.5 text-xs text-slate-400 mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{f.location}</span>
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 my-4 py-3 border-y border-slate-100 text-xs">
                    <div>
                      <span className="block text-slate-400 uppercase font-medium text-[9px]">Avg Annual Fees</span>
                      <strong className="block text-slate-800 font-bold mt-0.5">{f.fees}</strong>
                    </div>
                    <div>
                      <span className="block text-slate-400 uppercase font-medium text-[9px]">Median Package</span>
                      <strong className="block text-emerald-600 font-bold mt-0.5">{f.package}</strong>
                    </div>
                  </div>
                  <Link href={`/colleges/${f.slug}`} className="w-full text-center py-2 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-xs font-bold text-indigo-700 transition-all block">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA Section */}
      <section className="bg-indigo-900 py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/40" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold sm:text-4xl tracking-tight leading-tight">
            Ready to Check Your Admission Probability?
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Enter your entrance exam details and rank to see safe, target, and reach colleges.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/predictor"
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-3 font-bold text-sm text-white shadow transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Prediction
            </Link>
            <Link
              href="/colleges"
              className="rounded-xl border border-white/30 bg-white/5 hover:bg-white/10 px-6 py-3 font-bold text-sm text-white transition-all hover:scale-[1.02]"
            >
              Explore Colleges
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

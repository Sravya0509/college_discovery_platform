'use client';

import React, { useState, useEffect, use } from 'react';
import { useCompare } from '@/context/CompareContext';
import { useSavedColleges } from '@/context/SavedCollegesContext';
import { 
  Star, Heart, MapPin, Landmark, Award, Calendar, DollarSign, Briefcase, 
  ChevronRight, BookOpen, MessageSquare, ThumbsUp, Send, CheckCircle 
} from 'lucide-react';

interface Course {
  id: string;
  name: string;
  degree: string;
  duration: string;
  fees: number;
  seats: number;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface Cutoff {
  id: string;
  exam: string;
  branch: string;
  category: string;
  quota: string;
  gender: string;
  cutoffRank: number;
  year: number;
}

interface College {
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
  overview: string;
  medianPackage: number;
  highestPackage: number;
  topRecruiters: string;
  courses: Course[];
  reviews: Review[];
  cutoffs: Cutoff[];
}

export default function CollegeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const collegeIdOrSlug = resolvedParams.id;

  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { toggleSave, isSaved } = useSavedColleges();

  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'placements' | 'reviews'>('overview');

  // Review Form State
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load College Detail
  useEffect(() => {
    const fetchCollegeDetail = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/colleges/${collegeIdOrSlug}`);
        if (!res.ok) {
          if (res.status === 404) throw new Error('College not found');
          throw new Error('Failed to load data');
        }
        const data = await res.json();
        setCollege(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCollegeDetail();
  }, [collegeIdOrSlug]);

  if (loading) return <CollegeDetailSkeleton />;
  if (error || !college) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
        <h2 className="text-xl font-bold text-slate-800">Something went wrong</h2>
        <p className="text-sm text-slate-500 mt-2">{error || 'College not found'}</p>
        <a href="/colleges" className="mt-4 text-indigo-600 font-bold hover:underline">
          Return to search page
        </a>
      </div>
    );
  }

  const inCompare = isInCompare(college.id);
  const saved = isSaved(college.id);

  const handleCompareClick = () => {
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

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;

    setSubmitLoading(true);
    setSubmitSuccess(false);

    try {
      const res = await fetch(`/api/colleges/${college.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: reviewAuthor,
          rating: reviewRating,
          comment: reviewComment,
        }),
      });

      if (!res.ok) throw new Error('Failed to submit review');
      const data = await res.json();

      // Update local college object with new review and rating
      setCollege((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          rating: data.newAverageRating,
          reviews: [data.review, ...prev.reviews],
        };
      });

      setReviewAuthor('');
      setReviewComment('');
      setReviewRating(5);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (err) {
      alert('Could not submit review. Please try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const formatCurrency = (val: number) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakhs`;
    return `₹${val.toLocaleString()}`;
  };

  return (
    <div className="flex-grow pb-16">
      
      {/* 1. Hero Banner Section */}
      <div className="relative h-64 md:h-80 w-full bg-slate-900 overflow-hidden">
        <img
          src={college.bannerImage}
          alt={college.name}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
      </div>

      {/* 2. College Profile Info Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 md:-mt-32 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          
          {/* Logo & Text info */}
          <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
            <img
              src={college.logoImage}
              alt={`${college.name} logo`}
              className="h-24 w-24 sm:h-32 sm:w-32 rounded-2xl object-cover bg-white border-4 border-white shadow-md p-1"
            />
            <div className="text-white md:mb-2">
              <span className="inline-flex items-center rounded bg-indigo-500/90 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm mb-2">
                {college.type} Institute
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight drop-shadow-sm text-slate-900 sm:text-white">
                {college.name}
              </h1>
              <p className="flex items-center gap-1 mt-1 text-sm text-slate-600 sm:text-slate-200">
                <MapPin className="h-4 w-4 text-slate-400 sm:text-slate-300" />
                <span>{college.location}</span>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 md:mb-2">
            <button
              onClick={handleCompareClick}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all shadow-sm active:scale-95 ${
                inCompare
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{inCompare ? 'Compared' : 'Add to Compare'}</span>
            </button>

            <button
              onClick={() => toggleSave(college.id)}
              className={`inline-flex items-center justify-center rounded-lg p-2.5 transition-all shadow-sm border active:scale-95 ${
                saved
                  ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100'
                  : 'bg-white border-slate-200 text-slate-500 hover:text-slate-700'
              }`}
              title={saved ? 'Unsave College' : 'Save College'}
            >
              <Heart className={`h-5 w-5 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>

        </div>

        {/* 3. High-level Statistics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-8">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
            <DollarSign className="h-5 w-5 text-indigo-500 mx-auto mb-1" />
            <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">Avg Fees</span>
            <span className="block text-base font-extrabold text-slate-900 mt-1">{formatCurrency(college.fees)}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
            <Briefcase className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
            <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">Median Package</span>
            <span className="block text-base font-extrabold text-emerald-600 mt-1">₹{college.medianPackage} LPA</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
            <Briefcase className="h-5 w-5 text-purple-500 mx-auto mb-1" />
            <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">Highest Package</span>
            <span className="block text-base font-extrabold text-purple-600 mt-1">₹{college.highestPackage} LPA</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
            <Award className="h-5 w-5 text-indigo-500 mx-auto mb-1" />
            <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">NIRF Rank</span>
            <span className="block text-base font-extrabold text-indigo-600 mt-1">{college.nirfRank ? `#${college.nirfRank}` : 'N/A'}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm col-span-2 md:col-span-1 text-center flex items-center justify-center gap-3 md:flex-col md:gap-0">
            <div className="flex items-center justify-center gap-1 text-amber-500">
              <span className="text-xl font-black">{college.rating}</span>
              <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
            </div>
            <div className="text-left md:text-center">
              <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">Reviews</span>
              <span className="text-xs font-semibold text-slate-500">{college.reviews.length} Student Reviews</span>
            </div>
          </div>
        </div>

        {/* 4. Tab Navigation Strip */}
        <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none mb-8 bg-white rounded-xl shadow-sm border p-1.5 sticky top-16 z-30">
          {(['overview', 'courses', 'placements', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 min-w-[100px] text-center py-2.5 rounded-lg text-sm font-bold transition-all capitalize ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {tab === 'courses' ? 'Courses & Fees' : tab}
            </button>
          ))}
        </div>

        {/* 5. Tab Content Panel */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 shadow-sm">
          
          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-3">About the Institute</h2>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{college.overview}</p>
              </div>

              <hr className="border-slate-100" />

              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-4">Key Facts</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-indigo-500 shrink-0" />
                    <div>
                      <span className="block text-xs text-slate-400 font-semibold uppercase">Established</span>
                      <span className="font-bold text-slate-800">{college.established}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Landmark className="h-5 w-5 text-indigo-500 shrink-0" />
                    <div>
                      <span className="block text-xs text-slate-400 font-semibold uppercase">Institute Type</span>
                      <span className="font-bold text-slate-800">{college.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-indigo-500 shrink-0" />
                    <div>
                      <span className="block text-xs text-slate-400 font-semibold uppercase">Location</span>
                      <span className="font-bold text-slate-800">{college.city}, {college.state}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* COURSES PANEL */}
          {activeTab === 'courses' && (
            <div className="animate-in fade-in duration-200">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Offered Courses & Fees</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] tracking-wider font-bold bg-slate-50/50">
                      <th className="py-3 px-4">Course Name</th>
                      <th className="py-3 px-4">Degree</th>
                      <th className="py-3 px-4">Duration</th>
                      <th className="py-3 px-4">Seats</th>
                      <th className="py-3 px-4 text-right">Annual Fees</th>
                    </tr>
                  </thead>
                  <tbody>
                    {college.courses.map((course) => (
                      <tr key={course.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-800">{course.name}</td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                            {course.degree}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{course.duration}</td>
                        <td className="py-3.5 px-4 text-slate-600 font-medium">{course.seats}</td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-indigo-600">
                          {formatCurrency(course.fees)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PLACEMENTS PANEL */}
          {activeTab === 'placements' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-4">Placement Statistics</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="border border-slate-150 p-6 rounded-2xl bg-slate-50/20 text-center">
                    <span className="block text-sm font-semibold text-slate-500">Highest Salary Package</span>
                    <strong className="block text-3xl font-black text-purple-600 mt-2">₹{college.highestPackage} LPA</strong>
                  </div>
                  <div className="border border-slate-150 p-6 rounded-2xl bg-slate-50/20 text-center">
                    <span className="block text-sm font-semibold text-slate-500">Average/Median Salary Package</span>
                    <strong className="block text-3xl font-black text-emerald-600 mt-2">₹{college.medianPackage} LPA</strong>
                  </div>
                </div>
              </div>

              <hr className="border-slate-100" />

              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-4">Top Hiring Companies</h2>
                <div className="flex flex-wrap gap-2">
                  {college.topRecruiters.split(',').map((recruiter, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm"
                    >
                      <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                      {recruiter.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* REVIEWS PANEL */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-200">
              
              {/* Left Column: Form to post review */}
              <div className="lg:col-span-1 border border-slate-200 rounded-2xl p-5 bg-slate-50/20 self-start">
                <h3 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <MessageSquare className="h-5 w-5 text-indigo-500" />
                  <span>Write a Review</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Share your experience at this college to help other students choose.
                </p>

                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  
                  {/* Rating Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Rating (Stars)</label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="text-slate-300 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`h-7 w-7 ${
                              star <= reviewRating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Author Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="e.g. Priyan Singh"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  {/* Comment input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">Review Comment</label>
                    <textarea
                      required
                      rows={4}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Discuss academics, hostel life, coding clubs, placements, etc."
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitLoading}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2.5 text-sm font-bold text-white shadow hover:bg-indigo-700 transition-colors disabled:opacity-50"
                  >
                    {submitLoading ? 'Submitting...' : 'Post Review'}
                    <Send className="h-3.5 w-3.5" />
                  </button>

                  {submitSuccess && (
                    <p className="text-xs text-emerald-600 font-semibold text-center mt-2">
                      Review posted successfully and aggregate score updated!
                    </p>
                  )}

                </form>
              </div>

              {/* Right Column: Reviews list */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
                  Student Feedback ({college.reviews.length})
                </h3>

                {college.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {college.reviews.map((rev) => (
                      <div key={rev.id} className="border border-slate-150 p-5 rounded-2xl hover:border-slate-350 transition-colors">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <strong className="block font-bold text-slate-900 text-sm">{rev.author}</strong>
                            <span className="block text-[10px] text-slate-400 mt-0.5">
                              {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>

                          {/* Review Stars */}
                          <div className="flex items-center gap-0.5 bg-amber-50 px-2.5 py-0.5 rounded-lg border border-amber-100 text-amber-600 text-xs font-bold shrink-0">
                            <span>{rev.rating}</span>
                            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          </div>
                        </div>

                        <p className="text-slate-600 text-sm mt-3.5 leading-relaxed">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 border border-dashed border-slate-300 rounded-2xl text-slate-400">
                    <p className="text-sm">No reviews yet. Be the first to review this college!</p>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

function CollegeDetailSkeleton() {
  return (
    <div className="w-full pb-16 animate-pulse">
      <div className="h-64 md:h-80 bg-slate-200" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 md:-mt-32 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
            <div className="h-24 w-24 sm:h-32 sm:w-32 bg-slate-300 rounded-2xl" />
            <div>
              <div className="h-5 bg-slate-300 rounded w-24 mb-2" />
              <div className="h-8 bg-slate-300 rounded w-64" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-20 bg-slate-200 rounded-xl" />
          ))}
        </div>
        <div className="h-12 bg-slate-200 rounded-xl mb-8" />
        <div className="h-96 bg-slate-200 rounded-2xl" />
      </div>
    </div>
  );
}

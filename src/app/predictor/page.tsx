'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCompare } from '@/context/CompareContext';
import { 
  BarChart2, HelpCircle, MapPin, Landmark, Award, Star, 
  Sparkles, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, RefreshCw 
} from 'lucide-react';

interface Recommendation {
  id: string;
  branch: string;
  cutoffRank: number;
  quota: string;
  year: number;
  chance: 'High' | 'Medium' | 'Low';
  probability: number;
  college: {
    id: string;
    name: string;
    slug: string;
    location: string;
    fees: number;
    rating: number;
    logoImage: string;
    medianPackage: number;
    highestPackage: number;
  };
}

export default function PredictorPage() {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  // Wizard Step State
  const [step, setStep] = useState(1);

  // Form Fields
  const [exam, setExam] = useState('JEE Main');
  const [rankInput, setRankInput] = useState('');
  const [catPercentileInput, setCatPercentileInput] = useState(''); // for CAT only
  const [category, setCategory] = useState('General');
  const [homeState, setHomeState] = useState('');
  const [preferredBranch, setPreferredBranch] = useState('');

  // Results State
  const [results, setResults] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const states = ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Rajasthan', 'Gujarat', 'Uttar Pradesh', 'West Bengal', 'Andhra Pradesh', 'Telangana'];
  const categories = ['General', 'OBC', 'SC', 'ST'];
  const exams = ['JEE Main', 'JEE Advanced', 'NEET', 'CAT', 'MET', 'BITSAT'];

  const handleNextStep = () => {
    if (exam === 'CAT') {
      const perc = parseFloat(catPercentileInput);
      if (isNaN(perc) || perc < 0 || perc > 100) {
        alert('Please enter a valid CAT percentile between 0 and 100.');
        return;
      }
    } else {
      const rk = parseInt(rankInput, 10);
      if (isNaN(rk) || rk <= 0) {
        alert('Please enter a valid rank (positive number).');
        return;
      }
    }
    setStep(2);
  };

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setHasSearched(true);

    try {
      // Calculate normalized rank/score for the API
      let normalizedRank = 0;
      if (exam === 'CAT') {
        // CAT percentile multiplied by 100
        normalizedRank = Math.round(parseFloat(catPercentileInput) * 100);
      } else {
        normalizedRank = parseInt(rankInput, 10);
      }

      const params = new URLSearchParams({
        exam,
        rank: normalizedRank.toString(),
        category,
        state: homeState,
        branch: preferredBranch,
      });

      const res = await fetch(`/api/predictor?${params.toString()}`);
      if (!res.ok) throw new Error('API query failed');
      const data = await res.json();
      setResults(data.recommendations);
    } catch (err) {
      console.error('Failed to run predictions', err);
      alert('Could not run prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setRankInput('');
    setCatPercentileInput('');
    setHomeState('');
    setPreferredBranch('');
    setResults([]);
    setHasSearched(false);
  };

  const formatCurrency = (val: number) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakhs`;
    return `₹${val.toLocaleString()}`;
  };

  // Grouped Recommendations
  const safeColleges = results.filter((r) => r.chance === 'High');
  const targetColleges = results.filter((r) => r.chance === 'Medium');
  const reachColleges = results.filter((r) => r.chance === 'Low');

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-grow flex flex-col justify-center">
      
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full mb-3">
          <Sparkles className="h-3.5 w-3.5" />
          Powered by Historic Cutoffs
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          College Admission Predictor
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Input your entrance exam rank/score to instantly find matching colleges and calculate your probability of admission.
        </p>
      </div>

      {!hasSearched ? (
        
        // WIZARD FORM PANEL
        <div className="max-w-2xl mx-auto w-full bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
          
          {/* Progress Indicators */}
          <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                step === 1 ? 'bg-indigo-650 text-white' : 'bg-indigo-100 text-indigo-700'
              }`}>
                1
              </span>
              <span className="text-sm font-bold text-slate-950">Exam & Score</span>
            </div>
            <div className="h-px bg-slate-200 flex-grow mx-4" />
            <div className="flex items-center gap-3">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                step === 2 ? 'bg-indigo-650 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                2
              </span>
              <span className={`text-sm font-semibold ${step === 2 ? 'text-slate-950 font-bold' : 'text-slate-400'}`}>
                Quota & Stream
              </span>
            </div>
          </div>

          <form onSubmit={handlePredict} className="space-y-6">
            
            {/* STEP 1: Exam & Score */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                {/* Choose Exam */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Select Entrance Exam
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {exams.map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => setExam(ex)}
                        className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all ${
                          exam === ex
                            ? 'bg-indigo-50 border-indigo-550 text-indigo-700'
                            : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                        }`}
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Score Input */}
                {exam === 'CAT' ? (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      CAT Percentile
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={catPercentileInput}
                      onChange={(e) => setCatPercentileInput(e.target.value)}
                      placeholder="e.g. 98.75"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                    <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
                      <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                      Enter your total CAT Percentile (e.g. 99.5)
                    </p>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Your Closing Rank / Score
                    </label>
                    <input
                      type="number"
                      required
                      value={rankInput}
                      onChange={(e) => setRankInput(e.target.value)}
                      placeholder={exam === 'BITSAT' ? 'e.g. 310 (Score)' : 'e.g. 4500 (Rank)'}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                    <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
                      <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                      {exam === 'BITSAT' 
                        ? 'Enter BITSAT Score out of 390' 
                        : 'Enter your overall category rank (1-indexed)'}
                    </p>
                  </div>
                )}

                {/* Next Button */}
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow hover:bg-indigo-700 transition-colors"
                >
                  <span>Continue to Quotas</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* STEP 2: Quota & Details */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                
                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Reservation Category
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                          category === cat
                            ? 'bg-indigo-50 border-indigo-550 text-indigo-700'
                            : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Home State Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Home State (For State Quota)
                  </label>
                  <select
                    value={homeState}
                    required
                    onChange={(e) => setHomeState(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="">Select your Home State</option>
                    {states.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                  <p className="text-[11px] text-slate-400 mt-1.5">
                    IITs, NITs, and DTU give preferential cutoffs (Home State Quota) to local candidates.
                  </p>
                </div>

                {/* Preferred Stream */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Preferred Branch / Stream (Optional)
                  </label>
                  <input
                    type="text"
                    value={preferredBranch}
                    onChange={(e) => setPreferredBranch(e.target.value)}
                    placeholder="e.g. Computer Science, Mechanical"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-slate-250 bg-white py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  
                  <button
                    type="submit"
                    className="flex-grow flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow hover:bg-indigo-700 transition-colors"
                  >
                    <span>Check Matches</span>
                    <Sparkles className="h-4 w-4" />
                  </button>
                </div>

              </div>
            )}

          </form>
        </div>
      ) : (
        
        // RESULTS PANEL
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Top Panel Summary */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Prediction Summary</p>
              <h2 className="text-lg font-extrabold text-slate-900 mt-1">
                Exam: <span className="text-indigo-600">{exam}</span> | Rank/Score: <span className="text-indigo-600">{exam === 'CAT' ? catPercentileInput + '%' : rankInput}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Category: {category} | Home State: {homeState || 'None'}
              </p>
            </div>

            <div className="flex gap-3 shrink-0">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 px-4 py-2.5 text-sm font-bold hover:bg-slate-50 transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                Start Over
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl">
              <div className="inline-block animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full mb-3" />
              <p className="text-slate-500 text-sm">Evaluating historic cutoffs and calculating admission probabilities...</p>
            </div>
          ) : results.length > 0 ? (
            
            <div className="grid grid-cols-1 gap-8">
              
              {/* High Probability / Safe Choices */}
              {safeColleges.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-bold text-emerald-800 uppercase tracking-wider mb-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    Safe Choices (High Probability admission)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {safeColleges.map((rec) => (
                      <PredictorResultCard key={rec.id} rec={rec} addToCompare={addToCompare} removeFromCompare={removeFromCompare} isInCompare={isInCompare} formatCurrency={formatCurrency} />
                    ))}
                  </div>
                </div>
              )}

              {/* Medium Probability / Target Choices */}
              {targetColleges.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-bold text-amber-800 uppercase tracking-wider mb-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    Target Choices (Moderate Probability admission)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {targetColleges.map((rec) => (
                      <PredictorResultCard key={rec.id} rec={rec} addToCompare={addToCompare} removeFromCompare={removeFromCompare} isInCompare={isInCompare} formatCurrency={formatCurrency} />
                    ))}
                  </div>
                </div>
              )}

              {/* Low Probability / Reach Choices */}
              {reachColleges.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-650 uppercase tracking-wider mb-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-505 bg-rose-500" />
                    Reach Choices (Low Probability/Spot Round admission)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {reachColleges.map((rec) => (
                      <PredictorResultCard key={rec.id} rec={rec} addToCompare={addToCompare} removeFromCompare={removeFromCompare} isInCompare={isInCompare} formatCurrency={formatCurrency} />
                    ))}
                  </div>
                </div>
              )}

            </div>

          ) : (
            <div className="flex flex-col items-center justify-center bg-white border border-slate-200 rounded-3xl p-16 text-center shadow-sm">
              <AlertCircle className="h-12 w-12 text-slate-350 mb-4" />
              <h3 className="text-lg font-bold text-slate-900">No colleges matched your inputs</h3>
              <p className="mt-2 text-sm text-slate-500 max-w-xs mx-auto">
                Your rank/score is unfortunately higher than the historical closing cutoffs of the institutes in our system. Try entering a different score or category.
              </p>
              <button
                onClick={handleReset}
                className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

        </div>

      )}

    </div>
  );
}

interface PredictorResultCardProps {
  rec: Recommendation;
  addToCompare: any;
  removeFromCompare: any;
  isInCompare: any;
  formatCurrency: any;
}

function PredictorResultCard({ rec, addToCompare, removeFromCompare, isInCompare, formatCurrency }: PredictorResultCardProps) {
  const inCompare = isInCompare(rec.college.id);

  const handleCompareChange = () => {
    if (inCompare) {
      removeFromCompare(rec.college.id);
    } else {
      addToCompare({
        id: rec.college.id,
        name: rec.college.name,
        logoImage: rec.college.logoImage,
        location: rec.college.location,
        fees: rec.college.fees,
        rating: rec.college.rating,
        highestPackage: rec.college.highestPackage,
        medianPackage: rec.college.medianPackage,
      });
    }
  };

  const getChanceStyle = (chance: string) => {
    if (chance === 'High') return 'bg-emerald-50 border-emerald-100 text-emerald-700';
    if (chance === 'Medium') return 'bg-amber-50 border-amber-100 text-amber-700';
    return 'bg-rose-50 border-rose-100 text-rose-700';
  };

  const getProbabilityColor = (prob: number) => {
    if (prob >= 85) return 'text-emerald-500 stroke-emerald-500';
    if (prob >= 50) return 'text-amber-500 stroke-amber-500';
    return 'text-rose-500 stroke-rose-500';
  };

  return (
    <div className="flex flex-col sm:flex-row gap-5 bg-white border border-slate-200 hover:border-slate-350 p-5 rounded-2xl shadow-sm transition-all">
      
      {/* Probability Gauge Dial / Circular Indicator */}
      <div className="flex flex-col items-center justify-center shrink-0 self-center">
        <div className="relative h-20 w-20 flex items-center justify-center">
          
          {/* Radial progress circle */}
          <svg className="absolute w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="34"
              className="stroke-slate-100"
              strokeWidth="6"
              fill="transparent"
            />
            <circle
              cx="40"
              cy="40"
              r="34"
              className={getProbabilityColor(rec.probability)}
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={213.6}
              strokeDashoffset={213.6 - (213.6 * rec.probability) / 100}
              strokeLinecap="round"
            />
          </svg>
          <div className="text-center">
            <span className="block text-base font-black text-slate-800">{rec.probability}%</span>
            <span className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider">Chance</span>
          </div>
        </div>
        
        {/* Chance tag */}
        <span className={`inline-block mt-3 px-2 py-0.5 rounded text-[10px] font-bold border ${getChanceStyle(rec.chance)}`}>
          {rec.chance} Chance
        </span>
      </div>

      {/* College Info Details */}
      <div className="flex-1 flex flex-col justify-between">
        
        {/* Profile */}
        <div>
          <div className="flex gap-2.5 items-start justify-between">
            <div>
              <Link href={`/colleges/${rec.college.slug}`}>
                <h4 className="font-bold text-slate-900 text-sm hover:text-indigo-650 transition-colors line-clamp-1 hover:underline">
                  {rec.college.name}
                </h4>
              </Link>
              <p className="flex items-center gap-0.5 mt-0.5 text-xs text-slate-500">
                <MapPin className="h-3 w-3 text-slate-400" />
                <span>{rec.college.location}</span>
              </p>
            </div>
            
            <img
              src={rec.college.logoImage}
              alt="Logo"
              className="h-8 w-8 rounded border border-slate-100 object-cover bg-white shrink-0 p-0.5"
            />
          </div>

          {/* Matched course / cutoff */}
          <div className="mt-3.5 space-y-1.5 text-xs bg-slate-50/50 p-2.5 rounded-lg border border-slate-150">
            <div className="flex justify-between">
              <span className="text-slate-400 font-semibold">Matched Stream:</span>
              <span className="font-bold text-slate-800 truncate max-w-[140px]" title={rec.branch}>{rec.branch}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-semibold">Historic Cutoff:</span>
              <span className="font-bold text-indigo-600">
                {rec.quota} Quota | {rec.cutoffRank.toLocaleString()} {rec.cutoffRank > 1000 ? 'Rank' : 'Score'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-semibold">Median Placement:</span>
              <span className="font-bold text-emerald-600">₹{rec.college.medianPackage} LPA</span>
            </div>
          </div>
        </div>

        {/* Action button / Compare toggle */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-500 select-none">
            <input
              type="checkbox"
              checked={inCompare}
              onChange={handleCompareChange}
              className="h-4 w-4 rounded border-slate-350 text-indigo-600 focus:ring-indigo-500 accent-indigo-600"
            />
            <span>Compare</span>
          </label>

          <Link
            href={`/colleges/${rec.college.slug}`}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            View Details →
          </Link>
        </div>

      </div>

    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-100 bg-slate-50/70 py-12 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Text */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-slate-900 transition-colors">
              <GraduationCap className="h-6 w-6 text-indigo-600" />
              <span>PathFinder</span>
            </Link>
            <p className="mt-4 text-sm text-slate-500 max-w-sm">
              PathFinder is a premium college discovery and decision-making platform.
              Our mission is to help students find their perfect academic match through real cutoff predictions, side-by-side comparisons, and honest reviews.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Features</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/colleges" className="hover:text-indigo-600 transition-colors">
                  Search Colleges
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-indigo-600 transition-colors">
                  Compare Colleges
                </Link>
              </li>
              <li>
                <Link href="/predictor" className="hover:text-indigo-600 transition-colors">
                  Cutoff Predictor
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Info */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">References</h3>
            <p className="mt-4 text-sm text-slate-500">
              Built as a modern, high-performance MVP showcasing advanced search and matching systems.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200/50 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© {new Date().getFullYear()} PathFinder. All rights reserved.</p>
          <div className="mt-2 sm:mt-0 flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

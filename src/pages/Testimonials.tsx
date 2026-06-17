/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, MessageSquare, Quote, Heart, CheckCircle2 } from "lucide-react";
import { REVIEWS, CASE_STUDIES } from "../data/taxData";

interface TestimonialsProps {
  setTab: (tab: string) => void;
}

export default function Testimonials({ setTab }: TestimonialsProps) {
  const [localReviews, setLocalReviews] = useState(REVIEWS);
  const [newReview, setNewReview] = useState({
    name: "",
    comment: "",
    rating: 5,
    role: "Local Longview Client",
    businessName: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const reviewObj = {
      id: "local_" + Math.random().toString(36).substr(2, 9),
      name: newReview.name,
      comment: newReview.comment,
      rating: Number(newReview.rating),
      date: "Today",
      role: newReview.role,
      businessName: newReview.businessName || undefined
    };

    setLocalReviews((prev) => [reviewObj, ...prev]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setNewReview({
        name: "",
        comment: "",
        rating: 5,
        role: "Local Longview Client",
        businessName: ""
      });
    }, 2500);
  };

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="testimonials-reviews-page">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Page Head */}
        <div className="space-y-3 max-w-2xl text-left">
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">
            Verified Experiences
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Client Testimonials & Outcomes
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Read certified feedback from Small Business Owners, Independent Contractors, and Families in Longview and Gregg County who trust us with their financial assets.
          </p>
        </div>

        {/* Highlighted Reviews list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="client-reviews-deck">
          {localReviews.map((rev) => (
            <div 
              key={rev.id}
              className="bg-white rounded-3xl border border-gray-150 p-6.5 text-left shadow-sm flex flex-col justify-between hover:shadow-xl transition-all"
            >
              <div className="space-y-4">
                {/* 5 stars representation */}
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <p className="text-xs text-paragraph italic leading-relaxed text-slate-650 text-gray-700">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-left">
                <div>
                  <span className="bloch text-xs font-bold text-gray-900 block">{rev.name}</span>
                  <span className="text-[10px] font-mono font-semibold text-gray-400 block mt-0.5">
                    {rev.role} {rev.businessName ? `| ${rev.businessName}` : ""}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-gray-300 font-bold">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Submission Form segment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-6">
          
          {/* Form Description left */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">Client Voice</span>
            <h2 className="text-2xl font-extrabold text-[#0a1d37] tracking-tight">
              Share Your Roadrunner Experience
            </h2>
            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
              Did our CPAs or Enrolled Agents optimize your returns, reconcile multi-year records, or help lower LLC self-employment payroll columns? Post your certified review here!
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
              <span>Reviews are saved and displayed instantly in this list.</span>
            </div>
          </div>

          {/* Form fields right */}
          <div className="lg:col-span-7 bg-gray-50 p-6 rounded-3xl border border-gray-150">
            {submitted ? (
              <div className="bg-emerald-50 text-emerald-700 font-semibold p-8 rounded-2xl text-center flex flex-col items-center gap-3 border border-emerald-100 animate-fadeIn">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                <span className="block text-sm">Review Submitted! Your kind words have been logged instantly.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4 text-left">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-[#0f3057] uppercase tracking-wider">Your Name</label>
                    <input 
                      type="text"
                      required
                      value={newReview.name}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, name: e.target.value }))}
                      className="block w-full border border-gray-200 py-2.5 px-3 rounded-lg text-xs bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      placeholder="e.g. Thomas Jefferson"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-[#0f3057] uppercase tracking-wider">Rating Score</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, rating: Number(e.target.value) }))}
                      className="block w-full border border-gray-200 py-2.5 px-3 rounded-lg text-xs bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                      <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                      <option value={3}>⭐⭐⭐ (3 Stars)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-[#0f3057] uppercase tracking-wider">Your Classification / Role</label>
                    <input 
                      type="text"
                      value={newReview.role}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, role: e.target.value }))}
                      className="block w-full border border-gray-200 py-2.5 px-3 rounded-lg text-xs bg-white text-gray-800 focus:outline-none"
                      placeholder="e.g. 1099 Contractor / LLC Owner"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-[#0f3057] uppercase tracking-wider">Business Name (Optional)</label>
                    <input 
                      type="text"
                      value={newReview.businessName}
                      onChange={(e) => setNewReview((prev) => ({ ...prev, businessName: e.target.value }))}
                      className="block w-full border border-gray-200 py-2.5 px-3 rounded-lg text-xs bg-white text-gray-800 focus:outline-none"
                      placeholder="e.g. Piney Woods Timber"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-[#0f3057] uppercase tracking-wider">Your Feedback Comment</label>
                  <textarea 
                    required
                    value={newReview.comment}
                    onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                    rows={3}
                    className="block w-full border border-gray-200 py-2.5 px-3 rounded-lg text-xs bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Describe your returns, settlements, filings or experience with Jack..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#0f3057] hover:bg-amber-500 text-white hover:text-slate-905 py-3 px-5 rounded-xl text-xs font-bold uppercase transition-all tracking-wide cursor-pointer select-none"
                >
                  Post Review Coordinates
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Case Studies Segment below */}
        <div className="space-y-6 pt-6">
          <h2 className="text-[#0a1d37] font-extrabold text-xl font-sans tracking-tight border-b border-gray-150 pb-2">
            Detailed Institutional Resolutions Reclaimed
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <div key={cs.id} className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs flex flex-col justify-between text-left">
                <div className="space-y-4">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#0f3057] bg-gray-100 py-1 px-3.5 rounded-full block w-fit">
                    {cs.category}
                  </span>
                  <div>
                    <h3 className="text-[#0a1d37] font-extrabold text-sm tracking-tight leading-snug">
                      {cs.title}
                    </h3>
                  </div>
                  <div className="text-[11px] text-gray-600 space-y-2">
                    <p><strong>Challenge:</strong> {cs.challenge}</p>
                    <p className="border-l-2 border-amber-500 pl-3"><strong>Formulated Strategy:</strong> {cs.solution}</p>
                  </div>
                </div>

                <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl text-xs border border-emerald-100 mt-5">
                  <span className="block text-[9px] font-mono font-bold uppercase">Final Ledger Victory:</span>
                  <span className="block font-bold mt-0.5">{cs.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

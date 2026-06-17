/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen, Calendar, Clock, User, ArrowLeft, Heart, MessageSquare } from "lucide-react";
import { BLOG_POSTS } from "../data/taxData";

interface BlogProps {
  setTab: (tab: string) => void;
}

export default function Blog({ setTab }: BlogProps) {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  // Read full post handler
  const handleReadPost = (id: string) => {
    setSelectedPostId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToGrid = () => {
    setSelectedPostId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // If viewing an article detail
  if (selectedPostId) {
    const post = BLOG_POSTS.find((p) => p.id === selectedPostId);
    if (!post) return null;

    return (
      <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="blog-reader-view">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Back Action button */}
          <button 
            onClick={handleBackToGrid}
            className="flex items-center gap-2 text-xs font-bold text-amber-600 hover:text-amber-700 uppercase cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tax Insights
          </button>

          {/* Article Info */}
          <div className="space-y-4">
            <span className="bg-amber-100 text-[#0f3057] text-[10px] font-mono font-bold uppercase py-1 px-3 rounded-full w-fit block">
              {post.category}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold font-sans text-gray-950 leading-tight">
              {post.title}
            </h1>

            {/* Metas row */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 font-mono font-medium pt-2 border-b border-gray-150 pb-4">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-amber-500" /> {post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-amber-500" /> {post.readTime}</span>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-amber-500" /> {post.author}</span>
            </div>
          </div>

          {/* Main detailed text block */}
          <article className="prose prose-amber max-w-none text-gray-700 text-sm leading-relaxed space-y-6">
            {post.content.split("\n\n").map((para, idx) => {
              // Highlight bold list sub headings formatted on split
              if (para.startsWith("###")) {
                return (
                  <h3 key={idx} className="text-lg font-bold font-sans text-[#0a1d37] pt-4 block">
                    {para.replace("###", "").trim()}
                  </h3>
                );
              }
              return (
                <p key={idx} className="font-sans">
                  {para}
                </p>
              );
            })}
          </article>

          {/* Legal Article Disclaimer */}
          <div className="bg-gray-100 p-4 rounded-xl border border-gray-200 text-[10px] text-gray-500 leading-relaxed text-left border-l-4 border-amber-500">
            <strong>Educational Disclaimer Notice:</strong> This article is authored exclusively for educational information and general marketing purposes. It does not establish explicit professional CPA advice or form engagement metrics. For detailed analysis, schedule physical reviews with Jack Kapphahn at 1515 Pine Tree Rd.
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <button
              onClick={handleBackToGrid}
              className="text-xs font-bold text-[#0f3057] hover:underline"
            >
              &larr; Read other publications
            </button>
            <button
              onClick={() => {
                setTab("contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="bg-[#0f3057] hover:bg-amber-500 text-white hover:text-slate-905 p-3.5 rounded-xl text-xs font-bold uppercase transition-colors"
            >
              Discuss with Authorized staff
            </button>
          </div>

        </div>
      </div>
    );
  }

  // Else, show Grid of Articles
  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="blog-directory-page">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="space-y-3 max-w-2xl text-left">
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">
            Regulatory Guidance Board
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Roadrunner Tax Insights
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Stay ahead of regulatory updates, IRS letter warnings, LLC structures and write-off tactics. Authored by our internal CPA and Enrolled Agent.
          </p>
        </div>

        {/* Master Cards list grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="blog-insights-grid">
          {BLOG_POSTS.map((post) => (
            <div 
              key={post.id}
              className="bg-white rounded-3xl border border-gray-150 overflow-hidden shadow-sm hover:shadow-xl hover:border-amber-305 transition-all flex flex-col justify-between"
            >
              <div className="p-6 text-left space-y-4">
                <span className="bg-gray-100 text-[#0f3057] text-[9px] font-mono font-bold uppercase py-1 px-3 rounded-md w-fit block">
                  {post.category}
                </span>

                <h2 className="text-sm font-extrabold text-[#0f3057] leading-tight">
                  {post.title}
                </h2>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              {/* Read trigger bottom */}
              <div className="p-6 pt-0 border-t border-gray-50 mt-4 bg-gray-50/20 flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-400 font-medium">
                  {post.date}
                </span>
                
                <button
                  onClick={() => handleReadPost(post.id)}
                  className="text-xs font-bold text-amber-600 hover:text-[#0f3057] underline flex items-center gap-1 select-none pointer-events-auto cursor-pointer focus:outline-none"
                >
                  Read Blueprint &rarr;
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { HelpCircle, ChevronRight, MessageSquare, Phone, Info } from "lucide-react";
import { FAQS } from "../data/taxData";

interface FaqProps {
  setTab: (tab: string) => void;
}

export default function Faq({ setTab }: FaqProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "individual" | "business" | "planning" | "audits">("all");
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "individual", label: "Individual Filing" },
    { id: "business", label: "Small Business & LLC" },
    { id: "planning", label: "Strategic Planning" },
    { id: "audits", label: "IRS Audits & Back Taxes" }
  ];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleAccordion = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="faq-directory-page">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Page Titles */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">
            Statutory FAQ Resource
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Common Tax & IRS Resolution FAQs
          </h1>
          <p className="text-gray-500 text-sm max-w-2xl leading-relaxed">
            Unpack standard write-off rules, filing due dates, and audit guidelines. Filter questions dynamically below or ask our AI Advisor in the bottom right corner of the screen.
          </p>
        </div>

        {/* Dynamic Filtering Panel block */}
        <div className="space-y-5" id="faq-search-filters">
          {/* Text Input Search */}
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FAQs (e.g. 'S-Corp salary', 'due date', 'CP2000')..."
            className="block w-full border border-gray-205 py-3.5 px-5 rounded-2xl text-xs bg-white text-gray-800 outline-none focus:ring-2 focus:ring-[#0f3057]"
          />

          {/* Categorized Ribbon buttons */}
          <div className="flex flex-wrap gap-2 pt-1 border-b border-gray-100 pb-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setExpandedFaqId(null);
                }}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#0f3057] text-white shadow-sm"
                    : "bg-gray-100 text-[#0f3057] hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* collapsible Accordions Deck */}
        <div className="space-y-3.5" id="faqs-list">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-white rounded-2xl border border-gray-150 overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-4.5 text-left flex items-center justify-between gap-4 font-sans focus:outline-none"
                >
                  <span className="text-xs font-extrabold text-[#0f3057]">
                    {faq.question}
                  </span>
                  <ChevronRight 
                    className={`w-4 h-4 text-amber-500 transition-transform shrink-0 ${
                      isExpanded ? "transform rotate-90" : ""
                    }`} 
                  />
                </button>

                {isExpanded && (
                  <div className="bg-gray-50 p-4.5 border-t border-gray-100 text-xs text-slate-650 leading-relaxed font-normal text-gray-700">
                    <div className="border-l-2 border-amber-500 pl-3.5 space-y-2">
                      <p>{faq.answer}</p>
                      <span className="block text-[9px] font-mono text-gray-400 uppercase tracking-widest pt-2">
                        Tax Department: {faq.category}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="p-8 text-center text-xs text-gray-500 italic bg-gray-50 rounded-2xl border border-gray-100">
              No matching FAQ entries found. Try clearing your search text.
            </div>
          )}
        </div>

        {/* Ask Staff fallback block */}
        <div className="bg-[#0f3057] text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 border-b-4 border-amber-500 shadow-md">
          <div className="text-left space-y-1">
            <h3 className="text-base font-bold">Have a Complex, Record-Level Dispute?</h3>
            <p className="text-xs text-[#a5c4e3] max-w-lg">
              Every tax situation has unique legal constraints. Skip broad guidelines and let an IRS credentialed Enrolled Agent analyze your letters directly.
            </p>
          </div>
          <button
            onClick={() => setTab("contact")}
            className="bg-amber-500 hover:bg-amber-600 font-bold text-slate-905 text-xs py-3 px-5 rounded-xl uppercase transition-colors shrink-0 cursor-pointer"
          >
            Ask Our Specialised Staff &rarr;
          </button>
        </div>

      </div>
    </div>
  );
}

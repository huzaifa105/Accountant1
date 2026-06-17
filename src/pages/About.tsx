/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Landmark, ShieldCheck, Target, Heart, Award, CheckCircle, Calendar } from "lucide-react";
import { FIRM_INFO } from "../data/taxData";

interface AboutProps {
  setTab: (tab: string) => void;
}

export default function About({ setTab }: AboutProps) {
  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="about-us-page">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Breadcrumbs */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">
            Our Enterprise Heritage
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-900 tracking-tight leading-tight">
            About Jack Kapphahn Roadrunner Tax
          </h1>
          <p className="text-gray-500 text-sm max-w-2xl leading-relaxed">
            Protecting and scaling the capital resources of East Texas since 1998. Learn about our unyielding accuracy, state qualifications, and localized mission standards.
          </p>
        </div>

        {/* Core History Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-4">
          <div className="md:col-span-7 space-y-4 text-gray-600 text-sm leading-relaxed">
            <h2 className="text-xl font-bold font-sans text-[#0a1d37]">Our Roots in Longview, Texas</h2>
            <p>
              In 1998, tax specialist Jack Kapphahn founded Roadrunner Tax because he saw a critical gap in professional financial representation. Too many small business owners, realtors, and hard-working individual contractors in East Texas were paying thousands in un-optimized self-employment tax. Or worse, facing complex automated IRS correspondence audits with no qualified backing.
            </p>
            <p>
              We established our office at <strong>1515 Pine Tree Rd, Longview, TX</strong> to provide a tough, local shield of protection. Under Jack&apos;s legal credentialing as an IRS Enrolled Agent, we represent clients on any audit, back-tax settlement, or penalty abatement hearing with unlimited practice rights.
            </p>
          </div>
          
          <div className="md:col-span-5 bg-gradient-to-br from-[#0f3057] to-[#123e70] p-6.5 rounded-3xl text-white border-b-4 border-amber-500 shadow-lg space-y-4">
            <div className="flex gap-2.5 items-center text-amber-500">
              <Award className="w-5 h-5" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#f5a623]">IRS authorized</span>
            </div>
            <h3 className="text-lg font-bold">Unlimited Representation Rights</h3>
            <p className="text-xs text-slate-350 leading-relaxed">
              Our specialists are licensed under rigorous vetting parameters directly by the US Department of the Treasury. This honors us with equivalent legal standing to tax attorneys or CPAs, to advocate on your behalf in front of any IRS audit, examination, or appeal.
            </p>
          </div>
        </div>

        {/* Mission Card statement */}
        <div className="bg-[#0a1d37] text-white p-8 rounded-3xl text-center relative border-t-2 border-amber-500 max-w-3xl mx-auto shadow-md">
          <div className="absolute top-4 left-4 opacity-5">
            <Landmark className="w-20 h-20" />
          </div>
          
          <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">Our Corporate Doctrine</span>
          <h2 className="text-lg md:text-xl font-bold font-sans mt-1 text-white">Our Core Mission Statement</h2>
          <p className="text-sm italic text-gray-300 mt-4 leading-relaxed max-w-2xl mx-auto">
            &ldquo;{FIRM_INFO.mission}&rdquo;
          </p>
        </div>

        {/* Detailed Values segment */}
        <div className="space-y-6 pt-4">
          <h2 className="text-xl font-bold font-sans text-[#0a1d37] border-b border-gray-100 pb-2">
            The Virtues That Anchor Our Practice
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FIRM_INFO.values.map((val, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm text-left flex gap-3.5">
                <div className="p-2 bg-amber-50 rounded-xl text-amber-600 shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-extrabold text-[#0f3057]">{val.title}</span>
                  <span className="text-[11px] text-gray-500 leading-relaxed block">{val.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials and Accreditations list */}
        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-4">
          <span className="block text-xs font-mono font-bold uppercase text-amber-700 tracking-wider">
            Licensed Affiliations & Designations
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center items-center">
            {[
              "IRS Enrolled Agent",
              "Texas CPA Society",
              "QuickBooks Platinum",
              "TSEA Organization"
            ].map((cred, i) => (
              <div key={i} className="bg-white p-3.5 rounded-xl border border-gray-200/60 shadow-xs text-xs font-bold text-[#0f3057]">
                {cred}
              </div>
            ))}
          </div>
        </div>

        {/* CTA to Contact page */}
        <div className="bg-[#0f3057] text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 border-l-4 border-amber-500">
          <div className="space-y-1">
            <span className="text-xs text-amber-400 font-bold uppercase font-mono tracking-widest block">No-Cost First Review</span>
            <h3 className="text-lg font-bold font-sans text-white">Coordinate with Jack Kapphahn EA</h3>
            <p className="text-xs text-slate-350 leading-relaxed max-w-md">
              Arrange a private exploratory audit check on your S-Corp filings or wage brackets at our Longview facility.
            </p>
          </div>
          <button
            onClick={() => setTab("contact")}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-905 font-bold text-xs py-3 px-5 rounded-xl uppercase transition-colors shrink-0"
          >
            <Calendar className="w-4 h-4" />
            Book Initial Session
          </button>
        </div>

      </div>
    </div>
  );
}

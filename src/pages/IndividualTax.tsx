/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { User, ClipboardList, TrendingUp, AlertCircle, FileText, CheckCircle2 } from "lucide-react";

interface IndividualTaxProps {
  setTab: (tab: string) => void;
}

export default function IndividualTax({ setTab }: IndividualTaxProps) {
  const steps = [
    { num: "01", title: "Complete Intake", desc: "Build your custom folder using our Checklist wizard and send us your tax forms securely." },
    { num: "02", title: "Strategic Audit", desc: "We run exhaustive deduction analyses matching standard vs. itemized credits." },
    { num: "03", title: "Executive Sign-Off", desc: "You review the completed Forms 1040 in our interactive client sign-off session." },
    { num: "04", title: "Electronic Filing", desc: "We file securely with direct deposit setup, ensuring standard 21-day direct refunds." }
  ];

  const benefits = [
    "Deduction Mapping: Squeezing every legal credit available",
    "Multi-State Filing support for relocations or remote contractors",
    "FBAR & Foreign asset statutory compliance checks",
    "Audit-clean protection by Enrolled Agent professionals"
  ];

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="individual-tax-prep-page">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Hero */}
        <div className="space-y-3">
          <div className="bg-amber-100 text-[#0f3057] text-[10px] font-mono font-bold uppercase py-1 px-3.5 rounded-full w-fit flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            <span>Form 1040 Standard Specialty</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Individual Tax Preparation Services
          </h1>
          <p className="text-[#0f3057] font-semibold text-sm">
            Maximize legitimate refunds and optimize write-offs with experienced East Texas tax professionals.
          </p>
        </div>

        {/* Narrative columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          <div className="md:col-span-8 space-y-4 text-gray-600 text-sm leading-relaxed">
            <h2 className="text-lg font-extrabold text-[#0a1d37]">Comprehensive Filings Crafted with Care</h2>
            <p>
              Your individual return is a financial fingerprint. Operating beyond simple standard computer algorithms, our specialized team at Jack Kapphahn Roadrunner Tax evaluates every legal vehicle to lower your overall taxation.
            </p>
            <p>
              We run optimization reviews relating to W-2 earnings, investment brokerage profit tables (Schedule D), independent contractor side gig incomes, rental business write-offs, and critical deductions like college education credits and clean energy home improvements.
            </p>
          </div>

          <div className="md:col-span-4 bg-[#f8fafc] border border-gray-150 p-6 rounded-2xl space-y-4">
            <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#0f3057] pb-1 border-b border-gray-200">
              Department Highlights
            </span>
            <ul className="space-y-2.5">
              {benefits.map((b, idx) => (
                <li key={idx} className="flex gap-2 text-xs font-semibold text-gray-600 items-start">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Process Steps */}
        <div className="space-y-6 pt-4">
          <h2 className="text-lg font-bold text-[#0a1d37]">Our Chronological Preparation Journey</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((st, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-gray-150 relative shadow-xs flex flex-col justify-between">
                <span className="text-3xl font-black font-mono text-amber-500/20 absolute top-2 right-4">
                  {st.num}
                </span>
                <div className="space-y-1 mt-3 text-left">
                  <h3 className="text-xs font-bold text-[#0f3057]">{st.title}</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed block mt-1">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Essential Credits Grid */}
        <div className="bg-gray-50 p-6.5 rounded-3xl border border-gray-150 space-y-4">
          <span className="block text-xs font-mono font-bold text-amber-700 uppercase tracking-widest">
            Credits We Systematically Audit
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-medium text-gray-700">
            {[
              "Child Tax Credit & Dependents Care Plans",
              "Earned Income Tax Credit (EITC) requirements",
              "American Opportunity Education Credits",
              "Residential Clean Energy Equipment rebates",
              "Premium Tax Credits (PTC) reconciliation",
              "Retirement Savings Contributions Saver's limits"
            ].map((cred, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-gray-100 flex gap-2 items-center">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0"></span>
                <span>{cred}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Doc reminder block pointing to checklist tool */}
        <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1 flex-1">
            <span className="block text-xs font-bold text-[#0f3057] uppercase tracking-wider">
              Need to build your Document Bundle?
            </span>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              Skip the stress. Click here to use our custom Interactive Documents builder. Toggle requirements and download coordinates immediately.
            </p>
          </div>
          <button
            onClick={() => {
              setTab("home");
              setTimeout(() => {
                const el = document.getElementById("home-checklist");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="bg-[#0f3057] hover:bg-[#1a4b82] text-white text-xs font-bold py-3 px-5 rounded-md uppercase tracking-wide select-none cursor-pointer text-center shrink-0"
          >
            Launch Checklist Builder &rarr;
          </button>
        </div>

      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Briefcase, ClipboardList, TrendingUp, AlertTriangle, FileSpreadsheet, CheckCircle2 } from "lucide-react";

interface BusinessTaxProps {
  setTab: (tab: string) => void;
}

export default function BusinessTax({ setTab }: BusinessTaxProps) {
  const corporateDeadlines = [
    { entity: "Partnerships (1065)", date: "March 15", desc: "Pass-through returns distributing Schedule K-1s to business partners." },
    { entity: "S-Corporations (1120S)", date: "March 15", desc: "Corporate returns distributing Schedule K-1s to shareholders." },
    { entity: "C-Corporations (1120)", date: "April 15", desc: "Standard double-taxation corporate returns reporting entity profit." },
    { entity: "Texas Franchise Tax", date: "May 15", desc: "Comptroller informational report required for all entities active in Texas." }
  ];

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="business-tax-prep-page">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Hero */}
        <div className="space-y-3">
          <div className="bg-emerald-50 text-emerald-800 text-[10px] font-mono font-bold uppercase py-1 px-3.5 rounded-full w-fit flex items-center gap-1 border border-emerald-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Corporate Filing Specialists</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Commercial Business Tax Preparation
          </h1>
          <p className="text-[#0f3057] font-semibold text-sm">
            Bulletproof Entity Return Structuring. Section 179 Optimization. Texas Franchise Compliance.
          </p>
        </div>

        {/* Narrative layout splits */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          <div className="md:col-span-8 space-y-4 text-gray-600 text-sm leading-relaxed">
            <h2 className="text-lg font-bold text-[#0a1d37]">Corporate Tax Compliance with Built-In Asset Protection</h2>
            <p>
              Under Texas commerce guidelines, managing corporate ledger columns is vital to insulate your assets. At Jack Kapphahn Roadrunner Tax, we work with localized LLPs, general partnerships, single-member LLCs, and multi-state S-Corporations to map accurate annual balance sheets.
            </p>
            <p>
              We coordinate depreciation tables (including Section 179 write-offs permitting full asset deduction in year one), Qualified Business Income deduction calculations (QBI Section 199A), cost-of-goods-sold audits, and multi-state revenue apportionments.
            </p>
          </div>

          <div className="md:col-span-4 bg-gradient-to-br from-[#0f3057] to-[#123d6f] p-6 rounded-2xl text-white space-y-4 shadow-md">
            <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#a5c4e3] pb-1 border-b border-white/5">
              Filing Formats Managed
            </span>
            <ul className="space-y-2 text-xs text-gray-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 hover:scale-105 shrink-0" />
                <span>Form 1120 (C-Corporation)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Form 1120S (S-Corporation)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Form 1065 (Partnerships)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Schedule C (Sole Proprietorship)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Chronological Deadlines Panel */}
        <div className="space-y-5 pt-4">
          <h2 className="text-lg font-bold text-[#0a1d37]">Corporate Filings Due Dates Directory</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {corporateDeadlines.map((dl, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs text-left flex gap-4">
                <div className="p-3.5 bg-gray-50 text-[#0f3057] text-xs font-mono font-bold uppercase rounded-xl shrink-0 h-fit text-center min-w-24">
                  {dl.date}
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-extrabold text-[#0f3057] block">{dl.entity}</span>
                  <span className="text-[11px] text-gray-505 leading-relaxed block text-gray-500">{dl.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Red Flag Warnings */}
        <div className="bg-amber-500/5 p-6 rounded-2xl border border-amber-500/20 text-left flex gap-3.5 items-start">
          <AlertTriangle className="w-6 h-6 text-amber-600 mt-0.5 shrink-0 animate-pulse" />
          <div className="space-y-1.5">
            <span className="block text-xs font-extrabold text-[#0f3057]">
              Warning: Texas Comptroller Standing Notice
            </span>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              Every LLC and S-Corp chartered in Texas is required to file their annual Franchise Tax Report or Information Info Report by May 15. Standard tax preparation systems frequently skip this informational filing because no tax is due for revenues under $2.47 million. However, failing to file triggers automated forfeiture of state legal protections. Our team coordinates Franchise filings with every business return.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#0f3057] text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1.5">
            <span className="text-xs text-amber-500 font-mono font-bold uppercase tracking-wider block">Arrange diagnostic review</span>
            <h3 className="text-lg font-bold">Safeguard Your Balance Sheet with Melissa Andrews CPA</h3>
            <p className="text-xs text-gray-300 max-w-lg">
              Coordinate custom payroll optimization calculations, S-Corp Salary checks, or first-time corporate formation ledger setups with our local staff.
            </p>
          </div>
          <button
            onClick={() => setTab("contact")}
            className="bg-amber-500 hover:bg-amber-600 font-bold text-slate-905 text-xs py-3 px-5 rounded-xl uppercase transition-colors shrink-0 cursor-pointer"
          >
            Schedule Corporate Consultation
          </button>
        </div>

      </div>
    </div>
  );
}

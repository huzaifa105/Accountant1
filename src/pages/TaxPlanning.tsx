/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { TrendingUp, Award, Calendar, ChevronRight, Calculator, FileText } from "lucide-react";

interface TaxPlanningProps {
  setTab: (tab: string) => void;
}

export default function TaxPlanning({ setTab }: TaxPlanningProps) {
  const dynamicPlanningPillars = [
    { title: "W-2 Salary vs Dividend Split", text: "We structure S-Corp distributions to reduce self-employment tax burden while staying safe from IRS payroll challenges." },
    { title: "Solo 401k & SEP-IRA Account Setups", text: "Offset thousands of dollars of ordinary top-tier income by legally establishing custom qualified retirement funds in Q4." },
    { title: "Section 1031 Real Estate Roll-overs", text: "Defer capital gains taxes indefinitely on investment real estate by reinvesting sale proceeds into matching trade properties." },
    { title: "Tax Loss Harvesting & Bracket Bridging", text: "Audit active investment holdings columns to offset passive gains, and defer taxable revenues to lower tax cycles." }
  ];

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="tax-planning-page">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="space-y-3">
          <div className="bg-amber-100 text-[#0f3057] text-[10px] font-mono font-bold uppercase py-1 px-3.5 rounded-full w-fit flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Prospective Advisory Department</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Strategic Tax Mitigation Planning
          </h1>
          <p className="text-[#0f3057] font-semibold text-sm">
            Don&apos;t just report history. Proactively rewrite it. Minimizing liabilities before December 31.
          </p>
        </div>

        {/* Informational Splits */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          <div className="md:col-span-8 space-y-4 text-gray-600 text-sm leading-relaxed">
            <h2 className="text-lg font-bold text-[#0a1d37]">Real Tax Reductions Happen Long Before April</h2>
            <p>
              Filing your tax return in April is a reporting process. But real, legal tax reduction strategies must be mapped and established during the fiscal year. At Jack Kapphahn Roadrunner Tax, we work as your ongoing wealth preservation advocates.
            </p>
            <p>
              Through comprehensive year-round consultation sessions, we analyze changes in your revenue, projected state tax brackets, real estate buy-outs, and legislative tax-reform shifts to insulate your balances.
            </p>
          </div>

          <div className="md:col-span-4 bg-gray-50 border border-gray-150 p-6 rounded-2xl space-y-3">
            <div className="flex gap-2 text-amber-600 items-center">
              <Calculator className="w-4.5 h-4.5" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Dynamic Simulator</span>
            </div>
            <p className="text-xs text-slate-550 leading-relaxed text-gray-550">
              Our website includes a dynamic S-Corp savings estimator. Drag the percentages and see how much self-employment tax is slashed by splitting wages.
            </p>
            <button
              onClick={() => {
                setTab("home");
                setTimeout(() => {
                  const el = document.getElementById("home-calculator-anchor");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="text-xs font-bold text-amber-600 hover:text-amber-700 underline flex items-center gap-1 select-none cursor-pointer"
            >
              Run S-Corp Estimator &rarr;
            </button>
          </div>
        </div>

        {/* Pillars segments */}
        <div className="space-y-6 pt-4">
          <h2 className="text-lg font-bold text-[#0a1d37]">Our Key Tax Mitigation Frameworks</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
            {dynamicPlanningPillars.map((p, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs space-y-2">
                <span className="text-[10px] font-bold text-[#0f3057] uppercase tracking-wider block bg-amber-500/10 px-2 rounded w-fit text-amber-750">
                  Pillar 0{i+1}
                </span>
                <span className="text-sm font-extrabold text-[#0f3057] block">{p.title}</span>
                <span className="text-[11px] text-gray-550 leading-relaxed block text-gray-500">{p.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Retirment contributions check */}
        <div className="bg-emerald-500/5 p-6 rounded-2xl border border-emerald-500/10 text-left flex gap-3.5 items-start">
          <FileText className="w-6 h-6 text-emerald-600 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <span className="block text-xs font-bold text-emerald-800 uppercase tracking-wider">
              Year-End Tax Planning Deadline: December 31
            </span>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              While you have until April 15 of the following year to fund standard and Roth IRAs, business retirement plan creations (like Solo 401ks, SEP-IRAs, and structured profit-sharing pools) must be drafted and established prior to midnight on December 31 to trigger active write-offs on your current return. Plan ahead.
            </p>
          </div>
        </div>

        {/* CTE block */}
        <div className="bg-[#0f405c] text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1.5 flex-1">
            <span className="text-xs text-amber-400 font-mono font-bold uppercase tracking-widest block">Consultation Booking</span>
            <h3 className="text-base font-bold text-white">Arrange a Corporate Wealth Preservation Review</h3>
            <p className="text-xs text-slate-300 max-w-md">
              Prevent tax season surprises. Align your physical balance sheets with strategic tax minimization schedules.
            </p>
          </div>
          <button
            onClick={() => setTab("contact")}
            className="bg-amber-500 hover:bg-amber-600 font-bold text-slate-905 text-xs py-3.5 px-6 rounded-xl uppercase transition-colors shrink-0 shrink-0 cursor-pointer text-center"
          >
            Request Strategic Planning Session
          </button>
        </div>

      </div>
    </div>
  );
}

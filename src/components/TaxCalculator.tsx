/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { DollarSign, ShieldAlert, ArrowRight, Table, Sparkles, AlertCircle } from "lucide-react";

export default function TaxCalculator() {
  const [filingStatus, setFilingStatus] = useState<"single" | "married" | "hoh">("single");
  const [income, setIncome] = useState<number>(85000);
  const [deductionType, setDeductionType] = useState<"standard" | "itemized">("standard");
  
  // Itemized inputs
  const [mortgageInterest, setMortgageInterest] = useState<number>(0);
  const [charity, setCharity] = useState<number>(0);
  const [stateLocalTax, setStateLocalTax] = useState<number>(0);
  const [medicalExpenses, setMedicalExpenses] = useState<number>(0);

  // S-Corp Optimization Inputs
  const [isSelfEmployed, setIsSelfEmployed] = useState<boolean>(true);
  const [reasonableWagesPerc, setReasonableWagesPerc] = useState<number>(45); // 45% of profits as W2 salary

  // Standard deductions limits for 2026/2027 estimates
  const STANDARD_DEDUCTIONS = {
    single: 15400,
    married: 30800,
    hoh: 23100
  };

  // Standard tax brackets for 2026/2027 calculations
  const TAX_BRACKETS = {
    single: [
      { rate: 0.10, upper: 11600 },
      { rate: 0.12, upper: 47150 },
      { rate: 0.22, upper: 100500 },
      { rate: 0.24, upper: 191950 },
      { rate: 0.32, upper: 243725 },
      { rate: 0.35, upper: 609350 },
      { rate: 0.37, upper: Infinity }
    ],
    married: [
      { rate: 0.10, upper: 23200 },
      { rate: 0.12, upper: 94300 },
      { rate: 0.22, upper: 201000 },
      { rate: 0.24, upper: 383900 },
      { rate: 0.32, upper: 487450 },
      { rate: 0.35, upper: 731200 },
      { rate: 0.37, upper: Infinity }
    ],
    hoh: [
      { rate: 0.10, upper: 16550 },
      { rate: 0.12, upper: 63100 },
      { rate: 0.22, upper: 100500 },
      { rate: 0.24, upper: 191900 },
      { rate: 0.32, upper: 243700 },
      { rate: 0.35, upper: 609300 },
      { rate: 0.37, upper: Infinity }
    ]
  };

  // Computations
  const computedValues = useMemo(() => {
    // 1. Calculate Deduction Amount
    let totalDeductions = STANDARD_DEDUCTIONS[filingStatus];
    if (deductionType === "itemized") {
      const itemizedSum = 
        mortgageInterest + 
        charity + 
        Math.min(stateLocalTax, 10000) + // SALT cap at $10k
        Math.max(0, medicalExpenses - (income * 0.075)); // Medical deduct after AGI floor
      totalDeductions = Math.max(STANDARD_DEDUCTIONS[filingStatus], itemizedSum);
    }

    // 2. Taxable Income
    const taxableIncome = Math.max(0, income - totalDeductions);

    // 3. Federal Income Tax (bracket-by-bracket math)
    let federalTax = 0;
    let prevBracketLimit = 0;
    const activeBrackets = TAX_BRACKETS[filingStatus];
    const marginalBreakdown: { rate: number; taxPaid: number; incomeInBracket: number }[] = [];

    for (let i = 0; i < activeBrackets.length; i++) {
      const { rate, upper } = activeBrackets[i];
      const currentLevel = Math.min(taxableIncome, upper);

      if (currentLevel > prevBracketLimit) {
        const incomeInBracket = currentLevel - prevBracketLimit;
        const taxPaid = incomeInBracket * rate;
        federalTax += taxPaid;
        
        marginalBreakdown.push({
          rate,
          taxPaid,
          incomeInBracket
        });
        
        prevBracketLimit = currentLevel;
      } else {
        break;
      }
    }

    const effectiveTaxRate = income > 0 ? (federalTax / income) * 100 : 0;
    const highestBracket = marginalBreakdown[marginalBreakdown.length - 1]?.rate * 100 || 10;

    // 4. S-Corp self-employment savings calculations
    // Sole Prop self employed tax is approx 15.3% on 92.35% of income.
    const standardSeTax = income * 0.9235 * 0.153;
    
    // S-Corp self employed tax: Only pay 15.3% payroll taxes on Salary (reasonable wages), 
    // Remaining profit is distribution (exempt from self-employment taxes, only subject to income taxes).
    const sCorpSalary = income * (reasonableWagesPerc / 100);
    const sCorpSeTax = sCorpSalary * 0.153; // Simplification of payroll tax on salary
    const sCorpSutaPuta = 800; // Average additional administrative and unemployment insurance overhead
    const potentialSavingsSe = Math.max(0, standardSeTax - (sCorpSeTax + sCorpSutaPuta));

    return {
      totalDeductions,
      taxableIncome,
      federalTax,
      effectiveTaxRate,
      highestBracket,
      marginalBreakdown,
      standardSeTax,
      sCorpSalary,
      sCorpSeTax,
      potentialSavingsSe
    };
  }, [
    filingStatus, income, deductionType, mortgageInterest, charity, stateLocalTax, 
    medicalExpenses, isSelfEmployed, reasonableWagesPerc
  ]);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden font-sans" id="tax-efficiency-calculator">
      {/* Tool Header */}
      <div className="bg-[#0f3057] text-white p-6 md:p-8 relative">
        <div className="absolute top-4 right-4 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-mono font-bold uppercase py-1 px-2.5 rounded-full flex items-center gap-1.5 shadow-inner">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Optimization Modeler</span>
        </div>
        <h3 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white mt-1">
          Dynamic Tax Savings & Bracket Estimator
        </h3>
        <p className="text-[#a5c4e3] text-xs md:text-sm mt-1.5 leading-relaxed">
          Simulate standard vs. itemized deductions and calculate your marginal tax bracket based on estimated 2026 tax limits.
        </p>
      </div>

      {/* Calculator Body Split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-t border-gray-100">
        
        {/* Left Input Fields Panel */}
        <div className="lg:col-span-6 p-6 md:p-8 space-y-6">
          
          {/* Filing Status */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0f3057]">
              Filing Status
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "single", label: "Single" },
                { id: "married", label: "Married Fil Jointly" },
                { id: "hoh", label: "Head of House" }
              ].map((status) => (
                <button
                  key={status.id}
                  onClick={() => setFilingStatus(status.id as any)}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all text-center ${
                    filingStatus === status.id
                      ? "bg-amber-50 border-amber-500 text-amber-800 shadow-sm"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>

          {/* Taxable Gross Revenue / Income */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0f3057]">
                Estimated Income / Net Profit
              </label>
              <span className="text-xs font-mono text-gray-400">Schedule C or Gross Salary</span>
            </div>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <DollarSign className="h-4.5 w-4.5 text-gray-400" />
              </div>
              <input
                type="number"
                value={income || ""}
                onChange={(e) => setIncome(Math.max(0, parseInt(e.target.value) || 0))}
                className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm font-semibold font-mono text-[#0f3057] placeholder-gray-300"
                placeholder="0"
              />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
              <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
              <span>For businesses, use your estimated annual net profit after core expenses.</span>
            </div>
          </div>

          {/* Deduction Selection */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0f3057]">
              Deduction Strategy
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDeductionType("standard")}
                className={`flex flex-col p-3 rounded-xl border text-left transition-all ${
                  deductionType === "standard"
                    ? "bg-amber-50/50 border-amber-400 text-[#0f3057]"
                    : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                }`}
              >
                <span className="text-xs font-bold">Standard Deduction</span>
                <span className="text-[10px] font-mono mt-0.5 text-[#0f3057]/80">${STANDARD_DEDUCTIONS[filingStatus].toLocaleString()} configured</span>
              </button>

              <button
                onClick={() => setDeductionType("itemized")}
                className={`flex flex-col p-3 rounded-xl border text-left transition-all ${
                  deductionType === "itemized"
                    ? "bg-amber-50/50 border-amber-400 text-[#0f3057]"
                    : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                }`}
              >
                <span className="text-xs font-bold">Itemize Deductions</span>
                <span className="text-[10px] text-gray-400 mt-0.5">Custom write-offs (Sched A)</span>
              </button>
            </div>
          </div>

          {/* Itemized Deductions sub form */}
          {deductionType === "itemized" && (
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-3 animate-fadeIn">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0f3057] pb-1 border-b border-gray-200">
                Itemized Write-Off Ledger
              </span>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="block text-[10px] font-medium text-gray-600">Home Mortgage Interest</span>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-400 text-xs">$</span>
                    <input
                      type="number"
                      value={mortgageInterest || ""}
                      onChange={(e) => setMortgageInterest(Math.max(0, parseInt(e.target.value) || 0))}
                      className="block w-full pl-6 pr-2 py-1.5 border border-gray-200 rounded-lg text-xs font-mono bg-white text-gray-700"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="block text-[10px] font-medium text-gray-600">Charity Contributions</span>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-400 text-xs">$</span>
                    <input
                      type="number"
                      value={charity || ""}
                      onChange={(e) => setCharity(Math.max(0, parseInt(e.target.value) || 0))}
                      className="block w-full pl-6 pr-2 py-1.5 border border-gray-200 rounded-lg text-xs font-mono bg-white text-gray-700"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="block text-[10px] font-medium text-gray-600">State / Local taxes (SALT)</span>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-400 text-xs">$</span>
                    <input
                      type="number"
                      value={stateLocalTax || ""}
                      onChange={(e) => setStateLocalTax(Math.max(0, parseInt(e.target.value) || 0))}
                      className="block w-full pl-6 pr-2 py-1.5 border border-gray-200 rounded-lg text-xs font-mono bg-white text-gray-700"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="block text-[10px] font-medium text-gray-600">Medical (Out of Pocket)</span>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-400 text-xs">$</span>
                    <input
                      type="number"
                      value={medicalExpenses || ""}
                      onChange={(e) => setMedicalExpenses(Math.max(0, parseInt(e.target.value) || 0))}
                      className="block w-full pl-6 pr-2 py-1.5 border border-gray-200 rounded-lg text-xs font-mono bg-white text-gray-700"
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>
              <p className="text-[9px] text-gray-400 italic">
                SALT deduction capped at $10,000 max. Medical expenses are only deductible to the extent they exceed 7.5% of your AGI (${(income * 0.075).toLocaleString()} floor based on input).
              </p>
            </div>
          )}

          {/* S-Corp Restructuring Switch */}
          <div className="bg-emerald-50/20 p-4.5 rounded-2xl border border-emerald-500/10 space-y-3.5 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-[#0f3057]">
                  Are you a Self-Employed LLC owner?
                </span>
                <span className="block text-[10px] text-emerald-700">Explore S-Corp Double Tax Avoidance strategy</span>
              </div>
              <button
                onClick={() => setIsSelfEmployed(!isSelfEmployed)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                  isSelfEmployed ? "bg-emerald-600" : "bg-gray-200"
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isSelfEmployed ? "translate-x-6" : "translate-x-1"
                }`} />
              </button>
            </div>

            {isSelfEmployed && (
              <div className="space-y-3 animate-slideDown border-t border-emerald-500/10 pt-2.5">
                <div className="flex justify-between text-[10px] font-semibold text-gray-600">
                  <span>Reasonable Owner W-2 Salary %</span>
                  <span className="font-mono text-emerald-800">{reasonableWagesPerc}% ({Math.round(income * (reasonableWagesPerc / 100)).toLocaleString()})</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="70"
                  value={reasonableWagesPerc}
                  onChange={(e) => setReasonableWagesPerc(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="p-3 bg-white/75 rounded-xl text-[10px] text-gray-500 leading-relaxed border border-emerald-500/5">
                  The S-Corporation allows you to declare part of your net profit as W-2 salary (subject to 15.3% tax) and the rest as equity distributions (exempt from 15.3% tax). We recommend setting wages around 40-50% depending on your industry standard.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Outputs / Calculations Panel */}
        <div className="lg:col-span-6 bg-gray-50 p-6 md:p-8 flex flex-col justify-between border-l border-gray-100">
          
          <div className="space-y-6">
            <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">
              Your Projected Tax Position
            </span>

            {/* Core Badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm text-left">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Federal Income Tax</span>
                <span className="block text-xl md:text-2xl font-extrabold font-mono text-[#0f3057] mt-1">
                  ${Math.round(computedValues.federalTax).toLocaleString()}
                </span>
                <span className="block text-[10px] text-gray-500 font-medium mt-1">
                  Taxable Income: <span className="font-mono">${Math.round(computedValues.taxableIncome).toLocaleString()}</span>
                </span>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm text-left">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Tax Bracket & Rate</span>
                <span className="block text-xl md:text-2xl font-extrabold font-mono text-[#0f3057] mt-1">
                  {Math.round(computedValues.effectiveTaxRate * 10) / 10}%
                </span>
                <span className="block text-[10px] text-amber-600 font-bold mt-1">
                  Marginal Bracket: <span className="font-mono">{computedValues.highestBracket}%</span>
                </span>
              </div>
            </div>

            {/* S-Corp Savings Result Panel (If Active) */}
            {isSelfEmployed && (
              <div className="bg-gradient-to-br from-[#0c2e50] to-[#041a31] text-white p-5 rounded-2xl shadow-xl space-y-4 animate-fadeIn border border-amber-500/20 text-left">
                <div className="flex items-center gap-1.5 text-amber-500 text-xs font-bold">
                  <DollarSign className="w-4.5 h-4.5" />
                  <span>S-Corp Savings Optimization Strategy</span>
                </div>
                
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="block text-[10px] text-gray-400 uppercase">Estimated Self-Employment Savings</span>
                    <span className="text-3xl font-extrabold font-mono text-emerald-400 mt-1 block">
                      ${Math.round(computedValues.potentialSavingsSe).toLocaleString()}
                    </span>
                    <span className="text-[9px] text-gray-400 italic mt-0.5 block">After factoring $800 corporate admin costs</span>
                  </div>
                  <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold font-mono py-1.5 px-3 rounded-xl uppercase">
                    Tax Slashed
                  </div>
                </div>

                <div className="border-t border-white/5 pt-3 text-[11px] text-[#a5c4e3] space-y-2">
                  <div className="flex justify-between">
                    <span>Sole-Prop Self Employment Tax:</span>
                    <span className="font-mono text-white">${Math.round(computedValues.standardSeTax).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>S-Corp Combined Payroll Tax:</span>
                    <span className="font-mono text-white">${Math.round(computedValues.sCorpSeTax).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Marginal Brackets Graph Detail (Simple clean list representation) */}
            <div className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm text-left">
              <span className="block text-[10px] font-bold text-[#0f3057] uppercase tracking-wider mb-2.5">
                Incremental Bracket Tax Allocations
              </span>
              <div className="space-y-2 max-h-36 overflow-y-auto">
                {computedValues.marginalBreakdown.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-xs py-1 border-b border-gray-50">
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0"></span>
                      <span className="font-medium text-gray-600">Bracket Rate: <span className="font-bold text-gray-800">{Math.round(item.rate * 100)}%</span></span>
                    </div>
                    <div className="text-right font-mono text-gray-500">
                      <span>${Math.round(item.taxPaid).toLocaleString()}</span>
                      <span className="text-[10px] text-gray-400 block">on ${Math.round(item.incomeInBracket).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
                {computedValues.marginalBreakdown.length === 0 && (
                  <p className="text-xs text-gray-400 italic">No income entered or completely eliminated by deductions.</p>
                )}
              </div>
            </div>
          </div>

          {/* Bottom callout */}
          <div className="mt-8 pt-6 border-t border-gray-200/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="text-left">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0f3057]">
                Ready to Claim These Deductions & Savings?
              </span>
              <span className="text-xs text-gray-500 mt-1 block">
                Take these simulations to Melissa Andrews, CPA or Enrolled Agent Jack Kapphahn for a legal tax mitigation plan.
              </span>
            </div>
            
            <button
              onClick={() => {
                const element = document.getElementById("consultation-lead-collector");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
                }
              }}
              className="flex items-center gap-1 bg-[#0f3057] hover:bg-[#153e6d] text-white font-sans font-bold text-xs py-3 px-4.5 rounded-xl uppercase transition-colors shrink-0"
            >
              Lock in Plan
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

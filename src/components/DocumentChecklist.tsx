/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CHECKLISTS_BY_ROLE } from "../data/taxData";
import { CheckSquare, Square, Download, Printer, RefreshCw, FileText, CheckCircle2 } from "lucide-react";

type RoleType = "employee" | "self_employed" | "business_owner" | "investor";

export default function DocumentChecklist() {
  const [activeRole, setActiveRole] = useState<RoleType>("employee");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const roleLabels = {
    employee: "Individual (W-2 Employee & Family)",
    self_employed: "Self-Employed (1099 & Freelancer)",
    business_owner: "Small Business Owner (LLC & S-Corp)",
    investor: "Trader & Real Estate Investor"
  };

  const activeDocs = CHECKLISTS_BY_ROLE[activeRole];

  const toggleItem = (itemText: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [itemText]: !prev[itemText]
    }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  const checkedCount = activeDocs.filter((doc) => checkedItems[doc]).length;
  const progressPercent = Math.round((checkedCount / activeDocs.length) * 100);

  // Download checklist as simple text format
  const handleDownloadText = () => {
    const header = `=========================================\n  JACK KAPPHAHN ROADRUNNER TAX CHECKLIST\n  Category: ${roleLabels[activeRole]}\n  Filing Year: 2026/2027 Estimates\n=========================================\n\n`;
    const body = activeDocs
      .map((doc) => {
        const isChecked = checkedItems[doc] ? "[X]" : "[ ]";
        return `${isChecked} ${doc}`;
      })
      .join("\n\n");
    
    const footer = `\n\n=========================================\nBring these documents to our office:\n1515 Pine Tree Rd, Longview, TX 75604\nPhone Support: +19037594700\n=========================================`;

    const blob = new Blob([header + body + footer], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `RoadrunnerTax_Checklist_${activeRole}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden font-sans text-left" id="document-checklist-wizard">
      
      {/* Selector ribbon */}
      <div className="bg-[#0a1d37] p-6 text-white text-left">
        <h3 className="text-xl font-bold text-white">
          Audit-Clean Document Checklist Wizard
        </h3>
        <p className="text-gray-400 text-xs mt-1.5 leading-relaxed">
          Select your legal filing classification to dynamically curate your exact preparation document requirements list.
        </p>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-2 mt-5">
          {(Object.keys(roleLabels) as RoleType[]).map((role) => (
            <button
              key={role}
              onClick={() => {
                setActiveRole(role);
                setCheckedItems({});
              }}
              className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all ${
                activeRole === role
                  ? "bg-amber-500 text-slate-900 shadow-md"
                  : "bg-slate-800 text-gray-300 hover:bg-slate-700"
              }`}
            >
              {roleLabels[role].split(" (")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Checklist Content */}
      <div className="p-6 md:p-8 space-y-6">
        
        {/* Progress Tracker Gauge */}
        <div className="bg-gray-50 p-4.5 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-left">
            <span className="block text-xs font-bold text-[#0f3057]">
              Checklist Aggregation Progress
            </span>
            <span className="text-[11px] text-gray-500 block mt-0.5">
              Securely prepared <span className="font-bold text-[#0f3057]">{checkedCount}</span> of <span className="font-bold">{activeDocs.length}</span> documents.
            </span>
          </div>

          <div className="sm:w-1/2 flex items-center gap-3">
            <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <span className="font-mono text-xs font-extrabold text-[#0f3057] shrink-0 w-10 text-right">
              {progressPercent}%
            </span>
          </div>
        </div>

        {/* The Actionable Interactive Checklist Cards */}
        <div className="space-y-3.5" id="printable-checklist-area">
          <div className="flex justify-between items-center pb-2 border-b border-gray-100">
            <span className="text-xs font-bold text-[#0f3057] uppercase tracking-wider block">
              Required Records & Tax Slips
            </span>
            <span className="text-[10px] font-mono font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
              Category: {roleLabels[activeRole]}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeDocs.map((doc, idx) => {
              const checked = !!checkedItems[doc];
              return (
                <button
                  key={idx}
                  onClick={() => toggleItem(doc)}
                  className={`flex items-start gap-3.5 p-4 rounded-xl border text-left transition-all group focus:outline-none ${
                    checked
                      ? "bg-emerald-50/20 border-emerald-500/20 text-[#0f3057]"
                      : "bg-white border-gray-100 text-gray-700 hover:border-amber-200 hover:bg-gray-50/50"
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 animate-slideUp" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-gray-300 rounded-md group-hover:border-amber-400 transition-colors"></div>
                    )}
                  </div>
                  <span className="text-xs font-medium leading-relaxed font-sans text-gray-800">
                    {doc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Checklist Actions & Utility Ribbon */}
        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleDownloadText}
              className="flex items-center justify-center gap-1.5 flex-1 sm:flex-none border border-gray-200 hover:border-[#0f3057] hover:bg-[#0f3057] hover:text-white text-[#0f3057] font-semibold text-xs py-2.5 px-4 rounded-xl transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              Download (.TXT)
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-1.5 flex-1 sm:flex-none border border-gray-200 hover:border-[#0f3057] hover:bg-[#0f3057] hover:text-white text-[#0f3057] font-semibold text-xs py-2.5 px-4 rounded-xl transition-all duration-200"
            >
              <Printer className="w-4 h-4" />
              Print Checklist
            </button>
          </div>

          <button
            onClick={resetChecklist}
            className="flex items-center justify-center gap-1.5 w-full sm:w-auto text-gray-500 hover:text-amber-600 text-xs font-bold py-2 px-3"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Clear Checked Slips
          </button>
        </div>

        {/* Bring Guidance Footer */}
        <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-2xl flex items-start gap-3 mt-4">
          <FileText className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div className="text-left">
            <span className="block text-xs font-bold text-[#0f3057]">
              Next Preparation Action
            </span>
            <span className="text-[11px] text-gray-600 block mt-1 leading-relaxed">
              Compile your marked paperwork and let our IRS-authorized team structure your returns correctly in our office at <strong>1515 Pine Tree Rd, Longview, TX</strong>. Ready to book? Coordinate matching schedules in our calendar planner.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

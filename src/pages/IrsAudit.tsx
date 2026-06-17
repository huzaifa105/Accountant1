/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Scale, ShieldAlert, Award, FileText, Calendar, CheckSquare } from "lucide-react";

interface IrsAuditProps {
  setTab: (tab: string) => void;
}

export default function IrsAudit({ setTab }: IrsAuditProps) {
  const auditTips = [
    { title: "Never speak directly to an IRS Auditor", text: "Statements you make in casual conversation can be auto-construed as admissions of error or used as justifications to expand the audit scope to other years." },
    { title: "File Form 2848 Representation immediately", text: "By assigning Power of Attorney, our Enrolled Agents receive duplicate notifications and represent your position exclusively during hearings." },
    { title: "Do not immediately agree to automated proposed bills", text: "IRS correspondence notifications (CP2000 mismatch letters) are automated estimates. We frequently identify offsets that eliminate proposed balances." },
    { title: "Let us assemble a structured Evidence Package", text: "Instead of hand-delivering messy shoebox receipts, our staff compiles professional ledger reconciliations that satisfy audits rapidly." }
  ];

  const auditFaqs = [
    { q: "How far back can the IRS audit a tax return?", a: "The general statute of limitations is three years from the filing date. However, if they identify a substantial omission (understating income by 25%), the limit extends to six years, and there is no limit if fraud is suspected or no return was filed." },
    { q: "What is an AUR or CP2000 Letter?", a: "An Automated Underreporter (AUR) CP2000 warning is generated when the IRS' computer flags a mismatch between interest, dividend, or contract income reported by banks/clients and the values on your tax return." },
    { q: "Do I have to physically visit the IRS office?", a: "No. In almost all mail-based or office audits, you do not have to make physical appearances. Once you formally engage our firm, we manage all meetings and document hand-offs on your behalf." }
  ];

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="irs-audit-assistance-page">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="space-y-3">
          <div className="bg-amber-100 text-[#0f3057] text-[10px] font-mono font-bold uppercase py-1 px-3.5 rounded-full w-fit flex items-center gap-1">
            <Scale className="w-3.5 h-3.5" />
            <span>Treasury Credentialed Defense</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            IRS Audit Assistance & Team Representation
          </h1>
          <p className="text-[#0f3057] font-semibold text-sm">
            Professional audit defense. Reconstructing missing accounting records. Unconditional EA representation.
          </p>
        </div>

        {/* Narrative columns split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          <div className="md:col-span-8 space-y-4 text-gray-600 text-sm leading-relaxed">
            <h2 className="text-lg font-bold text-[#0a1d37]">Active Audit Defense Led by Enrolled Agents</h2>
            <p>
              Being selected for an IRS audit is stressful, but understanding how the agency operates allows you to represent your position with absolute composure. At Jack Kapphahn Roadrunner Tax, we offer complete, end-to-end representation.
            </p>
            <p>
              Under Jack Kapphahn and Marcus Lopez&apos;s credentialing as Enrolled Agents, we take over all interaction. We examine the IRS audit coordinates, reconstruct missing supporting records, draft formal legal response papers, and defend your deductions in front of appeals divisions.
            </p>
          </div>

          <div className="md:col-span-4 bg-gradient-to-br from-[#0f3057] to-[#123e6d] p-6.5 rounded-2xl text-white space-y-4 shadow-md text-left">
            <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#a5c4e3] pb-1 border-b border-white/5">
              Representation Privileges
            </span>
            <ul className="space-y-2.5 text-xs text-gray-200">
              <li className="flex gap-2 items-start">
                <CheckSquare className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span>Unrestricted practice rights across all 50 states</span>
              </li>
              <li className="flex gap-2 items-start">
                <CheckSquare className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span>Authorized to argue appeals and administrative hearings</span>
              </li>
              <li className="flex gap-2 items-start">
                <CheckSquare className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <span>Direct client duplicate notice tracking</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Actionable Rules segments */}
        <div className="space-y-6 pt-4">
          <h2 className="text-lg font-bold text-[#0a1d37]">Defensive Rules in Active IRS Audits</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
            {auditTips.map((tip, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs space-y-1.5 hover:border-amber-300 hover:shadow-md transition-all">
                <span className="text-xs font-extrabold text-[#0f3057] block">{tip.title}</span>
                <span className="text-[11px] text-gray-500 leading-relaxed block">{tip.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detail FAQ list */}
        <div className="space-y-5 pt-4">
          <h2 className="text-lg font-bold text-[#0a1d37]">Common IRS Audit & CP2000 Questions</h2>
          <div className="space-y-3.5">
            {auditFaqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 p-4.5 rounded-xl border border-gray-150 text-left space-y-2">
                <span className="text-xs font-extrabold text-[#0f3057] block">Q: {faq.q}</span>
                <span className="text-[11px] text-gray-600 leading-relaxed block border-l-2 border-amber-500 pl-3.5">{faq.a}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#0f3057] text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1 flex-1">
            <span className="text-xs text-amber-400 font-mono font-bold uppercase tracking-widest block">Audit Help Center</span>
            <h3 className="text-lg font-bold">Have an Active IRS Notice Letter on Your Desk?</h3>
            <p className="text-xs text-slate-350 max-w-md">
              Do not ignore the response window. Send us the letter coordinates and let an Enrolled Agent diagnose options.
            </p>
          </div>
          <button
            onClick={() => setTab("contact")}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-905 font-bold text-xs py-3.5 px-6 rounded-xl uppercase transition-all shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#0a1d37]" />
            Book Audit Review
          </button>
        </div>

      </div>
    </div>
  );
}

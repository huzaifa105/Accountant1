/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShieldAlert, AlertTriangle, FileText, CheckCircle2, Phone, Calendar } from "lucide-react";

interface TaxResolutionProps {
  setTab: (tab: string) => void;
}

export default function TaxResolution({ setTab }: TaxResolutionProps) {
  const stepsToRelief = [
    { num: "01", title: "Complete Diagnostic Review", desc: "Our former IRS Revenue Officer Marcus Lopez EA obtains your transcript histories from the IRS mainframe to inspect assessments." },
    { num: "02", title: "Establish Emergency Protection", desc: "We file Form 2848 Power of Attorney instantly, routing all audit notices and automated collections to our desks, freezing active garnishments." },
    { num: "03", title: "Compile Reconciliations", desc: "We reconcile and file all target back-tax years to replace default IRS billing sheets with verified, minimum calculations." },
    { num: "04", title: "Draft Settlement Agreements", desc: "We submit Offers in Compromise, request penalty abatements, or negotiate affordable installment agreements to exit distress." }
  ];

  const resolutionPrograms = [
    { name: "Offer in Compromise (OIC)", text: "The definitive federal program allowing financially distressed taxpayers to settle their total tax debt for a small percentage lump-sum." },
    { name: "Standard Installment Agreements", text: "Structured payment plans giving you up to 72 months to clear outstanding tax balances, eliminating aggressive collection warnings." },
    { name: "Currently Not Collectible (CNC)", text: "If you are suffering severe financial hardships, we can designate you as Currently Not Collectible, halting active IRS collection actions." },
    { name: "Bank Levy & Wage Release", text: "Active garnishments sweep up bank balances. We file emergency appeal paperwork to release bank holds and clear paycheck holds." }
  ];

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="tax-resolution-relief-page">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="space-y-3">
          <div className="bg-amber-100 text-[#0f3057] text-[10px] font-mono font-bold uppercase py-1 px-3.5 rounded-full w-fit flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>IRS Controversy & Relief Center</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Tax Resolution & Back Tax Settlements
          </h1>
          <p className="text-[#0f3057] font-semibold text-sm">
            Halt IRS collection actions. Clear wage levies. Submit Offers in Compromise with experienced advocates.
          </p>
        </div>

        {/* Narrative columns split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          <div className="md:col-span-8 space-y-4 text-gray-600 text-sm leading-relaxed">
            <h2 className="text-lg font-bold text-[#0a1d37]">You Do Not Have to Face the IRS Alone</h2>
            <p>
              When navigating back taxes or unfiled returns, the IRS wields severe collection authority—capable of seizing bank funds, garnishing check payouts, and placing liens on property title deeds. But they must respect taxpayer legal rights.
            </p>
            <p>
              At Jack Kapphahn Roadrunner Tax, we act as your buffer. Led by former IRS Revenue Officer Marcus Lopez EA, we take over communications and negotiate settlement agreements that align safely with your actual fiscal capacity.
            </p>
          </div>

          <div className="md:col-span-4 bg-[#fef2f2] border border-red-100 p-6 rounded-2xl text-left space-y-2.5">
            <div className="flex gap-1.5 items-center text-red-600">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-[10px] font-mono font-bold uppercase">Active IRS Distress?</span>
            </div>
            <p className="text-[11px] text-gray-600 leading-relaxed text-slate-705">
              If the IRS has issued a final Notice of Intent to Levy or has already garnished your pay, contact us immediately. Garnishments can be suspended inside 24-48 hours once an Enrolled Agent files representation paperwork.
            </p>
            <a href="tel:+19037594700" className="block text-xs font-bold text-red-650 hover:underline">
              Call Hotline: +1 (903) 759-4700
            </a>
          </div>
        </div>

        {/* Resolution pathways */}
        <div className="space-y-6 pt-4">
          <h2 className="text-lg font-bold text-[#0a1d37]">IRS Authorized Relief Programs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
            {resolutionPrograms.map((prog, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs space-y-1.5 hover:border-amber-300 hover:shadow-md transition-all">
                <span className="text-xs font-extrabold text-[#0f3057] block">{prog.name}</span>
                <span className="text-[11px] text-gray-500 leading-relaxed block">{prog.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chronological steps */}
        <div className="space-y-6 pt-4">
          <h2 className="text-lg font-bold text-[#0a1d37]">Our Step-by-Step Resolution Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stepsToRelief.map((step, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 relative shadow-xs flex flex-col justify-between">
                <span className="text-2xl font-black font-mono text-amber-500/10 absolute top-2 right-4">
                  {step.num}
                </span>
                <div className="space-y-1 mt-3">
                  <h3 className="text-xs font-bold text-[#0f3057]">{step.title}</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed block mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notice of Relief programs disclaimer */}
        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-150 text-xs text-gray-550 leading-relaxed flex items-start gap-3.5">
          <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-left">
            <span className="font-extrabold text-[#0f3057] block">A Note on Offers in Compromise (OIC) Vetting</span>
            <p className="text-gray-500">
              Beware of predatory online companies claiming everyone qualifies to settle debts for &ldquo;pennies on the dollar.&rdquo; The IRS vets Offers in Compromise using a strict math formula based on your Asset Equity and Reasonable Collection Potential (RCP). Working with an ethical Enrolled Agent ensures we run direct calculations before submitting, saving you heavy filing fees if you do not qualify.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#0f3057] text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1 flex-1">
            <span className="text-xs text-amber-400 font-mono font-bold uppercase tracking-widest block">Confidential Help Line</span>
            <h3 className="text-lg font-bold">Initiate Your Resolution Diagnostic Today</h3>
            <p className="text-xs text-slate-350 max-w-md">
              Speak firmly to IRS collections via qualified Enrolled Agents. Protect your savings accounts and paycheck columns.
            </p>
          </div>
          <button
            onClick={() => setTab("contact")}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-905 font-bold text-xs py-3.5 px-6 rounded-xl uppercase transition-all shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#0a1d37]" />
            Request Private Consultation
          </button>
        </div>

      </div>
    </div>
  );
}

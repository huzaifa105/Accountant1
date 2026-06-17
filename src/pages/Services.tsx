/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, Landmark, Shovel, ShieldAlert, Award, FileSpreadsheet, UserCheck, Briefcase, PiggyBank } from "lucide-react";
import { SERVICES } from "../data/taxData";

interface ServicesProps {
  setTab: (tab: string) => void;
}

export default function Services({ setTab }: ServicesProps) {
  const handleSelectService = (route: string) => {
    setTab(route);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="all-services-page">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Page Title */}
        <div className="space-y-3 max-w-2xl text-left">
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">
            Expertise Frameworks
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0a1d37] tracking-tight leading-tight">
            Our Elite Suite of Tax Services
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed">
            Click on any specialty ledger option below to explore in-depth procedures, deductions, statutory filing parameters, and specialized advisory checklists.
          </p>
        </div>

        {/* Master services cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="comprehensive-services-grid">
          {SERVICES.map((serv) => (
            <div 
              key={serv.id}
              className="bg-white rounded-3xl border border-gray-150 shadow-sm p-6.5 text-left flex flex-col justify-between hover:shadow-xl hover:border-amber-300 transition-all group"
            >
              <div className="space-y-4">
                {/* Simulated icon block */}
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl w-fit">
                  <Landmark className="w-5 h-5 text-amber-600" />
                </div>
                
                <div className="space-y-1.5">
                  <h2 className="text-base font-extrabold font-sans text-gray-900 group-hover:text-amber-600 transition-colors">
                    {serv.title}
                  </h2>
                  <span className="block text-[10px] font-mono text-gray-400 font-semibold uppercase">
                    {serv.tagline}
                  </span>
                </div>

                <p className="text-xs text-paragraph leading-relaxed text-slate-650">
                  {serv.shortDescription}
                </p>

                {/* Bullets preview */}
                <ul className="space-y-1.5 pt-2">
                  {serv.bulletPoints.slice(0, 2).map((b, idx) => (
                    <li key={idx} className="flex gap-2 text-[11px] font-medium text-gray-500 items-start">
                      <span className="inline-block w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 shrink-0"></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA trigger linking to child directories */}
              <button
                onClick={() => handleSelectService(serv.route)}
                className="mt-6 pt-4 border-t border-gray-50 text-xs font-bold text-amber-600 hover:text-amber-700 font-sans flex items-center justify-between group cursor-pointer focus:outline-none"
              >
                <span>Explore Specialty Procedures</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

            </div>
          ))}
        </div>

        {/* FAQ redirection banner */}
        <div className="bg-gradient-to-br from-[#0a1d37] to-[#123963] text-white p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <span className="text-xs text-amber-400 font-mono font-bold uppercase tracking-widest block">Statutory FAQ Hub</span>
            <h3 className="text-base font-bold text-white">Have immediate filing timeline questions?</h3>
            <p className="text-xs text-slate-300 max-w-lg">
              Check our extensive database of verified explanations for standard standard deduction boundaries, record audits, and state franchise timelines.
            </p>
          </div>
          <button
            onClick={() => handleSelectService("faqs")}
            className="font-sans font-bold text-xs bg-amber-500 hover:bg-amber-600 text-slate-905 py-3 px-5 rounded-xl uppercase transition-colors shrink-0"
          >
            Access FAQ Vault
          </button>
        </div>

      </div>
    </div>
  );
}

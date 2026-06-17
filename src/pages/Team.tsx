/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Mail, Briefcase, Award, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import { TEAM } from "../data/taxData";

interface TeamProps {
  setTab: (tab: string) => void;
}

export default function Team({ setTab }: TeamProps) {
  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="meet-team-page">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Page Titles */}
        <div className="max-w-2xl text-left space-y-2">
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">
            IRS Licensed Advocates
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-900 tracking-tight leading-tight">
            Meet Our Financial Taskforce
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Our firm features credentialed Enrolled Agents and CPAs. Unlike basic software or regional preparers, we possess unlimited legal authorization to stand directly inside IRS proceedings to protect you.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="specialist-grid">
          {TEAM.map((member) => (
            <div 
              key={member.id}
              className="bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl hover:border-amber-300 transition-all overflow-hidden flex flex-col md:flex-row"
            >
              {/* Profile Image Column */}
              <div className="md:w-5/12 relative aspect-[4/5] overflow-hidden shrink-0">
                <img 
                  src={member.image} 
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Credentials Badge absolute overlay on image */}
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-amber-400 text-[8px] font-mono font-bold uppercase tracking-wider py-1 px-2.5 rounded-md border border-amber-500/20 shadow-md">
                  {member.certifications[0]}
                </div>
              </div>

              {/* Profile info Column */}
              <div className="p-6 md:p-6.5 flex-1 flex flex-col justify-between text-left space-y-4">
                <div className="space-y-2">
                  <div className="space-y-0.5">
                    <h2 className="text-base font-extrabold font-sans text-gray-950">
                      {member.name}
                    </h2>
                    <span className="block text-xs font-mono font-bold text-amber-700 uppercase">
                      {member.role}
                    </span>
                  </div>

                  {/* Exp credential badge */}
                  <div className="flex gap-4 text-[10px] font-semibold text-gray-400">
                    <span>Experience: <strong className="text-gray-700 font-mono">{member.experienceYears} Years</strong></span>
                  </div>

                  <p className="text-xs text-gray-550 leading-relaxed text-slate-600 font-sans">
                    {member.bio}
                  </p>
                </div>

                {/* Info block lists */}
                <div className="space-y-3 pt-3 border-t border-gray-50">
                  <span className="block text-[9px] font-mono font-bold uppercase tracking-widest text-[#0f3057]">
                    Expertise Priorities
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {member.expertise.map((exp, idx) => (
                      <span 
                        key={idx}
                        className="text-[9px] font-sans font-bold text-slate-800 bg-gray-100 hover:bg-amber-50 px-2 py-0.5 rounded transition-colors"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-[10px] font-mono font-medium text-gray-500">
                    <Mail className="w-3.5 h-3.5 text-amber-500" />
                    <a href={`mailto:${member.email}`} className="hover:text-amber-600 underline">
                      {member.email}
                    </a>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Advisory block bottom */}
        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <h3 className="text-base font-bold text-[#0a1d37]">Not sure which advocate fits your situation?</h3>
            <p className="text-xs text-gray-500 max-w-lg">
              Coordinate brief telephone diagnostic briefs directly with foundation owner Jack Kapphahn. We will assign the ideal EA or CPA based on your corporate or dispute complexity.
            </p>
          </div>
          <button
            onClick={() => setTab("contact")}
            className="flex items-center gap-1.5 bg-[#0f3057] hover:bg-[#1a4b82] text-white font-sans font-bold text-xs py-3 px-5.5 rounded-xl uppercase transition-colors shrink-0"
          >
            Request Diagnostic Matchup
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}

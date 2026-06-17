/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, CheckCircle, Shield, Sparkles, Building2, UserCheck, AlertTriangle, MessageSquare, Landmark, Award } from "lucide-react";
import { SERVICES, CASE_STUDIES, REVIEWS, FIRM_INFO } from "../data/taxData";
import TaxCalculator from "../components/TaxCalculator";
import DocumentChecklist from "../components/DocumentChecklist";
import ConsultationForm from "../components/ConsultationForm";

interface HomeProps {
  setTab: (tab: string) => void;
}

export default function Home({ setTab }: HomeProps) {
  const handleNav = (tabId: string) => {
    setTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-[#fcfdfe] font-sans" id="home-view-canvas">
      
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-br from-white to-slate-100 text-slate-900 py-20 px-6 lg:px-8 overflow-hidden text-left border-b border-slate-200" id="hero-section">
        {/* Subtle decorative background gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 left-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text coordinates */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-150 text-blue-700 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full select-none">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-blue-600" />
              <span>East Texas Premier Tax Advisory & IRS Representation</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold font-sans tracking-tight text-blue-950 leading-tight">
              Accurate Tax Filing.<br />
              <span className="text-blue-700 font-serif italic">Strategic Tax Savings.</span><br />
              Trusted Representation.
            </h1>

            <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl font-light">
              Navigate filing complex individual forms and state/federal corporate filings with confidence. Led by Enrolled Agent Jack Kapphahn, we stand directly between you and the IRS to safeguard your wealth and simplify your legal obligations.
            </p>

            {/* Quick value tags list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm font-semibold pt-1 text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-700 shrink-0" />
                <span>IRS credentialed Enrolled Agents (EA)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Texas S-Corp/LLC Allocation Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Audit Defense & Representation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Complete E-file Guarantee</span>
              </div>
            </div>

            {/* Trigger actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => handleNav("contact")}
                className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-sans font-bold text-sm py-3.5 px-6.5 rounded-full uppercase shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                Schedule Diagnostic Audit
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById("home-calculator-anchor");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center justify-center gap-2 bg-transparent hover:bg-slate-50 border-2 border-slate-200 hover:border-blue-700 py-3.5 px-6.5 rounded-full font-sans font-bold text-sm tracking-wide text-slate-700 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                Estimate S-Corp Savings
              </button>
            </div>
          </div>

          {/* Hero right-side visual credentials card */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="bg-white p-6.5 rounded-2xl border border-slate-200 shadow-2xl relative space-y-5">
              <div className="absolute -top-3 -right-3 bg-blue-50 text-blue-750 border border-blue-200 text-[10px] font-mono font-extrabold py-1 px-3 rounded-full uppercase shadow-md">
                EST. 1998
              </div>
              
              <div className="grid grid-cols-3 gap-3 border-b border-slate-100 pb-4">
                <div className="text-left">
                  <span className="block text-xl font-black font-mono text-blue-700">28+</span>
                  <span className="block text-[9px] text-slate-400 uppercase tracking-widest mt-0.5">Years Experience</span>
                </div>
                <div className="text-left border-l border-slate-150 pl-3">
                  <span className="block text-xl font-black font-mono text-emerald-600">10k+</span>
                  <span className="block text-[9px] text-slate-400 uppercase tracking-widest mt-0.5">Returns Filed</span>
                </div>
                <div className="text-left border-l border-slate-150 pl-3">
                  <span className="block text-xl font-black font-mono text-slate-900">100%</span>
                  <span className="block text-[9px] text-slate-400 uppercase tracking-widest mt-0.5">Secure Handling</span>
                </div>
              </div>

              <div className="space-y-3.5 text-left text-xs text-slate-650">
                <span className="block text-[10px] font-bold text-blue-900 uppercase tracking-widest">
                  Firm Credentials & Licensing
                </span>
                <div className="flex gap-2.5 items-start">
                  <div className="p-1 bg-blue-50 text-blue-700 rounded shrink-0">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold block text-blue-950 text-xs text-left">Credentialed Enrolled Agent (IRS)</span>
                    <span className="text-[10px] text-slate-500 text-left block">Unlimited legal defense and negotiation privileges on Audit hearings.</span>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <div className="p-1 bg-blue-50 text-blue-700 rounded shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold block text-blue-950 text-xs text-left">Texas CPA Coordination</span>
                    <span className="text-[10px] text-slate-500 text-left block">Complete multi-entity corporate structuring support and franchise compliance.</span>
                  </div>
                </div>
              </div>

              {/* Contact box short */}
              <div className="bg-slate-50 p-3 rounded-xl flex items-center justify-between text-xs text-slate-600 border border-slate-150">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>CPA & Enrolled Agent Staffed</span>
                </div>
                <button 
                  onClick={() => handleNav("team")}
                  className="font-bold text-blue-700 hover:underline cursor-pointer"
                >
                  Meet Team &rarr;
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro Statement */}
      <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 text-left" id="about-intro">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-mono font-bold uppercase text-blue-700 tracking-widest block">
            East Texas Financial Authority
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold font-sans text-slate-900 leading-tight">
            Defending Your Assets, Maximizing Your Refunds.
          </h2>
          <p className="text-xs font-mono font-bold text-slate-500 uppercase bg-slate-100 py-1.5 px-3 rounded w-fit inline-block">
            1515 Pine Tree Rd, Longview, TX
          </p>
          <div className="pt-2">
            <button 
              onClick={() => handleNav("about")}
              className="font-sans font-bold text-xs text-blue-800 hover:text-blue-900 flex items-center gap-1 hover:gap-2.5 transition-all cursor-pointer"
            >
              Learn about our 25+ Year Journey <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="lg:col-span-7 space-y-4 text-gray-600 text-sm leading-relaxed">
          <p>
            Welcome to <strong>Jack Kapphahn Roadrunner Tax</strong>. Since 1998, our financial specialists have served individuals, contractor professionals, and local small businesses throughout the East Texas area. We are built on a framework of unyielding accuracy and relentless advocacy.
          </p>
          <p>
            Unlike automated online preparation programs or standard franchise branches staffed by temporary workers with raw certificates, our roster includes a credentialed <strong>IRS Enrolled Agent</strong> and a licensed <strong>CPA</strong>. This represents the absolute highest Tier of legal authorization, permitting us to stand directly inside IRS proceedings as your designated attorney of record.
          </p>
        </div>
      </section>

      {/* 3. Tax Services overview card grid */}
      <section className="bg-gray-50/50 border-y border-gray-100 py-20 px-6 lg:px-8 text-left" id="services-preview">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="text-left space-y-2">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-widest block">Core Competencies</span>
              <h2 className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-blue-950">
                Comprehensive Shield of Tax Services
              </h2>
              <p className="text-gray-500 text-xs md:text-sm max-w-xl">
                Every client receives customized deduction checks and structured planning. Explore our dedicated specialty departments:
              </p>
            </div>
            <button
              onClick={() => handleNav("services")}
              className="font-sans font-bold text-xs uppercase bg-blue-700 text-white py-3 px-6 rounded-full hover:bg-blue-800 transition-colors shrink-0 cursor-pointer shadow-sm"
            >
              Analyze All Services
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.slice(0, 4).map((service) => (
              <div 
                key={service.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all p-6 text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-700 w-fit">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
                
                <button
                  onClick={() => handleNav(service.route)}
                  className="font-sans font-bold text-xs text-blue-700 hover:text-blue-800 hover:underline mt-5 pt-3 border-t border-gray-100 flex items-center justify-between group cursor-pointer"
                >
                  <span>Select Service</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Highlights why choose us */}
      <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto text-left" id="highlights">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-widest block">The Roadrunner Difference</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950 tracking-tight">
              Why East Texas Clients Outsource to Our Firm
            </h2>
            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
              Tax laws evolve continuously. We keep you legally insulated while evaluating custom structure elections, corporate salaries, and transaction schedules.
            </p>

            <div className="space-y-4.5">
              {FIRM_INFO.values.map((v, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <div className="p-1 text-blue-700 bg-blue-50 rounded shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">{v.title}</span>
                    <span className="text-[11px] text-gray-500 leading-relaxed block mt-0.5">{v.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 p-8 md:p-10 rounded-2xl text-white relative border border-blue-800 shadow-xl">
            {/* Absolute accent */}
            <div className="absolute top-6 right-6 text-blue-500 shrink-0">
              <Shield className="w-12 h-12 opacity-15" />
            </div>

            <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">IRS Protection Oath</span>
            <h3 className="text-xl md:text-2xl font-bold font-sans mt-1 text-white">Unlimited Representation Privileges</h3>
            <p className="text-xs md:text-sm text-slate-300 mt-3.5 leading-relaxed">
              If the IRS sends a warning or selects your records for audit, you do not have to correspond with or visit their offices. By filing Form 2848 Power of Attorney with our firm, Jack Kapphahn EA receives direct duplicate notifications and represents you on all calls, meetings, and resolution negotiations.
            </p>
            <div className="pt-6 border-b border-white/5 pb-6 text-xs text-gray-200 mt-5 space-y-2">
              <span className="font-semibold block font-sans text-blue-450">The Power of an Enrolled Agent:</span>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                Unlike general tax-preparers, an Enrolled Agent is licensed by the federal government under strict vetting exams and is legally required to complete double the continuing educational credits of standard preparers.
              </p>
            </div>
            
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
              <div className="text-left">
                <span className="block text-[9px] font-mono text-slate-400">HAVE AN INTENSE IRS SQUEEZE?</span>
                <span className="text-xs font-bold text-white block mt-0.5">Contact Marcus Lopez, EA</span>
              </div>
              <button
                onClick={() => handleNav("tax-resolution")}
                className="bg-blue-600 hover:bg-blue-700 font-sans font-bold text-white text-xs py-3.5 px-5.5 rounded-lg uppercase transition-all tracking-wide cursor-pointer shadow-md shadow-blue-950/20 shrink-0"
              >
                Deploy Tax Resolution Options
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dynamic Tax Bracket Planner & Estimator */}
      <section className="bg-gray-50 border-y border-gray-100 py-20 px-4 md:px-8" id="home-calculator-anchor">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-widest inline-block">Interactive Planner Suite</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950">
              Compute Your S-Corp Advantage Live
            </h2>
            <p className="text-xs md:text-sm text-gray-550 leading-relaxed">
              Are you paying too much in self-employment taxes? Drag the controls in our custom calculator below to assess standard vs. S-Corp tax structures instantly.
            </p>
          </div>

          <TaxCalculator />
        </div>
      </section>

      {/* 6. Document Checklist Tool section */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto text-center" id="home-checklist">
        <div className="space-y-12">
          <div className="max-w-2xl mx-auto space-y-3 text-center">
            <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-widest inline-block">Preparation Compliance Wizard</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950">
              Build Your Safe Document Bundle
            </h2>
            <p className="text-xs md:text-sm text-gray-550 leading-relaxed">
              Don&apos;t leave vital deductors behind. Pick your filing status, check off items as you gather them, and download your checklist summary for our Longview office.
            </p>
          </div>

          <DocumentChecklist />
        </div>
      </section>

      {/* 7. Tax Problems We Help Solve */}
      <section className="bg-slate-900 text-white py-20 px-6 lg:px-8 border-y border-slate-800 text-left" id="tax-problems">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-left space-y-2">
            <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest block">IRS Resolution Center</span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-sans text-white">
              Critical IRS Roadblocks We Clear
            </h2>
            <p className="text-slate-400 text-xs md:text-sm max-w-xl font-light">
              Ignored IRS filings lead to severe asset seizures. We act as your buffer. Contact us if you are navigating:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: "p1", title: "Unfiled Back Tax Returns", desc: "Missing multiple years? We reconcile historical ledgers to file correct returns, avoiding default IRS calculations.", cta: "tax-resolution" },
              { id: "p2", title: "Compounding Tax Debts", desc: "Owe more than you can clear? We evaluate install systems and Offer in Compromise submissions to settle IRS balances.", cta: "tax-resolution" },
              { id: "p3", title: "IRS Audit Notifications", desc: "Received complex CP2000 or mail audit packets? Our credentialed Enrolled Agents reconstruct proofs to argue your case.", cta: "audit-assistance" },
              { id: "p4", title: "Wage / Bank Levies", desc: "Active garnishments sweeping your paycheck balance? We file emergency appeals to halt seizures and release bank holds.", cta: "tax-resolution" },
              { id: "p5", title: "S-Corp Salary Compliance", desc: "Owner payroll audits are standard. We optimize S-Corp structure salaries to secure self-employment tax reductions safely.", cta: "tax-planning" },
              { id: "p6", title: "Texas Franchise Mismatches", desc: "Failure to file Texas informational Franchise tax reports can lead to forfeiture of LLC standing. We file correct records.", cta: "business-prep" }
            ].map((prob) => (
              <div key={prob.id} className="bg-slate-850 hover:bg-slate-800 border border-slate-800 rounded-xl p-6 flex flex-col justify-between text-left transition-all">
                <div className="space-y-4">
                  <div className="p-2 w-fit bg-rose-500/10 text-rose-400 rounded-lg">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h3 className="text-slate-200 font-bold text-sm tracking-tight">{prob.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{prob.desc}</p>
                </div>
                
                <button
                  onClick={() => handleNav(prob.cta)}
                  className="mt-6 border-t border-slate-800/80 pt-3 text-[11px] font-mono text-blue-400 font-bold tracking-wider uppercase text-left hover:text-blue-300 flex items-center justify-between cursor-pointer"
                >
                  <span>Request Relief Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Success Stories snippets */}
      <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto text-left" id="success-overview">
        <div className="space-y-12">
          <div className="text-left space-y-2">
            <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-widest block">Audit Verified Outcomes</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950">
              Featured Tax Resolutions & Audits Reclaimed
            </h2>
            <p className="text-gray-550 text-xs md:text-sm max-w-xl font-light">
              Read real-world case outlines showing our strategy in action, resolving large-capital corporate calculations in Longview:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <div key={cs.id} className="bg-white rounded-2xl border border-slate-100 p-6.5 text-left shadow-md flex flex-col justify-between">
                <div>
                  <span className="block text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full w-fit border border-blue-100">
                    {cs.category}
                  </span>
                  <h3 className="text-blue-950 font-extrabold text-sm tracking-tight mt-3">
                    {cs.title}
                  </h3>
                  
                  <div className="mt-4 space-y-3.5 text-xs text-slate-650">
                    <p className="leading-relaxed">
                      <strong>Challenge:</strong> {cs.challenge.substr(0, 110)}...
                    </p>
                    <p className="leading-relaxed border-l-2 border-blue-600 pl-3">
                      <strong>Solution:</strong> {cs.solution.substr(0, 110)}...
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-50 bg-emerald-50/20 p-3 rounded-lg border border-emerald-100/30">
                  <span className="block text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Verified Resolution</span>
                  <span className="block text-[11px] font-semibold text-emerald-700 leading-relaxed mt-0.5">{cs.outcome}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center pt-2">
            <button
              onClick={() => handleNav("testimonials")}
              className="text-xs font-mono font-bold text-blue-900 hover:text-blue-850 border-b border-blue-900 pb-1 cursor-pointer"
            >
              Analyze more client success outcomes & testimonials &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 9. Contact Section CTA block */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-950 text-white py-14 px-6 lg:px-8 rounded-2xl max-w-7xl mx-auto shadow-2xl relative border-t border-blue-800 mb-20 text-left" id="consultation-lead-collector">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-mono font-bold text-blue-300 uppercase tracking-widest block">Lock in appointment</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
              Get an Expert Diagnostic Review of Your Taxes
            </h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
              Have our team inspect your historical records, map deductions, and verify if converting your commercial entity can shave off thousands of dollars of taxation. Schedule your 100% private phone session.
            </p>
            
            <div className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No obligation, confidential consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Actionable list of legitimate write-offs provided</span>
              </div>
            </div>
            
            <div className="pt-2">
              <p className="text-xs font-bold text-white inline-block bg-white/5 py-1.5 px-3.5 rounded-lg border border-white/10 font-mono">
                📞 CALL TO CHAT: +19037594700
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-6">
            <ConsultationForm />
          </div>
        </div>
      </section>

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Landmark, MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

interface FooterProps {
  setTab: (tab: string) => void;
}

export default function Footer({ setTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (tabId: string) => {
    setTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 font-sans" id="main-footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12" id="footer-grid">
        {/* Profile and Credo Column */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-700 text-white rounded-lg shadow-md">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-bold tracking-tight text-white text-base">
                JACK KAPPHAHN
              </span>
              <span className="block text-[10px] font-mono font-extrabold uppercase tracking-widest text-blue-400">
                ROADRUNNER TAX
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            For over two decades, helping individuals and businesses throughout East Texas navigate federal and state compliance with unyielding precision and absolute representation.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-blue-400 bg-blue-950/45 px-3 py-1.5 rounded-lg border border-blue-900 w-fit">
            <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
            <span>IRS Credentialed Enrolled Agent</span>
          </div>
        </div>

        {/* Major Service Links Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-blue-600 pl-2.5">
            Tax Services
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm" id="footer-services-links">
            <li>
              <button 
                onClick={() => handleLinkClick("individual-prep")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                Individual Tax Prep
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("business-prep")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                Business Tax Returns
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("tax-planning")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                Year-Round Tax Planning
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("tax-resolution")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                IRS Tax Relief & Debt Relief
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("audit-assistance")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                IRS Audit Defense & Representation
              </button>
            </li>
          </ul>
        </div>

        {/* Quick Agency Links Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-blue-600 pl-2.5">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm" id="footer-quick-links">
            <li>
              <button 
                onClick={() => handleLinkClick("about")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                About Jack Kapphahn
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("team")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                Our Specialist profiles
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("testimonials")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                Client success cases
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("faqs")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                Audit & Filing FAQs
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick("blog")}
                className="hover:text-white hover:underline transition-all duration-200 text-left focus:outline-none cursor-pointer"
              >
                Financial Insight Articles
              </button>
            </li>
          </ul>
        </div>

        {/* Business Office Coordinates Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-blue-600 pl-2.5">
            Contact & Office
          </h3>
          <ul className="flex flex-col gap-3.5 text-sm content-start" id="footer-contact-info">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <span className="text-slate-300">
                1515 Pine Tree Rd<br />
                Longview, TX 75604
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <a href="tel:+19037594700" className="text-slate-300 hover:text-white font-bold">
                +1 (903) 759-4700
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <a href="mailto:office@roadrunnertax.com" className="text-slate-300 hover:text-white text-xs font-mono">
                office@roadrunnertax.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-400">
                <span className="block text-slate-300">Mon - Fri: 8 AM - 6 PM</span>
                <span className="block">Sat: 9 AM - 3 PM (Tax Season Only)</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Under Footer Credit & Copyright Board */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-xs text-slate-500 text-center flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <span>
          &copy; {currentYear} Roadrunner Tax | All Rights Reserved. General education notice: Online info is advisory only.
        </span>
        <span className="font-semibold tracking-wider text-slate-400 font-mono">
          Licensed Enrolled Agent | Developed by <span className="text-blue-400">Serwizen.</span>
        </span>
      </div>
    </footer>
  );
}

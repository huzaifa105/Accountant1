/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, Menu, X, ChevronDown, Landmark, Calendar, ShieldAlert } from "lucide-react";

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function Header({ currentTab, setTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Meet The Team", id: "team" },
    { label: "Testimonials", id: "testimonials" },
    { label: "FAQs", id: "faqs" },
    { label: "Blog", id: "blog" },
  ];

  const subServices = [
    { label: "All Services Overview", id: "services" },
    { label: "Individual Tax Prep", id: "individual-prep" },
    { label: "Business Tax Prep", id: "business-prep" },
    { label: "Strategic Tax Planning", id: "tax-planning" },
    { label: "Tax Resolution & Relief", id: "tax-resolution" },
    { label: "IRS Audit Defense", id: "audit-assistance" },
  ];

  const handleNavClick = (tabId: string) => {
    setTab(tabId);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="w-full relative z-50 shadow-sm" id="main-header">
      {/* Top Banner Bar */}
      <div className="w-full bg-blue-900 text-white py-2 px-4 text-xs font-semibold sm:flex sm:justify-between sm:items-center sm:px-8 border-b border-blue-800">
        <div className="flex items-center justify-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Schedule Your Free Tax Consultation | Now Accepting Tax Season Appointments</span>
        </div>
        <div className="mt-1 sm:mt-0 flex items-center justify-center gap-4 text-white">
          <a href="tel:+19037594700" className="flex items-center gap-1 hover:text-blue-200 transition-colors">
            <Phone className="w-3.5 h-3.5 text-white" />
            <span>1515 Pine Tree Rd, Longview, TX • +1 (903) 759-4700</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="w-full bg-white border-b border-slate-200 py-4 px-4 md:px-8 flex justify-between items-center sticky top-0" id="header-navbar">
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 group text-left focus:outline-none"
          id="logo-button"
        >
          <div className="p-2.5 bg-blue-900 text-white rounded-lg shadow-sm group-hover:bg-blue-800 transition-colors">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <span className="block font-sans text-lg font-bold tracking-tight text-blue-950 uppercase leading-none">
              ROADRUNNER TAX
            </span>
            <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-semibold mt-0.5">
              Jack Kapphahn | Tax Planning Firm
            </span>
          </div>
        </button>

        {/* Regular Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6" id="desktop-nav-menu">
          <button
            onClick={() => handleNavClick("home")}
            className={`font-sans font-medium text-sm transition-colors py-2 ${
              currentTab === "home" ? "text-blue-700 border-b-2 border-blue-600 font-semibold" : "text-slate-600 hover:text-blue-700"
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleNavClick("about")}
            className={`font-sans font-medium text-sm transition-colors py-2 ${
              currentTab === "about" ? "text-blue-700 border-b-2 border-blue-600 font-semibold" : "text-slate-600 hover:text-blue-700"
            }`}
          >
            About
          </button>

          {/* Tax Services Dropdown */}
          <div className="relative">
            <button
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              className={`font-sans font-medium text-sm flex items-center gap-1 transition-colors py-2 ${
                subServices.some(s => s.id === currentTab) ? "text-blue-700 font-semibold" : "text-slate-600 hover:text-blue-700"
              }`}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {servicesDropdownOpen && (
              <div 
                className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2.5 flex flex-col z-50 text-left animate-fadeIn"
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                {subServices.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => handleNavClick(sub.id)}
                    className={`px-4 py-2 text-xs font-medium font-sans text-left transition-colors ${
                      currentTab === sub.id 
                        ? "bg-blue-50 text-blue-700 font-semibold border-l-4 border-blue-700" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick("team")}
            className={`font-sans font-medium text-sm transition-colors py-2 ${
              currentTab === "team" ? "text-blue-700 border-b-2 border-blue-600 font-semibold" : "text-slate-600 hover:text-blue-700"
            }`}
          >
            Our Team
          </button>

          <button
            onClick={() => handleNavClick("testimonials")}
            className={`font-sans font-medium text-sm transition-colors py-2 ${
              currentTab === "testimonials" ? "text-blue-700 border-b-2 border-blue-600 font-semibold" : "text-slate-600 hover:text-blue-700"
            }`}
          >
            Success Stories
          </button>

          <button
            onClick={() => handleNavClick("faqs")}
            className={`font-sans font-medium text-sm transition-colors py-2 ${
              currentTab === "faqs" ? "text-blue-700 border-b-2 border-blue-600 font-semibold" : "text-slate-600 hover:text-blue-700"
            }`}
          >
            FAQs
          </button>

          <button
            onClick={() => handleNavClick("blog")}
            className={`font-sans font-medium text-sm transition-colors py-2 ${
              currentTab === "blog" ? "text-blue-700 border-b-2 border-blue-600 font-semibold" : "text-slate-600 hover:text-blue-700"
            }`}
          >
            Tax Blog
          </button>

          <button
            onClick={() => handleNavClick("contact")}
            className={`font-sans font-medium text-sm transition-colors py-2 ${
              currentTab === "contact" ? "text-blue-700 border-b-2 border-blue-600 font-semibold" : "text-slate-600 hover:text-blue-700"
            }`}
          >
            Contact
          </button>
        </div>

        {/* Right Call-To-Action Desk items */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+19037594700"
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:border-blue-750 hover:bg-blue-50/50 rounded-xl transition-all duration-300"
          >
            <Phone className="w-4 h-4 text-blue-700" />
            <div className="text-left">
              <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">Direct Hotline</span>
              <span className="block text-sm font-bold font-sans text-slate-800">(903) 759-4700</span>
            </div>
          </a>

          <button
            onClick={() => handleNavClick("contact")}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-sans font-bold text-xs py-3 px-5 rounded-full uppercase shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            id="book-consultation-header"
          >
            <Calendar className="w-4 h-4" />
            Book Consultation
          </button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg focus:outline-none"
          id="mobile-menu-toggle"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Navigation Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-white border-b border-slate-200 py-4 px-6 flex flex-col gap-3.5 shadow-inner animate-slideDown absolute top-full left-0 z-40">
          <button
            onClick={() => handleNavClick("home")}
            className={`text-left font-sans font-medium text-base py-1.5 ${currentTab === "home" ? "text-blue-700 font-bold" : "text-slate-600"}`}
          >
            Home
          </button>
          
          <button
            onClick={() => handleNavClick("about")}
            className={`text-left font-sans font-medium text-base py-1.5 ${currentTab === "about" ? "text-blue-700 font-bold" : "text-slate-600"}`}
          >
            About Us
          </button>

          {/* Mobile sub list of services */}
          <div className="border-l-2 border-blue-100 pl-3 py-1 flex flex-col gap-2">
            <span className="text-xs font-bold font-sans uppercase tracking-widest text-blue-900">Services Pages</span>
            {subServices.map((sub) => (
              <button
                key={sub.id}
                onClick={() => handleNavClick(sub.id)}
                className={`text-left text-xs font-sans py-1 transition-colors ${
                  currentTab === sub.id ? "text-blue-700 font-semibold" : "text-slate-550 hover:text-blue-700"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleNavClick("team")}
            className={`text-left font-sans font-medium text-base py-1.5 ${currentTab === "team" ? "text-blue-700 font-bold" : "text-slate-600"}`}
          >
            Our Tax Team
          </button>

          <button
            onClick={() => handleNavClick("testimonials")}
            className={`text-left font-sans font-medium text-base py-1.5 ${currentTab === "testimonials" ? "text-blue-700 font-bold" : "text-slate-600"}`}
          >
            Success Stories
          </button>

          <button
            onClick={() => handleNavClick("faqs")}
            className={`text-left font-sans font-medium text-base py-1.5 ${currentTab === "faqs" ? "text-blue-700 font-bold" : "text-slate-600"}`}
          >
            FAQs
          </button>

          <button
            onClick={() => handleNavClick("blog")}
            className={`text-left font-sans font-medium text-base py-1.5 ${currentTab === "blog" ? "text-blue-700 font-bold" : "text-slate-600"}`}
          >
            Tax Blog
          </button>

          <button
            onClick={() => handleNavClick("contact")}
            className={`text-left font-sans font-medium text-base py-1.5 ${currentTab === "contact" ? "text-blue-700 font-bold" : "text-slate-600"}`}
          >
            Contact Details
          </button>

          <div className="border-t border-slate-100 pt-4 flex flex-col gap-2.5">
            <a
              href="tel:+19037594700"
              className="flex justify-center items-center gap-2 bg-slate-50 text-slate-800 font-sans font-semibold text-sm py-2.5 rounded-xl border border-slate-150"
            >
              <Phone className="w-4 h-4 text-blue-700" />
              Call (903) 759-4700
            </a>
            <button
              onClick={() => handleNavClick("contact")}
              className="w-full text-center bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm py-3 rounded-full shadow-md uppercase font-sans transition-colors"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

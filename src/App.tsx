/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AIChatbot from "./components/AIChatbot";
import AdminQueue from "./components/AdminQueue";

// Page Views
import Home from "./pages/Home";
import About from "./pages/About";
import Team from "./pages/Team";
import Services from "./pages/Services";
import IndividualTax from "./pages/IndividualTax";
import BusinessTax from "./pages/BusinessTax";
import TaxPlanning from "./pages/TaxPlanning";
import TaxResolution from "./pages/TaxResolution";
import IrsAudit from "./pages/IrsAudit";
import Testimonials from "./pages/Testimonials";
import Faq from "./pages/Faq";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";

export default function App() {
  const [currentTab, setTab] = useState<string>("home");

  // Handle direct scroll-to-top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentTab]);

  // Dynamic Routing mapping
  const renderActivePage = () => {
    switch (currentTab) {
      case "home":
        return <Home setTab={setTab} />;
      case "about":
        return <About setTab={setTab} />;
      case "team":
        return <Team setTab={setTab} />;
      case "services":
        return <Services setTab={setTab} />;
      case "individual-prep":
        return <IndividualTax setTab={setTab} />;
      case "business-prep":
        return <BusinessTax setTab={setTab} />;
      case "tax-planning":
        return <TaxPlanning setTab={setTab} />;
      case "tax-resolution":
        return <TaxResolution setTab={setTab} />;
      case "audit-assistance":
        return <IrsAudit setTab={setTab} />;
      case "testimonials":
        return <Testimonials setTab={setTab} />;
      case "faqs":
        return <Faq setTab={setTab} />;
      case "blog":
        return <Blog setTab={setTab} />;
      case "contact":
        return <Contact />;
      default:
        return <Home setTab={setTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#fcfdfe] text-gray-800 selection:bg-amber-500/30 selection:text-[#0f3057]" id="master-framework">
      {/* 1. Header Navigation */}
      <Header currentTab={currentTab} setTab={setTab} />

      {/* 2. Primary Page viewport wrapper inside a main element */}
      <main className="flex-grow w-full relative" id="page-render-containment">
        {renderActivePage()}
      </main>

      {/* 3. Universal Floating Widgets */}
      <AIChatbot />
      <AdminQueue />

      {/* 4. Universal Footer */}
      <Footer setTab={setTab} />
    </div>
  );
}

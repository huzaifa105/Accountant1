/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Pin, Phone, Mail, Clock, ShieldCheck, Landmark, CheckSquare, Sparkles } from "lucide-react";
import ConsultationForm from "../components/ConsultationForm";

export default function Contact() {
  const contactDetails = [
    { icon: <Pin className="w-5 h-5 text-amber-500" />, label: "Office Address", val: "1515 Pine Tree Rd, Longview, TX 75604, United States", note: "Located in Pine Tree Plaza. Free client customer parking." },
    { icon: <Phone className="w-5 h-5 text-amber-500" />, label: "Direct Support Telephone", val: "+19037594700", note: "Click to call. Staffed by localized EA/CPA coordinators." },
    { icon: <Mail className="w-5 h-5 text-amber-500" />, label: "Secured Electronic Mail", val: "jack@roadrunnertax.net", note: "Filing and encryption guidelines apply to attachment slips." },
    { icon: <Clock className="w-5 h-5 text-amber-500" />, label: "Filing Season Office Hours", val: "Mon - Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 2:00 PM", note: "Appointments recommended for physical in-office reviews." }
  ];

  return (
    <div className="w-full bg-[#fcfdfe] py-16 px-6 lg:px-8 font-sans text-left" id="contact-coordinates-page">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Page title */}
        <div className="space-y-3 max-w-2xl text-left">
          <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-widest block">
            Client Liaison Center
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold font-sans text-gray-950 tracking-tight leading-tight">
            Schedule a Diagnostic Tax Audit Review
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Ready to secure your returns or resolve complex back-tax notices? Book a review with Jack Kapphahn EA or Melissa Andrews CPA. Use our scheduler or ring our service desks below.
          </p>
        </div>

        {/* Form and Contact splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact coordinates info left */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono font-extrabold text-amber-600 uppercase tracking-widest block">
              Physical Location & Support
            </span>

            <div className="space-y-4">
              {contactDetails.map((det, i) => (
                <div key={i} className="bg-white p-4.5 rounded-2xl border border-gray-150 shadow-xs flex gap-4 text-left">
                  <div className="p-3 bg-amber-50 rounded-xl text-amber-600 shrink-0 h-fit">
                    {det.icon}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-[#0f3057] uppercase tracking-wider block">{det.label}</span>
                    {det.label === "Direct Support Telephone" ? (
                      <a href={`tel:${det.val}`} className="text-xs font-extrabold text-amber-600 hover:underline block">
                        {det.val}
                      </a>
                    ) : (
                      <span className="text-xs font-bold text-gray-900 block leading-relaxed">{det.val}</span>
                    )}
                    <span className="text-[10px] text-gray-500 block leading-relaxed">{det.note}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Embed realistic location outline and reference */}
            <div className="space-y-3 pt-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0f3057] block">
                Office Coordinates (GPS Reference Map)
              </span>
              <div className="w-full h-44 rounded-2xl overflow-hidden border border-gray-150 shadow-sm relative">
                {/* Standard map embed using Longview TX coordinates */}
                <iframe
                  title="Jack Kapphahn Roadrunner Tax Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3345.2471929972306!2d-94.7937311!3d32.4975739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86363eed248b6def%3A0x6eedbb41a0b3687b!2s1515%20Pine%20Tree%20Rd%2C%20Longview%2C%20TX%2075604%2C%20USA!5e0!3m2!1sen!2sus!4v1700000000000"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Consultation booking scheduler form right */}
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>

        </div>

        {/* Security standards bottom banner */}
        <div className="bg-gray-50 p-6.5 rounded-3xl border border-gray-150 flex flex-col sm:flex-row items-start gap-4 text-left">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-xs font-extrabold text-[#0f3057]">
              Gramm-Leach-Bliley Act (GLBA) Security Standards Enforced
            </span>
            <p className="text-[11px] text-gray-550 leading-relaxed text-gray-500">
              We take taxpayer record confidentiality seriously. All financial statements, W-2 spreadsheets, IRS audit letters, and personal identifier data routed through our scheduling forms are insulated with AES-256 standard encryption keys. Physical storage in our Longview office complies with federal physical and electronic guardrail requirements.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

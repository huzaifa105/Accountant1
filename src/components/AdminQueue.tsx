/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Database, ShieldCheck, Mail, Phone, Clock, RefreshCw, KeyRound, Check, HelpCircle, FileSpreadsheet } from "lucide-react";
import { ConsultationRequest } from "../types";

export default function AdminQueue() {
  const [isOpen, setIsOpen] = useState(false);
  const [bookings, setBookings] = useState<ConsultationRequest[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [syncing, setSyncing] = useState(false);

  const fetchQueueData = async () => {
    setSyncing(true);
    try {
      const [bookingsRes, leadsRes] = await Promise.all([
        fetch("/api/bookings"),
        fetch("/api/leads")
      ]);

      if (bookingsRes.ok && leadsRes.ok) {
        const bookingsData = await bookingsRes.json();
        const leadsData = await leadsRes.json();
        setBookings(bookingsData.bookings || []);
        setLeads(leadsData.leads || []);
      }
    } catch (err) {
      console.error("Diagnostic sync error in Admin Queue:", err);
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchQueueData();
    }
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans text-left" id="live-staff-dashboard-control">
      {/* Small floating key link */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#1c2e46]/90 backdrop-blur-md border border-gray-700 hover:bg-[#0f1d30] text-amber-500 hover:text-amber-400 text-[10px] font-mono font-extrabold uppercase py-2 px-3.5 rounded-xl shadow-2xl transition-all select-none"
        id="toggle-staff-desk-drawer"
      >
        <KeyRound className="w-3.5 h-3.5" />
        <span>Staff Queue Drawer ({bookings.length + leads.length || "Live"})</span>
      </button>

      {/* Admin Panel Drawer */}
      {isOpen && (
        <div 
          className="absolute bottom-12 left-0 w-[350px] md:w-[480px] max-h-[480px] bg-slate-900 border border-slate-850 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-slideUp text-gray-100"
          id="staff-desk-drawer-pnl"
        >
          {/* Header */}
          <div className="bg-[#0b1727] p-4 flex items-center justify-between border-b border-amber-500/30">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-amber-500" />
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-white">
                  Roadrunnertax CRM Dashboard
                </span>
                <span className="block text-[8px] font-mono text-gray-400">
                  Direct live view of in-memory server database
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={fetchQueueData}
                disabled={syncing}
                className="p-1 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-white/5 transition-all focus:outline-none"
                aria-label="Refresh live data"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs text-gray-400 hover:text-white focus:outline-none px-2 py-1 bg-white/5 hover:bg-white/10 rounded-md"
              >
                Close
              </button>
            </div>
          </div>

          {/* Drawer Body Scroll */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar bg-slate-900/95">
            
            {/* Disclaimer */}
            <div className="bg-amber-500/10 border border-amber-500/20 text-[10px] leading-relaxed p-3 rounded-xl text-amber-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>CRM Sandbox View:</strong> This panel is rendered exclusively in the developer environment. Submit a form on the Contact page, then click refresh here to verify direct server write-backs.
              </span>
            </div>

            {/* Bookings Queue section */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber-500 uppercase block pb-1 border-b border-slate-800">
                1. Secure Reservation Influx ({bookings.length})
              </span>
              
              <div className="space-y-2.5">
                {bookings.map((book) => (
                  <div key={book.id} className="bg-slate-850 p-3 rounded-xl border border-slate-800/60 text-xs space-y-2 text-left">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-gray-100 block">{book.name}</span>
                        <span className="text-[9px] text-[#f5a623] font-medium font-mono">{book.serviceType}</span>
                      </div>
                      <span className={`text-[8px] font-mono font-semibold py-0.5 px-2 rounded-md ${
                        book.status === "Confirmed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" : "bg-amber-500/10 text-amber-500 border border-amber-500/25"
                      }`}>
                        {book.status}
                      </span>
                    </div>

                    <p className="text-[10px] text-gray-400 italic font-medium pt-1 border-t border-slate-800/40">
                      &ldquo;{book.message}&rdquo;
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[9px] font-mono text-gray-400 pt-1">
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-amber-500" /> {book.phone}</span>
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-amber-500" /> {book.email}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-amber-500" /> {book.preferredDate} @ {book.preferredTime}</span>
                    </div>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <p className="text-xs text-slate-500 italic py-2">No active bookings received. Try submitting a form!</p>
                )}
              </div>
            </div>

            {/* General Lead Influx */}
            <div className="space-y-3 pt-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#a5c4e3] uppercase block pb-1 border-b border-slate-800">
                2. Direct Contact Form Leads ({leads.length})
              </span>
              
              <div className="space-y-2.5">
                {leads.map((lead) => (
                  <div key={lead.id} className="bg-slate-850 p-3 rounded-xl border border-slate-800/40 text-xs text-left space-y-1.5">
                    <div className="flex justify-between">
                      <span className="font-bold text-gray-200">{lead.name}</span>
                      <span className="text-[8px] font-mono text-gray-500">{new Date(lead.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 bg-slate-900/50 p-2 rounded">
                      {lead.message}
                    </p>
                    <div className="flex gap-3 text-[9px] font-mono text-[#a5c4e3]">
                      <span>Ph: {lead.phone}</span>
                      <span>Email: {lead.email}</span>
                    </div>
                  </div>
                ))}
                {leads.length === 0 && (
                  <p className="text-xs text-slate-500 italic py-2">No contact form entries recorded.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

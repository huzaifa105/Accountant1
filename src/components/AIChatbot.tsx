/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Landmark, AlertCircle, Sparkles, Loader2 } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-1",
      role: "model",
      content: "Hello! I am **Roadrunner**, the Senior AI Tax Advisor at Jack Kapphahn Roadrunner Tax. 🚀\n\nI can help explain general IRS tax codes, calculate S-Corp restructuring advantages, detail required checklists, or help you book a formal tax review. \n\nWhat can I clarify for you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: "user_" + Math.random().toString(36).substr(2, 9),
      role: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Package messages history for context
      const historyPayload = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historyPayload })
      });

      if (!res.ok) {
        throw new Error("Failed to communicate with the tax server.");
      }

      const data = await res.json();

      const modelReply: ChatMessage = {
        id: "ai_" + Math.random().toString(36).substr(2, 9),
        role: "model",
        content: data.reply || "I am currently updating my records. Please ring our physical office at (903) 759-4700 for direct help.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, modelReply]);
    } catch (err) {
      console.error("AI Chat trigger error:", err);
      const errorReply: ChatMessage = {
        id: "err_" + Math.random().toString(36).substr(2, 9),
        role: "model",
        content: "Drafting connection error. I spent too much time reviewing IRS notices! Please try sending that again, or request a review directly on the Contact page.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorReply]);
    } finally {
      setIsLoading(false);
    }
  };

  // Safe markdown highlighting parser
  const renderMessageContent = (text: string) => {
    return text.split("\n").map((line, idx) => {
      // Bold replacement **with**
      let elements: React.ReactNode = line;
      if (line.includes("**")) {
        const parts = line.split("**");
        elements = parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="text-[#0a1d37] font-extrabold">{part}</strong> : part);
      }
      return (
        <p key={idx} className="mb-2 leading-relaxed text-xs">
          {elements}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans text-left" id="floating-ai-chatbot">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-[#0f3057] hover:bg-amber-500 text-white hover:text-slate-900 font-bold p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 select-none focus:outline-none focus:ring-4 focus:ring-amber-300 border-2 border-white"
          id="chat-toggle-bubble"
        >
          <MessageSquare className="w-6 h-6 animate-pulse" />
          <span className="max-w-0 overflow-hidden md:max-w-xs group-hover:max-w-xs transition-all duration-500 text-xs tracking-wider uppercase inline-block whitespace-nowrap">
            Tax Assistant
          </span>
        </button>
      )}

      {/* Floating Chat Dialogue Interface */}
      {isOpen && (
        <div 
          className="w-[360px] md:w-[410px] h-[520px] bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden flex flex-col transition-all duration-300 animate-slideUp"
          id="chat-dialogue-box"
        >
          {/* Header Panel */}
          <div className="bg-[#0f3057] p-4 flex items-center justify-between text-white border-b-2 border-amber-500">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500 text-slate-900 rounded-lg">
                <Landmark className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block text-sm font-bold tracking-tight text-white">
                  Roadrunner Advisor AI
                </span>
                <span className="block text-[8px] font-mono font-semibold uppercase tracking-widest text-[#a5c4e3] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-ping"></span>
                  IRS trained advisor
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Minimize Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Containment */}
          <div 
            ref={chatContainerRef}
            className="flex-1 bg-gradient-to-b from-gray-50/50 to-white px-4 py-5 overflow-y-auto space-y-4 custom-scrollbar"
            id="chat-messages-scroll"
          >
            {/* General Disclaimer Badge */}
            <div className="bg-gray-100 border border-gray-200 text-gray-500 text-[10px] leading-relaxed p-3 rounded-2xl flex items-start gap-2 max-w-sm mx-auto shadow-sm">
              <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <span>
                <strong>Educational Notice:</strong> Educational dialogue only. Professional CPA/EA legal advisory is only established after signing a formal client engagement contract.
              </span>
            </div>

            {/* Render items mapped */}
            {messages.map((msg) => {
              const matchesAI = msg.role === "model";
              return (
                <div 
                  key={msg.id}
                  className={`flex items-start gap-2.5 max-w-[85%] ${matchesAI ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right"}`}
                >
                  {matchesAI && (
                    <div className="p-1.5 bg-amber-500 text-slate-905 rounded-lg mt-1 shadow-sm shrink-0">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}
                  
                  <div className="space-y-1">
                    <div 
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                        matchesAI 
                          ? "bg-white border border-gray-100 text-gray-750 rounded-tl-none" 
                          : "bg-[#0f3057] text-white rounded-tr-none"
                      }`}
                    >
                      {renderMessageContent(msg.content)}
                    </div>
                    <span className="block text-[9px] font-mono text-gray-400 px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Waiting loader spinner */}
            {isLoading && (
              <div className="flex items-center gap-2.5 max-w-[85%] mr-auto text-left animate-pulse">
                <div className="p-1.5 bg-gray-200 text-gray-400 rounded-lg mt-1 shrink-0">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                </div>
                <div className="p-3 bg-gray-105 border border-gray-100 rounded-2xl rounded-tl-none text-xs text-gray-400 italic font-medium">
                  Reviewing state/federal tax parameters...
                </div>
              </div>
            )}
          </div>

          {/* Submission Input bar */}
          <form 
            onSubmit={handleSendMessage}
            className="p-3.5 border-t border-gray-100 bg-white flex items-center gap-2.5"
            id="chat-input-form"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask a question (e.g. 'How do I start an LLC?')"
              className="flex-1 border border-gray-200 py-2.5 px-4.5 rounded-2xl text-xs focus:ring-2 focus:ring-[#0f3057] focus:border-[#0f3057] outline-none"
              disabled={isLoading}
              maxLength={250}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-2.5 bg-[#0f3057] hover:bg-amber-500 text-white hover:text-slate-900 rounded-2xl transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-[#0f3057] disabled:hover:text-white"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

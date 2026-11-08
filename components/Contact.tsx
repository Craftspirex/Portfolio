"use client";

import { useState } from "react";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  MessageSquare,
  Briefcase,
} from "lucide-react";
import confetti from "canvas-confetti";
import Reveal from "@/components/Reveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "Client Project",
    budget: "$1,000 - $3,000",
    message: "",
    website_honeypot: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry. Please try again.");
      }

      setSuccess(data.message || "Your message has been sent successfully!");
      setFormData({
        name: "",
        email: "",
        inquiryType: "Client Project",
        budget: "$1,000 - $3,000",
        message: "",
        website_honeypot: "",
      });

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#2563EB", "#22D3EE", "#8B5CF6", "#ffffff"],
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Please contact rayanzaib.support@gmail.com directly.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-[#101A2D]/40 border-t border-[#1E293B] relative" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14">
          
          {/* Left Column: Context & Direct Contact Links */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <Reveal direction="right">
              <div>
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono tracking-widest text-[#22D3EE] uppercase mb-2.5 sm:mb-3 font-semibold">
                  <MessageSquare size={15} />
                  <span>INITIATE CONTACT</span>
                </div>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F8FAFC] mb-4 sm:mb-6">
                  Let&apos;s build{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                    together.
                  </span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] leading-relaxed mb-6 sm:mb-8 font-normal">
                  Whether you have a freelance project, need a custom AI product built, want to discuss a partnership, or are exploring remote opportunities, reach out directly.
                </p>

                {/* Direct Reach-Out Cards */}
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  <a
                    href="mailto:rayanzaib.support@gmail.com"
                    className="p-3.5 sm:p-5 rounded-xl border border-[#1E293B] bg-[#0C1424] hover:border-[#22D3EE]/50 transition-colors flex items-center justify-between group shadow-md"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#2563EB]/15 flex items-center justify-center text-[#22D3EE] border border-[#22D3EE]/30 shrink-0">
                        <Mail size={18} />
                      </div>
                      <div>
                        <span className="text-[10px] sm:text-xs font-mono uppercase text-[#94A3B8] block font-medium">
                          Business &amp; Client Inquiries
                        </span>
                        <strong className="text-xs sm:text-sm md:text-base font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors break-all sm:break-normal">
                          rayanzaib.support@gmail.com
                        </strong>
                      </div>
                    </div>
                    <ExternalLink size={14} className="text-[#64748B] group-hover:text-[#22D3EE] shrink-0 ml-2" />
                  </a>

                  <a
                    href="mailto:rayanzaib.support@gmail.com"
                    className="p-3.5 sm:p-5 rounded-xl border border-[#1E293B] bg-[#0C1424] hover:border-[#22D3EE]/50 transition-colors flex items-center justify-between group shadow-md"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-white/5 flex items-center justify-center text-[#94A3B8] border border-white/10 shrink-0">
                        <Mail size={18} />
                      </div>
                      <div>
                        <span className="text-[10px] sm:text-xs font-mono uppercase text-[#94A3B8] block font-medium">
                          Creator &amp; Media Collaborations
                        </span>
                        <strong className="text-xs sm:text-sm md:text-base font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors break-all sm:break-normal">
                          rayanzaib.support@gmail.com
                        </strong>
                      </div>
                    </div>
                    <ExternalLink size={14} className="text-[#64748B] group-hover:text-[#22D3EE] shrink-0 ml-2" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/rayan-zaib-225b5a328/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 sm:p-5 rounded-xl border border-[#1E293B] bg-[#0C1424] hover:border-[#22D3EE]/50 transition-colors flex items-center justify-between group shadow-md"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#0077b5]/15 flex items-center justify-center text-[#0077b5] border border-[#0077b5]/30 shrink-0">
                        <Briefcase size={18} />
                      </div>
                      <div>
                        <span className="text-[10px] sm:text-xs font-mono uppercase text-[#94A3B8] block font-medium">
                          Professional Network
                        </span>
                        <strong className="text-xs sm:text-sm md:text-base font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors break-all sm:break-normal">
                          linkedin.com/in/rayan-zaib-225b5a328
                        </strong>
                      </div>
                    </div>
                    <ExternalLink size={14} className="text-[#64748B] group-hover:text-[#22D3EE] shrink-0 ml-2" />
                  </a>
                </div>
              </div>

              <div className="text-xs sm:text-[13px] font-mono text-[#64748B] pt-4 sm:pt-6 border-t border-[#1E293B]">
                <span>Response Window: Typically within 24–48 hours</span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <Reveal direction="left">
              <div className="p-6 sm:p-8 md:p-10 rounded-3xl border border-[#1E293B] bg-[#0C1424] shadow-2xl relative">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#F8FAFC] mb-2">
                  Send an Inquiry
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-[#94A3B8] mb-5 sm:mb-6">
                  Fill in the details below. Direct founder inquiry verification is active.
                </p>

                {success && (
                  <div className="mb-6 p-4 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/35 text-[#22D3EE] flex items-start gap-3 text-sm">
                    <CheckCircle2 size={19} className="shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-semibold">Message Delivered</strong>
                      {success}
                    </div>
                  </div>
                )}

                {error && (
                  <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/35 text-red-400 flex items-start gap-3 text-sm">
                    <AlertCircle size={19} className="shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-semibold">Submission Issue</strong>
                      {error}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Honeypot field (hidden from real users) */}
                  <input
                    type="text"
                    name="website_honeypot"
                    value={formData.website_honeypot}
                    onChange={(e) => setFormData({ ...formData, website_honeypot: e.target.value })}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs sm:text-[13px] font-mono uppercase text-[#94A3B8] mb-1.5 sm:mb-2 font-medium">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-[#101A2D] border border-[#1E293B] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors placeholder:text-[#64748B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-[13px] font-mono uppercase text-[#94A3B8] mb-1.5 sm:mb-2 font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. sarah@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-[#101A2D] border border-[#1E293B] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors placeholder:text-[#64748B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs sm:text-[13px] font-mono uppercase text-[#94A3B8] mb-1.5 sm:mb-2 font-medium">
                        Inquiry Type
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-[#101A2D] border border-[#1E293B] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                      >
                        <option value="Client Project">Client Web / Shopify Project</option>
                        <option value="AI Product Development">AI Product Development</option>
                        <option value="Sponsorship / Partnership">Sponsorship &amp; Brand Partnership</option>
                        <option value="Remote Job Opportunity">Remote Job Opportunity</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-[13px] font-mono uppercase text-[#94A3B8] mb-1.5 sm:mb-2 font-medium">
                        Estimated Budget (Optional)
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-[#101A2D] border border-[#1E293B] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                      >
                        <option value="Under $1,000">Under $1,000</option>
                        <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                        <option value="$3,000 - $7,000">$3,000 - $7,000</option>
                        <option value="$7,000+">$7,000+</option>
                        <option value="Not applicable / Employment">Not applicable / Discussion</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-[13px] font-mono uppercase text-[#94A3B8] mb-1.5 sm:mb-2 font-medium">
                      Message / Project Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about your product, timeline, or what you're seeking to achieve..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-[#101A2D] border border-[#1E293B] text-[#F8FAFC] text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors resize-none placeholder:text-[#64748B]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white hover:opacity-95 shadow-lg shadow-[#2563EB]/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-98"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Sending inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";

interface ProjectInquiryModalProps {
  open: boolean;
  initialScope?: string;
  onClose: () => void;
}

export default function ProjectInquiryModal({
  open,
  initialScope,
  onClose,
}: ProjectInquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [scope, setScope] = useState(initialScope || "Architecture");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setLocation("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a project inquiry"
      onClick={resetAndClose}
      className="drawer-backdrop-in fixed inset-0 z-[100] flex items-center justify-center bg-black/78 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel-in relative w-full max-w-lg rounded-[4px] border border-[#f4f1ea]/12 bg-[#0b0c0d] p-8 text-[#f4f1ea] shadow-2xl sm:p-10"
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-6 top-6 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f4f1ea]/16 text-[#f4f1ea]/70 transition-colors hover:border-[#f4f1ea]/45 hover:text-[#f4f1ea]"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#b84a39]/40 bg-[#b84a39]/15 text-[#b84a39]">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="font-display mt-6 text-4xl font-bold tracking-[-0.03em]">
              Inquiry{" "}
              <span className="font-serif-accent italic font-normal text-[#f4f1ea]/92">
                received
              </span>
            </h3>
            <p className="mx-auto mt-3 max-w-xs text-sm font-light leading-relaxed text-[#f4f1ea]/70">
              Thank you, {name}. Our principals will respond within 48 hours to
              arrange an introductory conversation.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-8 cursor-pointer rounded-full border border-[#f4f1ea]/24 px-7 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#f4f1ea] uppercase transition-colors hover:border-[#b84a39] hover:bg-[#b84a39]"
            >
              Return to Studio
            </button>
          </div>
        ) : (
          <>
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              New Commission
            </p>
            <h3 className="font-display mt-2 text-4xl font-bold leading-none tracking-[-0.035em] sm:text-5xl">
              Start a{" "}
              <span className="font-serif-accent italic font-normal text-[#f4f1ea]/92">
                project
              </span>
            </h3>
            <p className="mt-3 text-sm font-light text-[#f4f1ea]/60">
              Tell us a little about your site, timeline, and ambitions.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full border-b border-[#f4f1ea]/22 bg-transparent pb-3 text-sm font-light text-[#f4f1ea] placeholder:text-[#f4f1ea]/38 transition-colors focus:border-[#b84a39] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full border-b border-[#f4f1ea]/22 bg-transparent pb-3 text-sm font-light text-[#f4f1ea] placeholder:text-[#f4f1ea]/38 transition-colors focus:border-[#b84a39] focus:outline-none"
              />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Site Location (e.g. Scottish Highlands)"
                className="w-full border-b border-[#f4f1ea]/22 bg-transparent pb-3 text-sm font-light text-[#f4f1ea] placeholder:text-[#f4f1ea]/38 transition-colors focus:border-[#b84a39] focus:outline-none"
              />

              <div className="flex flex-wrap gap-2 pt-2">
                {["Architecture", "Interior Design", "Full Build & Turnkey"].map(
                  (opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setScope(opt)}
                      className={`cursor-pointer border-b pb-1 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                        scope === opt
                          ? "border-[#b84a39] text-[#f4f1ea]"
                          : "border-transparent text-[#f4f1ea]/48 hover:text-[#f4f1ea]/85"
                      }`}
                    >
                      {opt}
                    </button>
                  )
                )}
              </div>

              <button
                type="submit"
                className="group mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#f4f1ea]/25 bg-transparent py-3.5 text-[11.5px] font-semibold tracking-[0.2em] text-[#f4f1ea] uppercase transition-all duration-300 hover:border-[#b84a39] hover:bg-[#b84a39]"
              >
                <span>Send Studio Inquiry</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import React, { useRef, useState } from "react";
import {
  FaCheck,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaRegCopy,
} from "react-icons/fa";
import ContactForm from "./ContactForm";
import {
  contactContent,
  contactInfo,
  type ContactIconKey,
} from "./data/contactData";

const iconMap: Record<ContactIconKey, React.ReactNode> = {
  email: <FaEnvelope className="h-5 w-5 shrink-0" aria-hidden="true" />,
  phone: <FaPhone className="h-5 w-5 shrink-0" aria-hidden="true" />,
  location: <FaMapMarkerAlt className="h-5 w-5 shrink-0" aria-hidden="true" />,
};

export default function Contact() {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable or denied
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 w-full scroll-mt-28 overflow-x-clip py-20"
    >
      {/* Full-width header matching About, Projects, Experience & Skills */}
      <div ref={refHeading} className="w-full">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={inViewHeading ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-4 px-6"
        >
          <h2 className="shrink-0 text-3xl font-[800] text-textWhite sm:text-5xl">
            {contactContent.heading}
          </h2>
          <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
        </motion.div>
      </div>

      {/* Main Content Grid */}
<div className="container mx-auto mt-14 grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 sm:mt-16 sm:px-6 lg:grid-cols-12 lg:px-8">        {/* Left Column: Contact Information Panel */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8 lg:col-span-5"
        >
          {/* Subtle top blue hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
          />

          {/* Panel Eyebrow */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#007aff]" />
            <span>Direct Contact</span>
          </div>

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {contactContent.intro}
          </p>

          {/* Contact Info Items */}
          <div className="mt-7 space-y-3.5">
            {contactInfo.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/[0.08] hover:shadow-[0_8px_24px_rgba(0,122,255,0.14)]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-all duration-200 group-hover:border-primary/60 group-hover:bg-primary/20 group-hover:shadow-[0_0_16px_rgba(0,122,255,0.3)]">
                      {iconMap[item.icon]}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        {item.label}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-0.5 block break-all text-sm font-medium text-white transition-colors hover:text-primary sm:text-base"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 break-words text-sm font-medium text-slate-200 sm:text-base">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quick Copy Button */}
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.value)}
                    aria-label={
                      isCopied
                        ? `${item.label} copied`
                        : `Copy ${item.label}`
                    }
                    title={isCopied ? "Copied!" : `Copy ${item.label}`}
                    className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-all duration-200 ${
                      isCopied
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                        : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-primary/40 hover:bg-primary/15 hover:text-white"
                    }`}
                  >
                    {isCopied ? (
                      <FaCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <FaRegCopy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
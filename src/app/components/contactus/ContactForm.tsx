"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaPaperPlane,
  FaTimes,
} from "react-icons/fa";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
  botcheck: boolean;
}

interface AlertState {
  id: number;
  type: "success" | "error";
  message: string;
}

const ALERT_DURATION_MS = 5000;

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  message: "",
  botcheck: false,
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-white/20 focus:border-primary/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-primary/25 sm:text-base";

const labelClass =
  "mb-2 block font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState<AlertState | null>(null);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const showAlert = (type: "success" | "error", message: string) => {
    setAlert({ id: Date.now(), type, message });
  };

  useEffect(() => {
    if (!alert) return;

    const timer = setTimeout(() => {
      setAlert(null);
    }, ALERT_DURATION_MS);

    return () => clearTimeout(timer);
  }, [alert]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silently reject honeypot checkbox ticks
    if (formData.botcheck) {
      setFormData(initialFormData);
      showAlert("success", "Message sent successfully!");
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (name.length < 2 || !email || message.length < 10) {
      showAlert(
        "error",
        "Please enter your name, a valid email, and a message of at least 10 characters.",
      );
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      showAlert("error", "Contact form is not configured yet.");
      return;
    }

    setIsSubmitting(true);
    setAlert(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio contact from ${name}`,
          from_name: name,
          name,
          email,
          replyto: email,
          message,
          botcheck: formData.botcheck,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to send message. Please try again.",
        );
      }

      setFormData(initialFormData);
      showAlert("success", "Message sent successfully!");
    } catch {
      showAlert("error", "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const isCheckbox =
      e.target instanceof HTMLInputElement && e.target.type === "checkbox";

    setFormData((prev) => ({
      ...prev,
      [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8"
      >
        {/* Subtle top blue hairline matching ContactUsSection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />

        {/* Panel Eyebrow */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#007aff]" />
          <span>Send a Message</span>
        </div>

        <form onSubmit={handleSubmit} className="relative space-y-5">
          {/* Honeypot checkbox (immune to browser URL autofill) */}
          <input
            type="checkbox"
            name="botcheck"
            checked={formData.botcheck}
            onChange={handleChange}
            tabIndex={-1}
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              minLength={10}
              maxLength={5000}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project, role, or idea..."
              required
              className={`${inputClass} min-h-36 max-h-56 resize-y`}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-primary to-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_24px_rgba(0,122,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,122,255,0.5)] active:translate-y-0 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
          >
            <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
            {!isSubmitting && (
              <FaPaperPlane
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            )}
          </button>
        </form>
      </motion.div>

      {/* Auto-dismissing Toast Alert rendered at document.body */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {alert && (
              <motion.div
                key={alert.id}
                role={alert.type === "error" ? "alert" : "status"}
                aria-live="polite"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 24, scale: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: 24, scale: 0.96 }
                }
                transition={{ duration: 0.25 }}
                className={`fixed right-4 bottom-4 left-4 z-[100] flex items-center gap-3 rounded-xl border bg-slate-950/95 px-4 py-3.5 text-sm font-medium shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-auto sm:max-w-sm ${
                  alert.type === "success"
                    ? "border-emerald-500/40 text-emerald-100"
                    : "border-rose-500/40 text-rose-100"
                }`}
              >
                {alert.type === "success" ? (
                  <FaCheckCircle
                    className="h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <FaExclamationCircle
                    className="h-5 w-5 shrink-0 text-rose-400"
                    aria-hidden="true"
                  />
                )}
                <span className="flex-1 leading-snug">{alert.message}</span>
                <button
                  type="button"
                  onClick={() => setAlert(null)}
                  aria-label="Close alert"
                  className="cursor-pointer rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <FaTimes className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
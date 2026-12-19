"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaCheckCircle, FaExclamationCircle, FaTimes } from "react-icons/fa";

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
  "w-full rounded-2xl border border-gray-300 bg-white px-4 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-700 dark:bg-dark";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState<AlertState | null>(null);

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
    } catch (err) {
      showAlert(
        "error",
        // err instanceof Error
        //   ? err.message
        //   :
        "Failed to send message. Please try again.",
      );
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
        className="rounded-2xl bg-white p-6 shadow-md dark:bg-dark/50"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5 }}
      >
        <form onSubmit={handleSubmit} className="relative space-y-6">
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

          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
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
              placeholder="Your Name..."
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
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
              placeholder="Your Email..."
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              minLength={10}
              maxLength={5000}
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message..."
              required
              className={`${inputClass} h-32 min-h-32 max-h-48 resize-y`}
            />
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
            whileHover={isSubmitting ? undefined : { scale: 1.02 }}
            whileTap={isSubmitting ? undefined : { scale: 0.98 }}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </motion.button>
        </form>
      </motion.div>

      {/* Auto-dismissing Toast Alert */}
      <AnimatePresence>
        {alert && (
          <motion.div
            key={alert.id}
            role={alert.type === "error" ? "alert" : "status"}
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium text-white shadow-lg ${
              alert.type === "success"
                ? "border-green-500/40 bg-green-600"
                : "border-red-500/40 bg-red-600"
            }`}
          >
            {alert.type === "success" ? (
              <FaCheckCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <FaExclamationCircle
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
              />
            )}
            <span className="flex-1">{alert.message}</span>
            <button
              type="button"
              onClick={() => setAlert(null)}
              aria-label="Close alert"
              className="rounded p-1 transition hover:bg-white/20"
            >
              <FaTimes className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

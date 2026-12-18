"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import ContactForm from "./ContactForm";
import {
  contactContent,
  contactInfo,
  type ContactIconKey,
} from "./data/contact";

const headingVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const iconMap: Record<ContactIconKey, React.ReactNode> = {
  email: (
    <FaEnvelope className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
  ),
  phone: (
    <FaPhone className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
  ),
  location: (
    <FaMapMarkerAlt
      className="h-6 w-6 shrink-0 text-primary"
      aria-hidden="true"
    />
  ),
};

export default function Contact() {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: "some" });

  return (
    <section className="scroll-mt-24 overflow-x-clip py-16" id="contact">
      <div ref={refHeading}>
        <motion.div
          variants={headingVariants}
          initial="initial"
          animate={inViewHeading ? "animate" : "initial"}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-4 px-6"
        >
          <h2 className="shrink-0 text-3xl font-[800] text-textWhite sm:text-5xl">
            {contactContent.heading}
          </h2>
          <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
        </motion.div>
      </div>

      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        {/* Contact Information */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-secondary">{contactContent.intro}</p>

          <div className="space-y-4">
            {contactInfo.map((item) => (
              <motion.div
                key={item.id}
                className="flex items-center gap-4"
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {iconMap[item.icon]}
                <div>
                  <h3 className="font-semibold">{item.label}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-secondary hover:text-primary"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-secondary">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </section>
  );
}
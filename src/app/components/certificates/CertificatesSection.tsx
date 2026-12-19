"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaBrain,
  FaCogs,
  FaGithub,
  FaGlobe,
  FaGraduationCap,
  FaLinkedin,
  FaMobileAlt,
  FaTasks,
} from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { certificates } from "@/app/components/certificates/data/certificatesData";
import type { CertificateIssuerKey } from "@/types";

const headingVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const issuerIcons: Record<CertificateIssuerKey, React.ReactNode> = {
  idp: <FaGlobe className="h-5 w-5" aria-hidden="true" />,
  coursera: <FaGraduationCap className="h-5 w-5" aria-hidden="true" />,
  daad: <FaGraduationCap className="h-5 w-5" aria-hidden="true" />,
  udemy: <FaMobileAlt className="h-5 w-5" aria-hidden="true" />,
  "new-horizons": <FaBrain className="h-5 w-5" aria-hidden="true" />,
  linkedin: <FaLinkedin className="h-5 w-5" aria-hidden="true" />,
  github: <FaGithub className="h-5 w-5" aria-hidden="true" />,
  atlassian: <FaTasks className="h-5 w-5" aria-hidden="true" />,
  servicenow: <FaCogs className="h-5 w-5" aria-hidden="true" />,
};

const Certificates = () => {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: "some" });

  return (
    <section className="scroll-mt-24 py-20" id="certificates">
      <div ref={refHeading}>
        <motion.div
          variants={headingVariants}
          initial="initial"
          animate={inViewHeading ? "animate" : "initial"}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-4 px-6"
        >
          <h2 className="shrink-0 text-3xl font-[800] text-textWhite sm:text-5xl">
            Important Certificates
          </h2>
          <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
        </motion.div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((item, index) => {
            const cardContent = (
              <>
                <div>
                  {/* Top row: Issuer icon + Issuer badge */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      {issuerIcons[item.issuerKey]}
                    </span>
                    <span className="rounded-full border border-gray-300/60 bg-gray-100 px-3 py-1 font-mono text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-white/5 dark:text-gray-300">
                      {item.issuer}
                    </span>
                  </div>

                  {/* Title & concise explanation */}
                  <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {item.description}
                  </p>
                </div>

                {/* Bottom row: Verify link cue */}
                {item.link && (
                  <div className="mt-5 flex items-center gap-2 text-sm font-medium text-primary">
                    <span>Verify Credential</span>
                    <FaArrowUpRightFromSquare
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </>
            );

            const cardClasses =
              "group flex h-full flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-6 shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg dark:border-gray-700/60 dark:bg-dark/50";

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                className="h-full"
              >
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClasses}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div className={cardClasses}>{cardContent}</div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
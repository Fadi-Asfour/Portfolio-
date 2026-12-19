"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import ExperienceWrapper from "./ExperienceWrapper";

const Experience = () => {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 w-full scroll-mt-28 py-20"
    >
      {/* Full-width header matching About & Projects */}
      <div ref={refHeading} className="w-full">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={inViewHeading ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-4 px-6"
        >
          <h2 className="shrink-0 text-3xl font-[800] text-textWhite sm:text-5xl">
            My Experience
          </h2>
          <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
        </motion.div>
      </div>

      {/* Centered experience layout */}
      <div className="mx-auto mt-14 max-w-6xl px-4 sm:mt-16 sm:px-6 lg:px-8">
        <ExperienceWrapper />
      </div>
    </section>
  );
};

export default Experience;
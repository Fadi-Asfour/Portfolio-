"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import Button from "@/general_components/Button";
import AboutDetailsGrid from "./AboutDetailsGrid";
import { aboutBio, aboutHighlights } from "./data/about";

const headingVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

const About = () => {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: 0.3 });

  return (
    <section id="about" className="pt-20 pb-8">
      <motion.div
        ref={refHeading}
        variants={headingVariants}
        initial="initial"
        animate={inViewHeading ? "animate" : "initial"}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 px-6"
      >
        <h2 className="text-3xl font-[800] text-textWhite sm:text-5xl">
          About Me
        </h2>
        <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
      </motion.div>

      <div className="container mx-auto max-w-7xl px-4 pt-12 pb-0 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-4 font-mono text-sm font-bold uppercase tracking-wider text-heading sm:text-base">
            {aboutBio.headline}
          </p>

          <div className="space-y-4 text-base leading-relaxed text-secondary sm:text-lg">
            {aboutBio.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center">
            <Button
              classes="border-blue-500 bg-transparent stroke-blue-500 hover:text-white"
              title={aboutBio.resume.title}
              icon={
                <FaArrowUpRightFromSquare
                  aria-hidden="true"
                  className="ml-2 inline-block h-3.5 w-3.5"
                />
              }
              link={aboutBio.resume.link}
            />
          </div>
        </motion.div>

        {/* Quick Highlights Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {aboutHighlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-700/60 bg-white/5 p-4 text-center"
            >
              <p className="font-mono text-sm font-bold text-heading sm:text-base">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-secondary sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Education, Awards, Languages & Conferences */}
        <AboutDetailsGrid />
      </div>
    </section>
  );
};

export default About;

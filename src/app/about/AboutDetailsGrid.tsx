"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FaGlobe,
  FaGraduationCap,
  FaLanguage,
  FaMusic,
  FaTrophy,
} from "react-icons/fa6";
import {
  awardsList,
  educationList,
  extraInfo,
  languagesList,
} from "./data/aboutData";

const cardVariants = {
  initial: { opacity: 0, y: 24 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: index * 0.08 },
  }),
};

const cardClass =
  "rounded-2xl border-2 border-transparent bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-gray-500 dark:bg-dark/50";

const AboutDetailsGrid = () => {
  return (
    <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Education */}
      <motion.div
        custom={0}
        variants={cardVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className={cardClass}
      >
        <div className="mb-4 flex items-center gap-3 text-primary">
          <FaGraduationCap size={24} aria-hidden="true" />
          <h3 className="text-xl font-semibold text-textWhite">Education</h3>
        </div>
        <div className="space-y-4">
          {educationList.map((edu) => (
            <div key={edu.degree} className="border-l-2 border-primary/60 pl-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-semibold text-gray-100">{edu.degree}</h4>
                <span className="font-mono text-xs font-bold text-heading">
                  {edu.period}
                </span>
              </div>
              {edu.specialization && (
                <p className="text-sm font-medium text-primary">
                  {edu.specialization}
                </p>
              )}
              <p className="text-sm text-secondary">{edu.institution}</p>
              <p className="mt-1 text-xs text-secondary/80">{edu.details}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Honors & Awards */}
      <motion.div
        custom={1}
        variants={cardVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className={cardClass}
      >
        <div className="mb-4 flex items-center gap-3 text-primary">
          <FaTrophy size={22} aria-hidden="true" />
          <h3 className="text-xl font-semibold text-textWhite">
            Honors &amp; Awards
          </h3>
        </div>
        <div className="space-y-4">
          {awardsList.map((award) => (
            <div
              key={award.title}
              className="border-l-2 border-primary/60 pl-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-semibold text-gray-100">{award.title}</h4>
                <span className="font-mono text-xs font-bold text-heading">
                  {award.year}
                </span>
              </div>
              <p className="mt-1 text-sm text-secondary">{award.description}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Languages */}
      <motion.div
        custom={2}
        variants={cardVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className={cardClass}
      >
        <div className="mb-4 flex items-center gap-3 text-primary">
          <FaLanguage size={24} aria-hidden="true" />
          <h3 className="text-xl font-semibold text-textWhite">Languages</h3>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {languagesList.map((lang) => (
            <li
              key={lang.name}
              className="rounded-xl border border-gray-700/60 p-3"
            >
              <p className="font-semibold text-gray-100">{lang.name}</p>
              <p className="text-sm text-secondary">{lang.level}</p>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Conferences & Beyond Code */}
      <motion.div
        custom={3}
        variants={cardVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        className={cardClass}
      >
        <div className="mb-4 flex items-center gap-3 text-primary">
          <FaGlobe size={22} aria-hidden="true" />
          <h3 className="text-xl font-semibold text-textWhite">
            Conferences &amp; Beyond Code
          </h3>
        </div>
        <div className="space-y-4">
          <div className="border-l-2 border-primary/60 pl-4">
            <h4 className="font-semibold text-gray-100">
              {extraInfo.conference.title}
            </h4>
            <p className="font-mono text-xs font-bold text-heading">
              {extraInfo.conference.meta}
            </p>
            <p className="mt-1 text-sm text-secondary">
              {extraInfo.conference.description}
            </p>
          </div>
          <div className="flex items-start gap-3 border-l-2 border-primary/60 pl-4">
            <FaMusic
              size={16}
              aria-hidden="true"
              className="mt-1 shrink-0 text-primary"
            />
            <div>
              <h4 className="font-semibold text-gray-100">
                {extraInfo.hobby.title}
              </h4>
              <p className="mt-1 text-sm text-secondary">
                {extraInfo.hobby.description}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutDetailsGrid;

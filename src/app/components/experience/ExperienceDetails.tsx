"use client";

import { motion, useReducedMotion } from "framer-motion";
import React from "react";
import { BiSolidZap } from "react-icons/bi";
import { FaBuilding, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import type { ExperienceItem } from "./data/experienceData";

interface ExperienceDetailsProps {
  experience: ExperienceItem;
}

export default function ExperienceDetails({
  experience,
}: ExperienceDetailsProps) {
  const prefersReducedMotion = useReducedMotion();

  const techList = Array.isArray(experience.technologies)
    ? experience.technologies
    : typeof experience.technologies === "string"
      ? experience.technologies
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean)
      : [];

  return (
    <motion.div
      role="tabpanel"
      id={`experience-panel-${experience.id}`}
      aria-labelledby={`experience-tab-${experience.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8"
    >
      {/* Subtle top blue gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />

      {/* Header: Role, Employment Type, Company, Location & Dates */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {experience.role}
          </h3>
          {experience.employmentType && (
            <span className="inline-flex shrink-0 items-center rounded-full border border-primary/35 bg-primary/15 px-3 py-1 text-xs font-semibold tracking-wide text-blue-200">
              {experience.employmentType}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-2 font-semibold text-primary">
              <FaBuilding className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{experience.company}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <FaMapMarkerAlt
                className="h-3.5 w-3.5 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <span>{experience.location}</span>
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
            <FaCalendarAlt
              className="h-3 w-3 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>{experience.date}</span>
          </span>
        </div>
      </div>

      {/* Tasks List */}
      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
        {experience.tasks.map((task, index) => (
          <li key={index} className="flex items-start gap-3">
            <BiSolidZap
              aria-hidden="true"
              className="mt-1 h-4 w-4 shrink-0 text-primary drop-shadow-[0_0_6px_rgba(0,122,255,0.6)]"
            />
            <span>{task}</span>
          </li>
        ))}
      </ul>

      {/* Focus & Technologies */}
      {techList.length > 0 && (
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Focus &amp; Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {techList.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-blue-200 transition-colors hover:border-primary/50 hover:bg-primary/20 sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
"use client";

import React from "react";
import { motion } from "framer-motion";
import { BiSolidZap } from "react-icons/bi";
import type { ExperienceItem } from "./data/experienceData";

interface ExperienceDetailsProps {
  experience: ExperienceItem;
}

export default function ExperienceDetails({
  experience,
}: ExperienceDetailsProps) {
  return (
    <motion.div
      key={experience.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-between gap-3 px-4 md:px-0 lg:flex-row xl:gap-5"
    >
      <div className="flex w-full flex-col space-y-3 lg:max-w-xl xl:max-w-2xl">
        <div className="flex flex-col space-y-2">
          {/* Role & Employment Type */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-base font-medium tracking-wide text-gray-100 sm:text-2xl">
              {experience.role}
            </span>
            <span className="text-sm text-textWhite">
              {experience.employmentType}
            </span>
          </div>

          {/* Company, Location & Dates */}
          <div className="flex flex-col items-start justify-between gap-1 font-mono text-sm font-bold text-heading sm:flex-row sm:items-center sm:text-base">
            <span>
              {experience.company} · {experience.location}
            </span>
            <span className="flex-none">{experience.date}</span>
          </div>
        </div>

        {/* Tasks & Technologies */}
        <div className="flex flex-col space-y-2 text-sm sm:text-base">
          {experience.tasks.map((task, index) => (
            <div key={index} className="flex flex-row space-x-2">
              <BiSolidZap className="mt-1 h-4 w-4 flex-none" />
              <span>{task}</span>
            </div>
          ))}

          {experience.technologies && (
            <div className="flex flex-row space-x-2 pt-1">
              <BiSolidZap className="mt-1 h-4 w-4 flex-none" />
              <span className="font-bold text-heading">
                Focus & Technologies: {experience.technologies}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

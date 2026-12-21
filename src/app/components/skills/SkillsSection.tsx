"use client";

import {
  SkillIconKey,
  technicalSkills,
} from "@/app/components/skills/data/skills";
import { motion, useInView, useReducedMotion } from "framer-motion";
import React, { useRef } from "react";
import { DiTerminal } from "react-icons/di";
import { FaBrain, FaCode, FaDatabase, FaGitAlt, FaLock } from "react-icons/fa";
import { MdBusinessCenter } from "react-icons/md";
import { RiNextjsFill } from "react-icons/ri";
import { SiFlutter } from "react-icons/si";
import SoftSkillsSlide from "./SoftSkillsSlide";

const iconMap: Record<SkillIconKey, React.ReactNode> = {
  code: <FaCode size={22} aria-hidden="true" />,
  flutter: <SiFlutter size={22} aria-hidden="true" />,
  nextjs: <RiNextjsFill size={22} aria-hidden="true" />,
  ai: <FaBrain size={22} aria-hidden="true" />,
  database: <FaDatabase size={22} aria-hidden="true" />,
  git: <FaGitAlt size={22} aria-hidden="true" />,
  terminal: <DiTerminal size={22} aria-hidden="true" />,
  security: <FaLock size={22} aria-hidden="true" />,
  erp: <MdBusinessCenter size={22} aria-hidden="true" />,
};

const SkillsSection = () => {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative z-10 w-full scroll-mt-28 pt-20 pb-16"
    >
      {/* Full-width header matching About, Projects & Experience */}
      <div ref={refHeading} className="w-full">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={inViewHeading ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-4 px-6"
        >
          <h2 className="shrink-0 text-3xl font-[800] text-textWhite sm:text-5xl">
            Skills
          </h2>
          <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
        </motion.div>
      </div>

      {/* Soft skills marquee ribbon */}
      <div className="mt-6">
        <SoftSkillsSlide />
      </div>

      {/* Technical skills grid */}
      <div className="container mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {technicalSkills.map((skill, index) => (
            <motion.article
              key={skill.header}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.05, 0.25),
                ease: "easeOut",
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-slate-900/70 hover:shadow-[0_14px_38px_rgba(0,122,255,0.15)]"
            >
              {/* Subtle top accent hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Card Header: Icon badge + Title + Count */}
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary/60 group-hover:bg-primary/20 group-hover:shadow-[0_0_16px_rgba(0,122,255,0.3)]">
                    {iconMap[skill.icon]}
                  </div>
                  <h3 className="truncate text-lg font-bold tracking-tight text-white sm:text-xl">
                    {skill.header}
                  </h3>
                </div>

                {/* <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-slate-400">
                  {String(skill.elements.length)}
                </span> */}
              </div>

              {/* Skill Chips */}
              <ul className="flex flex-wrap gap-2">
                {skill.elements.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-primary/45 hover:bg-primary/15 hover:text-white sm:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

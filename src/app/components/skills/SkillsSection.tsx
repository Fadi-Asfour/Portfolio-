"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { DiTerminal } from "react-icons/di";
import { FaBrain, FaCode, FaDatabase, FaGitAlt, FaLock } from "react-icons/fa";
import { MdBusinessCenter } from "react-icons/md";
import { RiNextjsFill } from "react-icons/ri";
import { SiFlutter } from "react-icons/si";
import {
  SkillIconKey,
  technicalSkills,
} from "@/app/components/skills/data/skills";
import SoftSkillsSlide from "./SoftSkillsSlide";

const iconMap: Record<SkillIconKey, React.ReactNode> = {
  code: <FaCode size={24} aria-hidden="true" />,
  flutter: <SiFlutter size={24} aria-hidden="true" />,
  nextjs: <RiNextjsFill size={24} aria-hidden="true" />,
  ai: <FaBrain size={24} aria-hidden="true" />,
  database: <FaDatabase size={24} aria-hidden="true" />,
  git: <FaGitAlt size={24} aria-hidden="true" />,
  terminal: <DiTerminal size={24} aria-hidden="true" />,
  security: <FaLock size={24} aria-hidden="true" />,
  erp: <MdBusinessCenter size={24} aria-hidden="true" />,
};

const headingVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

const cardVariants = {
  initial: { opacity: 0, y: 24 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: index * 0.06 },
  }),
};

const SkillsSection = () => {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: 0.3 });

  return (
    <section id="skills" className="pt-20">
      <motion.div
        ref={refHeading}
        variants={headingVariants}
        initial="initial"
        animate={inViewHeading ? "animate" : "initial"}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 px-6"
      >
        <h2 className="text-3xl font-[800] text-textWhite sm:text-5xl">
          Skills
        </h2>
        <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
      </motion.div>

      <div className="overflow-x-clip py-8">
        <SoftSkillsSlide />
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {technicalSkills.map((skill, index) => (
            <motion.div
              key={skill.header}
              custom={index}
              variants={cardVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl border-2 border-transparent bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-gray-500 dark:bg-dark/50"
            >
              <div className="mb-2 text-primary">{iconMap[skill.icon]}</div>
              <h3 className="mb-3 text-xl font-semibold">{skill.header}</h3>
              <ul className="space-y-2 text-secondary">
                {skill.elements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

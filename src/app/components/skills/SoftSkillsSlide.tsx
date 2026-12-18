"use client";
import { softSkills } from "@/app/components/skills/data/skills";
import React from "react";
import { PiStarFourFill } from "react-icons/pi";

const SkillList = ({ isDuplicate = false }: { isDuplicate?: boolean }) => (
  <ul
    aria-hidden={isDuplicate || undefined}
    className="flex shrink-0 items-center whitespace-nowrap"
  >
    {softSkills.map((skill) => (
      <li
        key={skill}
        className="mx-4 inline-flex items-center text-lg font-semibold text-white"
      >
        <span>{skill}</span>
        <PiStarFourFill
          aria-hidden="true"
          className="mx-2 h-5 w-5 shrink-0 text-primary"
        />
      </li>
    ))}
  </ul>
);

const SoftSkillsSlide: React.FC = () => {
  return (
    <div className="mt-6 w-full -rotate-3 overflow-hidden bg-dark py-5">
      <div className="bg-secondary py-1">
        <div className="flex w-max animate-slide hover:[animation-play-state:paused] motion-reduce:animate-none">
          <SkillList />
          <SkillList isDuplicate />
        </div>
      </div>
    </div>
  );
};

export default SoftSkillsSlide;

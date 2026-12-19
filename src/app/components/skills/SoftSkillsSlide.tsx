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
      <li key={skill} className="inline-flex items-center">
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm font-semibold tracking-wide text-slate-100 transition-all duration-200 hover:border-primary/50 hover:bg-primary/15 hover:text-white hover:shadow-[0_0_16px_rgba(0,122,255,0.28)] sm:text-base">
          {skill}
        </span>
        <PiStarFourFill
          aria-hidden="true"
          className="mx-4 h-4 w-4 shrink-0 text-primary drop-shadow-[0_0_8px_rgba(0,122,255,0.65)]"
        />
      </li>
    ))}
  </ul>
);

const SoftSkillsSlide: React.FC = () => {
  return (
    <div className="relative mt-8 w-full overflow-x-clip py-8">
      {/* Subtle tilted dark-glass ribbon */}
      <div className="-mx-6 w-[calc(100%+3rem)] -rotate-2 border-y border-white/10 bg-slate-950/65 py-4 shadow-[0_12px_36px_rgba(0,0,0,0.35)] backdrop-blur-md">
        {/* Top & bottom blue gradient hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
        />

        {/* Edge-faded marquee track */}
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div
            style={{ animationDuration: "40s" }}
            className="animate-slide flex w-max !gap-0 hover:[animation-play-state:paused] motion-reduce:animate-none"
          >
            <SkillList />
            <SkillList isDuplicate />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoftSkillsSlide;

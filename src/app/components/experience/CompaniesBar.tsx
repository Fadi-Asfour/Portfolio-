"use client";

import { motion, useReducedMotion } from "framer-motion";
import React from "react";
import { EXPERIENCES } from "./data/experienceData";

interface CompaniesBarProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

const CompaniesBar = ({ selectedId, onSelect }: CompaniesBarProps) => {
  const prefersReducedMotion = useReducedMotion();

  const handleSelect = (
    id: string,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onSelect(id);
    event.currentTarget.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <div className="w-full lg:w-64 lg:shrink-0">
      <div
        role="tablist"
        aria-label="Work experience organizations"
        className="scrollbar-hide flex w-full flex-row gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/60 p-2 backdrop-blur-md lg:flex-col lg:overflow-visible"
      >
        {EXPERIENCES.map((company) => {
          const isActive = company.id === selectedId;
          return (
            <button
              key={company.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`experience-panel-${company.id}`}
              id={`experience-tab-${company.id}`}
              onClick={(e) => handleSelect(company.id, e)}
              className={`relative flex shrink-0 cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left font-mono text-sm font-medium transition-colors duration-200 lg:w-full ${
                isActive
                  ? "text-white"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeCompanyHighlight"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  className="absolute inset-0 -z-10 rounded-xl border border-primary/40 bg-primary/15 shadow-[0_0_20px_rgba(0,122,255,0.2)]"
                />
              )}

              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-primary shadow-[0_0_8px_#007aff]"
                    : "bg-slate-600"
                }`}
              />
              <span className="whitespace-nowrap lg:whitespace-normal">
                {company.shortName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CompaniesBar;
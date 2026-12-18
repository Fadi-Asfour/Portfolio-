"use client";

import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { EXPERIENCES } from "./data/experienceData";

interface CompaniesBarProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

const CompaniesBar = ({ selectedId, onSelect }: CompaniesBarProps) => {
  const [verticalBar, setVerticalBar] = useState({ y: 0, height: 40 });
  const [horizontalBar, setHorizontalBar] = useState({ x: 0, width: 144 });
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    EXPERIENCES.findIndex((exp) => exp.id === selectedId),
  );

  useEffect(() => {
    const updateBarPosition = () => {
      const activeBtn = buttonRefs.current[activeIndex];
      if (!activeBtn) return;

      setVerticalBar({
        y: activeBtn.offsetTop,
        height: activeBtn.offsetHeight,
      });
      setHorizontalBar({
        x: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    };

    updateBarPosition();
    window.addEventListener("resize", updateBarPosition);
    return () => window.removeEventListener("resize", updateBarPosition);
  }, [activeIndex]);

  return (
    <div className="scrollbar-hide flex w-screen flex-col items-start justify-start overflow-x-auto pb-4 lg:w-[240px] lg:flex-row lg:items-stretch lg:overflow-hidden lg:pb-0">
      {/* Desktop vertical track */}
      <div className="relative order-1 hidden rounded bg-gray-500 lg:block lg:w-0.5 lg:self-stretch">
        <motion.div
          animate={{ y: verticalBar.y, height: verticalBar.height }}
          transition={{ duration: 0.25 }}
          className="absolute w-0.5 rounded bg-heading"
        />
      </div>

      {/* Company tabs */}
      <div className="order-1 flex w-max flex-col px-4 md:px-8 lg:order-2 lg:w-full lg:px-0">
        <div className="relative flex flex-row lg:flex-col">
          {EXPERIENCES.map((company, index) => {
            const isActive = company.id === selectedId;
            return (
              <button
                key={company.id}
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                onClick={() => onSelect(company.id)}
                className={`w-40 flex-none rounded px-2 py-3 text-center font-mono text-sm duration-500 hover:text-gray-500 lg:w-52 lg:px-4 lg:pl-6 lg:text-left lg:text-base ${
                  isActive ? "scale-[1.03] text-heading" : "text-textWhite"
                }`}
              >
                {company.shortName}
              </button>
            );
          })}
        </div>

        {/* Mobile horizontal track */}
        <div className="relative mt-1 block h-0.5 w-full rounded bg-gray-500 lg:hidden">
          <motion.div
            animate={{ x: horizontalBar.x, width: horizontalBar.width }}
            transition={{ duration: 0.25 }}
            className="absolute h-0.5 rounded bg-heading"
          />
        </div>
      </div>
    </div>
  );
};

export default CompaniesBar;

"use client";

import { AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import CompaniesBar from "./CompaniesBar";
import ExperienceDetails from "./ExperienceDetails";
import { EXPERIENCES } from "./data/experienceData";

const ExperienceWrapper = () => {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);

  const selectedExperience =
    EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];

  return (
    <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      <CompaniesBar selectedId={selectedId} onSelect={setSelectedId} />
      <div className="min-w-0 flex-1">
        <AnimatePresence mode="wait">
          <ExperienceDetails
            key={selectedExperience.id}
            experience={selectedExperience}
          />
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ExperienceWrapper;
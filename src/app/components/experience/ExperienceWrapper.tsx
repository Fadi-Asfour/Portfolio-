"use client";

import React, { useState } from "react";
import CompaniesBar from "./CompaniesBar";
import ExperienceDetails from "./ExperienceDetails";
import { EXPERIENCES } from "./data/experienceData";

const ExperienceWrapper = () => {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);

  const selectedExperience =
    EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];

  return (
    <section className="flex w-full flex-col items-center justify-center space-y-4 overflow-hidden lg:flex-row lg:items-start lg:justify-between lg:space-y-0 lg:px-20 xl:space-x-6">
      <CompaniesBar selectedId={selectedId} onSelect={setSelectedId} />
      <div className="w-full flex-1 px-2">
        <ExperienceDetails experience={selectedExperience} />
      </div>
    </section>
  );
};

export default ExperienceWrapper;

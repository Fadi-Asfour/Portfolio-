"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { FaFileVideo } from "react-icons/fa6";
import { MdFileCopy } from "react-icons/md";
import { CardBody, CardContainer, CardItem } from "../components/ui/3d-card";
import ZoomImageLink from "../components/ui/ZoomImageLink";
import { projectsData } from "./data/projectsData";

const Projects = () => {
  const refHeading = useRef<HTMLDivElement>(null);
  const inViewHeading = useInView(refHeading, { once: true, amount: "some" });
  const variants1 = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative z-10 w-full pt-20 scroll-mt-28" id="projects">
      {/* Full-width header matching About Me & Skills */}
      <div ref={refHeading} className="w-full">
        <motion.div
          variants={variants1}
          initial="initial"
          animate={inViewHeading ? "animate" : "initial"}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 px-6"
        >
          <h2 className="shrink-0 text-3xl font-[800] text-textWhite sm:text-5xl">
            Important Projects
          </h2>
          <div className="mt-2 h-[4px] min-w-0 flex-grow bg-textWhite" />
        </motion.div>
      </div>

      {/* Centered projects grid */}
      <div className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-3">
          {projectsData.map((item, index) => (
            <div key={index}>
              <CardContainer className="inter-var font-medium">
                <CardBody className="bg-blue relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-blue dark:border-white/[0.3] border-white/[0.2] w-auto min-h-[500px] rounded-xl p-6 border flex flex-col justify-between">
                  {/* Title */}
                  <CardItem
                    translateZ="50"
                    className="text-xl font-bold text-gray-100 dark:text-white"
                  >
                    {item.title}
                  </CardItem>

                  {/* Description with Clamp */}
                  <CardItem
                    as="p"
                    translateZ="60"
                    className="text-gray-400 text-sm mt-2 line-clamp-3 hover:line-clamp-none transition-all duration-300"
                  >
                    {item.description}
                  </CardItem>

                  {/* Clickable Image -> Opens /image-viewer */}
                  <CardItem translateZ="100" className="mt-4 w-full">
                    <div className="flex h-44 sm:h-48 md:h-52 w-full items-center justify-center rounded-xl bg-slate-950/60 p-2 group-hover/card:shadow-xl">
                      <ZoomImageLink
                        src={item.image}
                        alt={item.title}
                        title={item.title}
                        backHref="/#projects"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </CardItem>

                  <div className="flex flex-wrap gap-2 mt-4 mb-4">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Stats and Button */}
                  <div className="mt-4 flex items-center justify-between gap-2 text-sm text-gray-400">
                    {item.projectLink !== "" && (
                      <CardItem translateZ="30">
                        <Link
                          href={item.projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative inline-flex h-10 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
                          />
                          <span className="relative z-10 inline-flex h-full w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                            <MdFileCopy
                              className="h-5 w-5 p-0.5"
                              aria-hidden="true"
                            />
                            <span>Project Link</span>
                          </span>
                        </Link>
                      </CardItem>
                    )}

                    {item.demoLink !== "" && (
                      <CardItem translateZ="30">
                        <Link
                          href={item.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative inline-flex h-10 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
                          />
                          <span className="relative z-10 inline-flex h-full w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                            <FaFileVideo
                              className="h-5 w-5 p-0.5"
                              aria-hidden="true"
                            />
                            <span>Demo</span>
                          </span>
                        </Link>
                      </CardItem>
                    )}
                  </div>
                </CardBody>
              </CardContainer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
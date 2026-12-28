"use client";

import { socialLinks } from "@/app/data/socialLinks";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";

const NAVBAR_OFFSET = 96;

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();
  const scrollCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      scrollCleanupRef.current?.();
    };
  }, []);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  const handleScrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;

    e.preventDefault();
    scrollCleanupRef.current?.();

    const top = Math.max(
      0,
      targetEl.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET,
    );
    const nextUrl = `/#${sectionId}`;

    const updateUrl = () => {
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.replaceState(window.history.state, "", nextUrl);
      }
    };

    if (prefersReducedMotion || Math.abs(top - window.scrollY) < 2) {
      window.scrollTo({ top, behavior: "auto" });
      updateUrl();
      return;
    }

    let done = false;
    let settleTimer: ReturnType<typeof setTimeout>;

    const cleanup = () => {
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", finish);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchmove", cancel);
      if (scrollCleanupRef.current === cleanup) {
        scrollCleanupRef.current = null;
      }
    };

    const finish = () => {
      if (done) return;
      done = true;
      cleanup();
      updateUrl();
    };

    const cancel = () => {
      if (done) return;
      done = true;
      cleanup();
    };

    const onScroll = () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(finish, 150);
    };

    scrollCleanupRef.current = cleanup;
    settleTimer = setTimeout(finish, 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", finish, { once: true });
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchmove", cancel, { passive: true, once: true });

    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-x-clip px-4 pt-28 pb-14 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:gap-16">
        {/* Left Column: Text, CTA & Socials */}
        <div className="flex w-full flex-col items-center text-center lg:max-w-2xl lg:items-start lg:text-left">
          {/* Name Pill */}
          <motion.div
            {...fadeUp(0.05)}
            className="group mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 backdrop-blur-md"
          >
            <Image
              src="/fadi_logo.png"
              alt="Fadi Asfour logo"
              width={36}
              height={36}
              priority
              className="h-8 w-8 shrink-0 rounded-lg object-contain drop-shadow-[0_0_8px_rgba(0,122,255,0.4)] transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
            />
            <span className="bg-gradient-to-r from-slate-900 via-primary to-blue-600 bg-clip-text text-xl font-bold text-transparent transition-opacity group-hover:opacity-90 sm:text-3xl dark:from-white dark:via-blue-100 dark:to-primary">
              Fadi Asfour
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.12)}
            className="mb-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="bg-gradient-to-r from-primary via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Software Engineer, AI Specialist
            </span>
            <span className="mt-2 block text-slate-100">
              &amp; Teaching Assistant
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp(0.18)}
            className="mb-8 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl"
          >
            I build scalable mobile and web systems and teach Python,
            algorithms, and AI.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            {...fadeUp(0.24)}
            className="flex w-full max-w-sm flex-col justify-center gap-3.5 sm:max-w-none sm:flex-row lg:justify-start"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollToSection(e, "projects")}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_6px_24px_rgba(0,122,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,122,255,0.5)] sm:text-base"
            >
              <span>Explore Projects</span>
              <FaArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-6 flex items-center justify-center gap-3.5 lg:justify-start"
          >
            {socialLinks.map(({ href, label, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/15 hover:text-primary hover:shadow-[0_0_16px_rgba(0,122,255,0.3)]"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Profile Image */}
        <motion.div
          {...fadeUp(0.1)}
          className="relative flex shrink-0 -translate-y-3 items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-gradient-to-tr from-primary/60 via-blue-400/40 to-cyan-400/30 opacity-75 blur-xl"
          />
          <Image
            src="/fadi1.jpeg"
            alt="Fadi Asfour"
            width={384}
            height={384}
            priority
            sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 384px"
            className="relative h-56 w-56 rounded-full object-cover shadow-[0_0_40px_rgba(0,122,255,0.25)] ring-2 ring-primary/80 ring-offset-4 ring-offset-slate-950 transition-transform duration-300 hover:scale-105 sm:h-72 sm:w-72 lg:h-96 lg:w-96"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
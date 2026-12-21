"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";

const socialLinks = [
  {
    href: "https://github.com/Fadi-Asfour",
    label: "GitHub Profile",
    icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/fadi-asfour",
    label: "LinkedIn Profile",
    icon: FaLinkedin,
  },
  {
    href: "https://wa.me/+963936778940",
    label: "WhatsApp Contact",
    icon: FaWhatsapp,
  },
];

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-clip px-4 pt-24 pb-12 sm:px-6"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Profile Avatar */}
        <motion.div {...fadeUp(0)} className="relative mb-6">
          <div
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-primary/60 via-blue-400/40 to-slate-700/40 opacity-75 blur-md"
          />
          <Image
            src="/fadi1.jpeg"
            alt="Fadi Asfour"
            width={176}
            height={176}
            priority
            sizes="(max-width: 640px) 144px, 176px"
            className="relative h-36 w-36 rounded-full object-cover ring-2 ring-primary/80 ring-offset-4 ring-offset-slate-950 transition-transform duration-300 hover:scale-105 sm:h-44 sm:w-44"
          />
        </motion.div>

        {/* Name Pill */}
        <motion.div
          {...fadeUp(0.08)}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 text-xs font-medium tracking-wide text-slate-200 backdrop-blur-md sm:text-sm"
        >
          {/* <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#007aff]" />
          <span className="text-3xl">Fadi Asfour</span> */}
              <Image
                  src="/fadi_logo.png"
                  alt="Fadi Asfour logo"
                  width={36}
                  height={36}
                  priority
                  className="h-9 w-9 shrink-0 rounded-lg object-contain drop-shadow-[0_0_8px_rgba(0,122,255,0.4)] transition-transform duration-200 group-hover:scale-105"
                />
                <span className="text-3xl bg-gradient-to-r from-slate-900 via-primary to-blue-600 bg-clip-text text-transparent transition-opacity group-hover:opacity-90 dark:from-white dark:via-blue-100 dark:to-primary">
                  Fadi Asfour
                </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.15)}
          className="mb-5 text-2xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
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
          {...fadeUp(0.22)}
          className="mb-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl"
        >
          I build scalable mobile and web systems and teach Python, algorithms,
          and AI.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          {...fadeUp(0.28)}
          className="flex w-full max-w-sm flex-col justify-center gap-3.5 sm:max-w-none sm:flex-row sm:gap-4"
        >
          <Link
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-blue-500 px-8 py-1 text-sm font-semibold text-white shadow-[0_6px_24px_rgba(0,122,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,122,255,0.5)] sm:text-base"
          >
            <span>Explore Projects</span>
            <FaArrowRight
              className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          {/* <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-8 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white/[0.12] hover:text-white sm:text-base"
          >
            Contact Me
          </Link> */}
        </motion.div>

        {/* Social Links */}
        <motion.div
          {...fadeUp(0.35)}
          className="mt-5 flex items-center justify-center gap-3.5"
        >
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/15 hover:text-primary hover:shadow-[0_0_16px_rgba(0,122,255,0.3)]"
            >
              <Icon aria-hidden="true" />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
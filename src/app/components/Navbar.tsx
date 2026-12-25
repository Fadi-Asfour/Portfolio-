"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certificates", label: "Certificates" },
];

const allSectionIds = [
  ...navItems.map((item) => item.href.slice(1)),
  "contact",
];

const NAVBAR_OFFSET = 96;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);

  const isClickScrollingRef = useRef(false);
  const scrollUnlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const pendingScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  useEffect(() => {
    const clearTimers = () => {
      if (scrollUnlockTimerRef.current) {
        clearTimeout(scrollUnlockTimerRef.current);
        scrollUnlockTimerRef.current = null;
      }
      if (pendingScrollTimerRef.current) {
        clearTimeout(pendingScrollTimerRef.current);
        pendingScrollTimerRef.current = null;
      }
    };

    const cancelClickScroll = () => {
      if (!isClickScrollingRef.current) return;
      isClickScrollingRef.current = false;
      clearTimers();
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      // Pause scroll-spy while smooth-scrolling to a clicked section
      if (isClickScrollingRef.current) {
        if (scrollUnlockTimerRef.current) {
          clearTimeout(scrollUnlockTimerRef.current);
        }
        scrollUnlockTimerRef.current = setTimeout(() => {
          isClickScrollingRef.current = false;
        }, 150);
        return;
      }

      // Highlight Contact when near the bottom of the page
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("#contact");
        return;
      }

      let current = "home";
      for (const id of allSectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(`#${current}`);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", cancelClickScroll, { passive: true });
    window.addEventListener("touchmove", cancelClickScroll, { passive: true });

    return () => {
      clearTimers();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", cancelClickScroll);
      window.removeEventListener("touchmove", cancelClickScroll);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();

    const targetId = href.slice(1);
    const wasMobileOpen = isMobileMenuOpen;

    setActiveSection(href);
    setIsMobileMenuOpen(false);

    // If on another route (e.g. /image-viewer), navigate back to the homepage section
    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }

    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    isClickScrollingRef.current = true;

    if (scrollUnlockTimerRef.current) {
      clearTimeout(scrollUnlockTimerRef.current);
    }
    if (pendingScrollTimerRef.current) {
      clearTimeout(pendingScrollTimerRef.current);
    }

    const performScroll = () => {
      const top =
        targetId === "home"
          ? 0
          : targetEl.getBoundingClientRect().top +
            window.scrollY -
            NAVBAR_OFFSET;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });

      // Fallback unlock in case the page is already at the target position
      scrollUnlockTimerRef.current = setTimeout(() => {
        isClickScrollingRef.current = false;
      }, 900);
    };

    if (wasMobileOpen) {
      // Wait for the mobile menu exit animation (0.15s) so mobile browsers don't cancel scroll
      pendingScrollTimerRef.current = setTimeout(performScroll, 180);
    } else {
      performScroll();
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? "border-slate-200/80 bg-white/85 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-white/15 dark:bg-slate-950/80 dark:shadow-[0_10px_40px_rgba(0,122,255,0.12)]"
            : "border-transparent bg-white/60 backdrop-blur-md dark:border-white/5 dark:bg-slate-950/40"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          {/* Brand Logo */}
          <Link
            href="/#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="group flex items-center gap-2.5 text-lg font-extrabold tracking-tight sm:text-xl"
          >
            <Image
              src="/fadi_logo.png"
              alt="Fadi Asfour logo"
              width={36}
              height={36}
              priority
              className="h-9 w-9 shrink-0 rounded-lg object-contain drop-shadow-[0_0_8px_rgba(0,122,255,0.4)] transition-transform duration-200 group-hover:scale-105"
            />
            <span className="bg-gradient-to-r from-slate-900 via-primary to-blue-600 bg-clip-text text-transparent transition-opacity group-hover:opacity-90 dark:from-white dark:via-blue-100 dark:to-primary">
              Fadi Asfour&trade;
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-slate-100/70 p-1 dark:border-white/10 dark:bg-white/[0.04] md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-primary dark:text-white"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-primary/30 bg-primary/15 shadow-[0_0_16px_rgba(0,122,255,0.2)] dark:border-primary/40 dark:bg-primary/25"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop Contact CTA */}
          <div className="hidden md:flex">
            <Link
              href="/#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className={`rounded-full px-5 py-2 text-sm font-semibold text-white transition-all duration-200 ${
                activeSection === "#contact"
                  ? "bg-primary shadow-[0_0_24px_rgba(0,122,255,0.55)] ring-2 ring-blue-300/60"
                  : "bg-gradient-to-r from-primary to-blue-500 shadow-[0_4px_16px_rgba(0,122,255,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(0,122,255,0.45)]"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="rounded-xl border border-slate-200/80 bg-slate-100/70 p-2 text-slate-700 transition-colors hover:border-primary/40 hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-primary/40 dark:hover:text-white md:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            whileTap={{ scale: 0.92 }}
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.15, ease: "easeInOut" }}
              className="overflow-hidden border-t border-slate-200/70 dark:border-white/10 md:hidden"
            >
              <div className="space-y-1.5 px-4 py-4">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.18 }}
                    >
                      <Link
                        href={`/${item.href}`}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "border border-primary/30 bg-primary/15 text-primary dark:text-white"
                            : "text-slate-700 hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.03, duration: 0.18 }}
                  className="pt-2"
                >
                  <Link
                    href="/#contact"
                    onClick={(e) => handleLinkClick(e, "#contact")}
                    className="block rounded-xl bg-gradient-to-r from-primary to-blue-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-[0_4px_16px_rgba(0,122,255,0.3)] transition-opacity hover:opacity-95"
                  >
                    Contact
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
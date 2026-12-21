import BackToTop from "@/general_components/BackToTop";
import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
const socialLinks = [
  {
    href: "https://github.com/Fadi-Asfour",
    label: "GitHub Profile",
    icon: FaGithub,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/fadi-asfour",
    label: "LinkedIn Profile",
    icon: FaLinkedin,
    external: true,
  },
  {
    href: "https://wa.me/+963936778940",
    label: "WhatsApp Contact",
    icon: FaWhatsapp,
    external: true,
  },
  {
    href: "mailto:fadi.asfour77@gmail.com",
    label: "Send Email",
    icon: FaEnvelope,
    external: false,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <BackToTop />
      <footer className="relative z-10 mt-16 border-t border-white/10 bg-slate-950/55 backdrop-blur-md">
        {/* Subtle top accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />

        <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Top Row: Brand & Socials */}
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            {/* Brand */}
            <div className="text-center md:text-left">
              {/* <Link
                href="#home"
                className="group inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_10px_#007aff]" />
                <span className="bg-gradient-to-r from-white via-blue-100 to-primary bg-clip-text text-transparent transition-opacity group-hover:opacity-90">
                  Fadi Asfour&trade;
                </span>
              </Link> */}
              <Link
                href="#home"
                // onClick={() => handleLinkClick("#home")}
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
              <p className="mt-2 max-w-xs text-sm text-slate-400">
                &copy; {year} Fadi Portfolio. All rights reserved.{" "}
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-3">
              {socialLinks.map(({ href, label, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-lg text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/15 hover:text-primary hover:shadow-[0_0_16px_rgba(0,122,255,0.3)]"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Bar: Copyright & Tech Stack */}
          <div className="mt-2 flex flex-col items-center justify-between gap-1 border-t border-white/10 pt-2 text-xs text-slate-400 sm:flex-row sm:text-sm"></div>
        </div>
      </footer>
    </>
  );
}

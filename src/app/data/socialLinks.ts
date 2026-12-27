import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export interface SocialLink {
  href: string;
  label: string;
  icon: IconType;
  external: boolean;
}

export const socialLinks: SocialLink[] = [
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
    href: "https://wa.me/963936778940",
    label: "WhatsApp Contact",
    icon: FaWhatsapp,
    external: true,
  },
  {
    href: "mailto:contact@fadiasfour.me",
    label: "Send Email",
    icon: FaEnvelope,
    external: false,
  },
];
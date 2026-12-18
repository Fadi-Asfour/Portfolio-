export type ContactIconKey = "email" | "phone" | "location";

export interface ContactInfoItem {
  id: string;
  label: string;
  value: string;
  href?: string;
  icon: ContactIconKey;
}

export const contactContent = {
  heading: "Get in Touch",
  intro:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.",
};

export const contactInfo: ContactInfoItem[] = [
  {
    id: "email",
    label: "Email",
    value: "fadi.asfour77@gmail.com",
    href: "mailto:fadi.asfour77@gmail.com",
    icon: "email",
  },
  {
    id: "phone",
    label: "Phone",
    value: "+963 936-778-940",
    href: "tel:+963936778940",
    icon: "phone",
  },
  {
    id: "location",
    label: "Location",
    value: "Damascus, Syria",
    icon: "location",
  },
];
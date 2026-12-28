import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import AmbientBackground from "./components/ui/AmbientBackground";
import CustomCursor from "./components/ui/CustomCursor";
import { ThemeProvider } from "./context/ThemeContext";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// export const viewport: Viewport = {
//   themeColor: "#070c18",
//   colorScheme: "dark",
// };
export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://fadiasfour.me"),
  title: {
    default:
      "Fadi Asfour | Software Engineer, AI Specialist & Teaching Assistant",
    template: "%s | Fadi Asfour",
  },
  description:
    "Explore Fadi Asfour's software engineering and AI projects, Flutter and Next.js development experience, NLP research, and teaching work.",
  keywords: [
    "Fadi Asfour",
    "Software Engineer",
    "AI Specialist",
    "Flutter Developer",
    "Next.js Developer",
    "TypeScript",
    "NLP Research",
    "Teaching Assistant",
  ],
  authors: [{ name: "Fadi Asfour", url: "https://fadiasfour.me" }],
  creator: "Fadi Asfour",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fadiasfour.me",
    siteName: "Fadi Asfour Portfolio",
    title: "Fadi Asfour | Software Engineer & AI Specialist",
    description:
      "Building scalable mobile and web systems, enterprise platforms, and AI/NLP research.",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Fadi Asfour - Software Engineer & AI Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fadi Asfour | Software Engineer & AI Specialist",
    description:
      "Building scalable mobile and web systems, enterprise platforms, and AI/NLP research.",
    images: ["/og-image.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Fadi Asfour",
  url: "https://fadiasfour.me",
  jobTitle: "Software Engineer, AI Specialist & Teaching Assistant",
  sameAs: [
    "https://github.com/Fadi-Asfour",
    "https://www.linkedin.com/in/fadi-asfour",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-slate-950 font-sans text-white antialiased selection:bg-primary/30 selection:text-white transition-colors">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CustomCursor />
        <ThemeProvider>
          <AmbientBackground />
          <Navbar />
          <main className="relative z-10 min-h-screen">{children}</main>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

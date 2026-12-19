import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import AmbientBackground from "./components/ui/AmbientBackground";
import "./globals.css";
import CustomCursor from "./components/ui/CustomCursor";
import { ThemeProvider } from "./context/ThemeContext";

// import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fadi Asfour - Portfolio",
  description:
    "Fadi Asfour is a Software Engineer specializing in mobile and web development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-[#070c18] text-white transition-colors ${geistSans.variable} ${geistMono.variable}`}
      >
        <CustomCursor />
        <ThemeProvider>
          <AmbientBackground />
          <Navbar />
          <main className="relative z-10 min-h-screen">{children}</main>
          {/* <Footer /> */}
        </ThemeProvider>
      </body>
    </html>
  );
}

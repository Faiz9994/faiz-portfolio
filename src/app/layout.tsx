import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import DarkEyesTransition from "@/components/DarkEyesTransition";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import PlumIntro from "@/components/PlumIntro";
import SmoothScroll from "@/components/SmoothScroll";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Mohammad Faiz — Full-Stack Developer & AI Engineer",
  description:
    "Building intelligent products, AI-powered applications, and meaningful digital experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <ThemeProvider>
          <PlumIntro />
          <DarkEyesTransition />
          <SmoothScroll />
          <Navbar />
          <ScrollProgressBar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/components/header";
import { ThemeProvider } from "./components/ThemeProvider";
import HeroSection from "./components/HeroSection";
import Projects from "./components/Projects";
import { RevealLinks } from "./components/Links";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

export const metadata: Metadata = {
  title: "Luka Milanovic",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
        <Header />
        <HeroSection />
        <Projects />
        <Resume />
        <Contact />
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import Navbar, { type Navigation } from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";
import { ToastContainer } from "react-toastify";
import { cn } from "@/lib/utils";
import BackToTopButton from "@/components/BacktoTopButton";
import { fetchData } from "@/lib/fetchdata";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://abhishekvalsan.vercel.app"),
  title: {
    default: "Abhishek Valsan | Full-Stack Developer",
    template: "%s | Abhishek Valsan",
  },
  description:
    "Full-stack developer with 1.5+ years of experience building scalable web applications using Next.js, React, Node.js, PostgreSQL, and Redis.",
  authors: [{ name: "Abhishek Valsan" }],
  icons: {
    icon: "/fav.png",
  },
  openGraph: {
    title: "Abhishek Valsan | Full-Stack Developer",
    description:
      "Full-stack developer building scalable web applications with Next.js, Node.js, PostgreSQL, Redis, and AI integrations.",
    url: "https://abhishekvalsan.vercel.app",
    siteName: "Abhishek Valsan Portfolio",
    type: "website",
    images: ["/projects/portfolio.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Valsan | Full-Stack Developer",
    description:
      "Full-stack developer building scalable web applications with Next.js, Node.js, PostgreSQL, and Redis.",
    images: ["/projects/portfolio.png"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navs = await fetchData<Navigation[]>("/api/navigations");

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("select-none min-h-screen pb-10", inter.className)}>
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(document.cookie.includes("theme=dark")){document.documentElement.classList.add("dark")}}catch(e){}`}
        </Script>
        <Navbar navs={navs} />
        {children}
        <Footer />
        <ToastContainer />
        <BackToTopButton />
      </body>
    </html>
  );
}

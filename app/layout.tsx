// app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LeetCode Progress Analyzer",
  description:
    "Analyze your LeetCode progress with beautiful charts, difficulty breakdowns, topic insights, and AI-powered recommendations.",
  keywords: ["leetcode", "coding", "progress", "analyzer", "dashboard"],
  openGraph: {
    title: "LeetCode Progress Analyzer",
    description: "Visualize your LeetCode journey with insights and AI recommendations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#060910] text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}

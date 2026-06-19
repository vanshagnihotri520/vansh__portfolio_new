import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vansh Agnihotri | Full Stack Developer & BCA Student Portfolio",
  description: "Explore the professional portfolio and CV of Vansh Agnihotri, a Full Stack Developer and BCA student at PSIT College of Higher Education. View my projects, skills, and get in touch.",
  keywords: ["Vansh Agnihotri", "Full Stack Developer", "BCA Student", "PSIT Kanpur", "Software Engineer", "Web Developer Portfolio", "React Developer", "Next.js"],
  authors: [{ name: "Vansh Agnihotri" }],
  creator: "Vansh Agnihotri",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

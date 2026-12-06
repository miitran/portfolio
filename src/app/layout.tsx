import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Himanshu Prajapati | Full-Stack & Agentic AI Developer",
  description:
    "Full-Stack Developer · Agentic AI Developer · AI/ML Enthusiast. Explore Himanshu Prajapati's projects, skills, and development journey.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Himanshu Prajapati | Full-Stack & Agentic AI Developer",
    description: "Full-Stack Developer · Agentic AI Developer · AI/ML Enthusiast",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Multi-Level Speaking Practice Platform",
  description: "Practice Multi-Level Speaking Exam Parts 1.1, 1.2, 2, and 3 with real timers, audio recording, B2 sample answers, and Uzbek vocabulary."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

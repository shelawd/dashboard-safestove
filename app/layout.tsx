import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SafeStove — Smart Kitchen Safety Monitoring",
  description:
    "AI-powered real-time kitchen safety monitoring dashboard. Track stove status, temperature, smoke detection, and motion with smart alerts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#D7D7D7]">{children}</body>
    </html>
  );
}

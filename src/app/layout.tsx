import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CyberShield AI | Cybersecurity Chatbot",
  description: "Advanced AI-powered cybersecurity assistant for pentesting, malware analysis, and network security.",
  icons: {
    icon: "/shield.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#00ff41" />
      </head>
      <body className={`${inter.className} bg-[#09090b] text-white selection:bg-[#00ff4133] selection:text-[#00ff41]`}>
        <div className="cyber-grid-bg fixed inset-0 z-[-1]" />
        <div className="scanline-overlay" />
        <div className="scanline-anim" />
        {children}
      </body>
    </html>
  );
}

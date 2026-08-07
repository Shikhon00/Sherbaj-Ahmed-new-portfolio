import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CursorGlow } from "@/components/CursorGlow";
import { Particles } from "@/components/Particles";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sherbajahmed.dev"),
  title: "Sherbaj Ahmed — Full-Stack Developer",
  description:
    "Full-stack developer building RESTful APIs and full-stack applications with Node.js, Express, React, and Next.js — with applied AI tooling in LangChain, LangGraph, n8n, and MCP.",
  openGraph: {
    title: "Sherbaj Ahmed — Full-Stack Developer",
    description:
      "Full-stack developer building RESTful APIs and full-stack applications with Node.js, Express, React, and Next.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="bg-dark text-body antialiased">
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <Particles count={35} />
        </div>
        <CursorGlow />
        <div className="relative z-[1]">{children}</div>
      </body>
    </html>
  );
}

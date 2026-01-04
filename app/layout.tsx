import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Charuta Kulkarni | Senior UX Designer | AI Agent Design",
  description:
    "Senior UX Designer specializing in B2B AI SaaS agent design. Expertise in agent orchestration, enterprise AI, and marketing automation platforms.",
  keywords: [
    "UX Designer",
    "AI Agent Design",
    "B2B SaaS",
    "Product Designer",
    "Enterprise AI",
    "Agent Orchestration",
  ],
  authors: [{ name: "Charuta Kulkarni" }],
  openGraph: {
    title: "Charuta Kulkarni | Senior UX Designer | AI Agent Design",
    description:
      "Senior UX Designer specializing in B2B AI SaaS agent design. Expertise in agent orchestration, enterprise AI, and marketing automation platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { AppLayout } from "@/components/layout/AppLayout";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AuraFlow — AI Beauty CRM",
    template: "%s | AuraFlow",
  },
  description:
    "Modern AI-powered CRM for beauty brands. Segment audiences, generate hyper-personalized campaign copy via Gemini, and track omnichannel performance.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased flex">
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
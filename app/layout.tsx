import type { Metadata } from "next";
import { Open_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "./components/AppLayout";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI JD Generator | Powered by Groq",
  description:
    "Generate professional, streaming job descriptions in seconds. Built for HR teams using AI — powered by Groq's ultra-fast LLM inference.",
  keywords: [
    "job description generator",
    "AI HR tool",
    "Groq AI",
    "JD generator",
    "recruitment AI",
  ],
  openGraph: {
    title: "AI JD Generator | Powered by Groq",
    description:
      "Watch your job description appear word-by-word, powered by Groq's LLM.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${openSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <TooltipProvider delay={300}>
            <AppLayout>
              {children}
            </AppLayout>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider, ThemeProvider } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Timetable System - NEP 2020 Aligned Education Management",
  description: "Transform educational institutions with AI-powered timetable management aligned with NEP 2020. Optimize schedules, enhance learning experiences, and ensure compliance.",
  keywords: ["AI Timetable", "NEP 2020", "Education Management", "Academic Scheduling", "Multidisciplinary Education", "Credit System"],
  authors: [{ name: "AI Education Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "AI Timetable System - NEP 2020 Aligned",
    description: "Revolutionary AI-powered timetable management for educational institutions",
    url: "https://aitimetable.com",
    siteName: "AI Timetable System",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Timetable System",
    description: "NEP 2020 aligned AI-powered education management",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

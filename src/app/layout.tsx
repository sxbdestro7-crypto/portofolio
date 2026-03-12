import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sugeng Saputra | Full Stack Developer Portfolio",
  description: "Portfolio website profesional Sugeng Saputra - Full Stack Developer dengan pengalaman 5+ tahun dalam membangun solusi digital inovatif. Spesialisasi dalam React, Next.js, Node.js, dan teknologi web modern.",
  keywords: ["Sugeng Saputra", "Full Stack Developer", "Web Developer", "React Developer", "Next.js", "TypeScript", "Portfolio", "Indonesia Developer"],
  authors: [{ name: "Sugeng Saputra" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Sugeng Saputra | Full Stack Developer Portfolio",
    description: "Portfolio website profesional Sugeng Saputra - Full Stack Developer dengan pengalaman 5+ tahun",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugeng Saputra | Full Stack Developer Portfolio",
    description: "Portfolio website profesional Sugeng Saputra - Full Stack Developer",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

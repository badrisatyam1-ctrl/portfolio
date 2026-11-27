import type { Metadata } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/workspace/Sidebar";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://badrivishalpandey.me"),
  title: {
    default: "Badri Vishal Pandey — AI Engineer & Embedded Systems Builder",
    template: "%s — Badri Vishal Pandey",
  },
  description:
    "B.Tech ECE student at GCET building at the intersection of AI and embedded hardware.",
  keywords: [
    "Badri Vishal Pandey",
    "AI Engineer",
    "Embedded Systems",
    "Portfolio",
    "ECE",
    "GCET",
    "Deep Learning",
    "Arduino",
  ],
  authors: [{ name: "Badri Vishal Pandey" }],
  openGraph: {
    title: "Badri Vishal Pandey — AI Engineer & Embedded Systems Builder",
    description: "Building at the intersection of AI and embedded hardware.",
    url: "https://badrivishalpandey.me",
    siteName: "Badri Vishal Pandey",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Badri Vishal Pandey — AI Engineer & Embedded Systems Builder",
    description: "Building at the intersection of AI and embedded hardware.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.classList.remove('light','dark');document.documentElement.classList.add(t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${geist.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-vignette`}
      >
        <div className="mx-auto flex h-screen w-full max-w-[1440px] overflow-hidden bg-[var(--color-bg)] relative z-10">
          <Sidebar />
          <main className="custom-scrollbar relative flex-1 overflow-y-auto overflow-x-hidden">
            {children}
          </main>
        </div>
        <Analytics />
      </body>
    </html>
  );
}

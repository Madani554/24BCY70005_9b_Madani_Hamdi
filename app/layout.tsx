import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechFlow - Modern Digital Solutions",
  description: "Transform your business with cutting-edge technology solutions. Professional services for startups and enterprises.",
  keywords: "technology, digital solutions, innovation, web development",
  authors: [{ name: "TechFlow" }],
  openGraph: {
    title: "TechFlow - Modern Digital Solutions",
    description: "Transform your business with cutting-edge technology solutions.",
    type: "website",
    locale: "en_US",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body 
        className="relative min-h-screen w-full overflow-x-hidden bg-fixed"
        style={{
          backgroundImage: `url('/neon-bg.svg')`,
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#0a0a1a',
        }}
      >
        {/* Dark Overlay for Better Content Readability */}
        <div className="fixed inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/40 pointer-events-none z-0" />
        
        {/* Content Container - sits above background and overlay */}
        <div className="relative z-10 w-full">
          {children}
        </div>
      </body>
    </html>
  );
}

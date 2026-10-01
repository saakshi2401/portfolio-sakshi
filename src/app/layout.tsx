import type { Metadata } from "next";
import { DM_Serif_Display, Inter, Caveat } from "next/font/google";
import "./globals.css";

const serifFont = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const handwritingFont = Caveat({
  subsets: ["latin"],
  variable: "--font-handwriting",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sakshi Patil | Data Analytics • Frontend Development • AI/ML • UI/UX",
  description: "Portfolio of Sakshi Patil, a final-year Computer Science Engineering student working with data and frontend technologies while exploring AI, UI/UX and product development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} ${handwritingFont.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-bg-warm text-text-nearblack min-h-screen relative overflow-x-hidden selection:bg-accent-pink selection:text-text-nearblack">
        {/* Paper Noise Overlay */}
        <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.015] bg-[url('data:image/svg+xml,%3Csvg+viewBox%3D%220+0+200+200%22+xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter+id%3D%22noiseFilter%22%3E%3CfeTurbulence+type%3D%22fractalNoise%22+baseFrequency%3D%220.8%22+numOctaves%3D%223%22+stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect+width%3D%22100%25%22+height%3D%22100%25%22+filter%3D%22url%28%23noiseFilter%29%22%2F%3E%3C%2Fsvg%3E')]" />
        {children}
      </body>
    </html>
  );
}

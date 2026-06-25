import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/Navbar";
import LenisProvider from "@/components/LenisProvider";
import { Rubik } from "next/font/google";
import AudioProvider from "@/components/AudioProvider";
import SoundButton from "@/components/SoundButton";

const spaceGrotesk = Rubik({
  subsets: ["latin"],
  variable: "--font-main",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body className="bg-black text-white">
        <AudioProvider>
          <LenisProvider>
            <Navbar />
            {children}
            <SoundButton />
          </LenisProvider>
        </AudioProvider>
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shantanu Valekar",
              url: "https://shantanuvalekar.live",
              jobTitle: "React Developer",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pune",
                addressCountry: "India",
              },
              sameAs: [
                "https://github.com/ShantanuValekar",
                "https://www.linkedin.com/in/shantanu-valekar/",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}

// SEO Metadata
export const metadata = {
  title: {
    default: "Shantanu Valekar - IT Trainer & Full-Stack Developer",
    template: "%s | Shantanu Valekar",
  },
  description:
    "Shantanu Valekar is a Pune-based React Developer specializing in scalable frontend architecture and performance optimization.",
  openGraph: {
    title: "Shantanu Valekar - IT Trainer & Full-Stack Developer",
    description:
      "Shantanu Valekar is a Pune-based IT Trainer & Full-Stack Developer specializing in scalable frontend architecture and performance optimization.",
    url: "https://shantanuvalekar.vercel.app",       // ✅ fixed
    siteName: "Shantanu Portfolio",
    type: "website",
    images: [
      {
        url: "https://shantanuvalekar.vercel.app/og-image.png",  // ✅ fixed
        width: 1200,
        height: 630,
        alt: "Shantanu Valekar - IT Trainer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shantanu Valekar | Frontend Engineer",
    description:
      "Frontend Engineer specializing in React.js and scalable UI architecture.",
    images: ["https://shantanuvalekar.vercel.app/og-image.png"],  // ✅ fixed
  },
};
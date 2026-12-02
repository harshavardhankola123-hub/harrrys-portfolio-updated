import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono, Reggae_One } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Manga-title face for the envelope name — covers both Latin and Japanese glyphs
const reggaeOne = Reggae_One({
  variable: "--font-reggae-one",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Kola Harshavardhan — Design Engineer / Motion Systems",
  description: "Portfolio of Kola Harshavardhan — design engineer building adaptive learning systems, generative AI interfaces, and kinetic editorial experiences.",
  authors: [{ name: "Kola Harshavardhan" }],
  openGraph: {
    title: "Kola Harshavardhan — Design Engineer",
    description: "Adaptive learning systems, AI interfaces, kinetic editorial experiences.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Kola Harshavardhan — Design Engineer",
    description: "Adaptive learning systems, AI interfaces, kinetic editorial experiences.",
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
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${reggaeOne.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { const saved = localStorage.getItem("theme"); const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; document.documentElement.classList.toggle("dark", dark); } catch { document.documentElement.classList.toggle("dark", matchMedia("(prefers-color-scheme: dark)").matches); }`,
          }}
        />
      </head>
      <body className="grain min-h-full flex flex-col">
        <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0" focusable="false">
          <filter id="theme-ink-warp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="34" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}

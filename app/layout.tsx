import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CloudDefs } from "@/components/Cloud";
import { RevealObserver } from "@/components/RevealObserver";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    : undefined,
  title: {
    default: "Marlowby: Explore your city, one box at a time",
    template: "%s · Marlowby",
  },
  description:
    "Marlowby is a monthly subscription box featuring the best local products, small businesses and cultural experiences from a different U.S. city every month. Launching May 2027.",
  openGraph: {
    title: "Marlowby: Explore your city, one box at a time",
    description: "Local products, small businesses and cultural experiences from a new U.S. city every month.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Runs before first paint so scroll-reveal content starts hidden only when JavaScript is available.
const bootScript = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <CloudDefs />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}

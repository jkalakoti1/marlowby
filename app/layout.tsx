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
    default: "Marlowby: the world's kitchens, flown to your door",
    template: "%s · Marlowby",
  },
  description:
    "A new country lands at your door every month. Small-batch pantry goods from 64 countries, harvested, packed and flown fresh in 72 hours.",
  openGraph: {
    title: "Marlowby: the world's kitchens, flown to your door",
    description: "Small-batch food from 64 countries, flown fresh every month.",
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

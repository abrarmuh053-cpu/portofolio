import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Providers from "@/components/Providers";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://muhabrar.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Muh. Maulana Abrar — Mahasiswa Teknik Informatika FIKOM UMI",
  description:
    "Portofolio pribadi Muh. Maulana Abrar, mahasiswa Teknik Informatika FIKOM UMI Makassar. Menampilkan ReWear UMI, Sistem Antrean Klinik (Java Swing & MySQL), sertifikat, dan aktivitas GitHub live.",
  openGraph: {
    title: "Muh. Maulana Abrar — Mahasiswa Teknik Informatika FIKOM UMI",
    description:
      "Portofolio pribadi Muh. Maulana Abrar: karya web, aplikasi desktop Java & MySQL, sertifikat resmi, dan aktivitas GitHub langsung.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Muh. Maulana Abrar — Portofolio Teknik Informatika FIKOM UMI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muh. Maulana Abrar — Mahasiswa Teknik Informatika FIKOM UMI",
    description:
      "Portofolio pribadi Muh. Maulana Abrar: karya web, aplikasi desktop Java & MySQL, sertifikat resmi, dan aktivitas GitHub langsung.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg-page)] font-sans text-[var(--text-primary)] antialiased overflow-x-hidden transition-colors duration-300">
        <Providers>{children}</Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

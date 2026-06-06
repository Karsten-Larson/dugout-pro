import type { Metadata } from "next";
import { Archivo_Narrow, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/navigation/footer";
import { RosterProvider } from "@/context/roster-context";
import { PlayerModal } from "@/components/player/player-modal";

const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dugout Pro",
    template: "%s | Dugout Pro",
  },
  description:
    "Little league baseball lineup builder for coaches on the field.",
  applicationName: "Dugout Pro",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Dugout Pro",
    statusBarStyle: "default",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#04162f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoNarrow.variable} ${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="application-name" content="Dugout Pro" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Dugout Pro" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="theme-color" content="#04162f" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />

        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="flex flex-col bg-background min-h-full text-text-main">
        <RosterProvider>
          <div className="bg-[radial-gradient(circle_at_top_left,rgba(26,43,69,0.12),transparent_34%),radial-gradient(circle_at_top_right,rgba(214,64,53,0.12),transparent_30%),linear-gradient(180deg,#f8f9fa_0%,#f3f4f5_100%)] pb-28 md:pb-10 min-h-screen text-text-main">
            <Header />

            {children}

            <PlayerModal />

            <Footer />
          </div>
        </RosterProvider>
      </body>
    </html>
  );
}

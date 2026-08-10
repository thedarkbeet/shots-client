import type { Metadata } from "next";

import "./globals.css";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: {
    default: "shots.thebeet.dev",
    template: "%s — shots.thebeet.dev",
  },
  description: "Street and documentary photography by thebeet.",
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
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main className="flex flex-1 flex-col">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";

// Departure Mono (SIL OFL), the pixel mono of the pcstyle.dev desktop
const departure = localFont({
  src: "./fonts/DepartureMono-Regular.woff2",
  variable: "--font-departure",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://s.pcstyle.dev"),
  title: "~/s · pcstyle",
  description: "short links for pcstyle.dev.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "~/s · pcstyle",
    description: "short links for pcstyle.dev.",
    url: "https://s.pcstyle.dev",
    siteName: "s.pcstyle.dev",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "~/s · pcstyle",
    description: "short links for pcstyle.dev.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={departure.variable}>
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}

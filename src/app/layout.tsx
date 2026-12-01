import type { Metadata } from "next";
import { Outfit, Onest } from "next/font/google";
import Script from "next/script";
import "../styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "500"],
  variable: "--font-outfit",
  display: "swap",
});

const onest = Onest({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-onest",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://roydontay.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Roydon Tay Kaiying",
    template: "%s | Roydon Tay Kaiying",
  },
  description:
    "Personal portfolio and technical articles by Roydon Tay Kaiying, Data Science and Analytics undergraduate at the National University of Singapore.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Roydon Tay Kaiying",
    title: "Roydon Tay Kaiying",
    description:
      "NUS Data Science undergraduate shipping agent systems, machine learning models, and technical writing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roydon Tay Kaiying",
    description:
      "NUS Data Science undergraduate shipping agent systems, machine learning models, and technical writing.",
  },
};

const themeInitScript = `
document.documentElement.classList.add("js");
try {
  var t = localStorage.getItem("theme");
  if (t !== "light" && t !== "dark") {
    t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = t;
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${onest.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}

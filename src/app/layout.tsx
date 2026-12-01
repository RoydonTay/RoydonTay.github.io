import type { Metadata } from "next";
import Script from "next/script";
import "../styles/globals.css";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;500&family=Onest:wght@400&display=swap"
          rel="stylesheet"
        />
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}

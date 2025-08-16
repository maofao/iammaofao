import type { Metadata } from "next";
import "../styles/globals.css";
import "../styles/fonts.css";

export const metadata: Metadata = {
  title: {
    default: "iammaofao — портфолио",
    template: "%s | iammaofao"
  },
  description: "Портфолио разработчика iammaofao. Веб, дизайн, проекты, контакты.",
  keywords: [
    "iammaofao",
    "портфолио",
    "web developer",
    "frontend",
    "react",
    "nextjs",
    "typescript",
    "дизайн",
    "проекты",
    "контакты"
  ],
  authors: [{ name: "iammaofao", url: "https://github.com/maofao" }],
  creator: "iammaofao",
  openGraph: {
    title: "iammaofao — портфолио",
    description: "Портфолио разработчика iammaofao. Веб, дизайн, проекты, контакты.",
    url: "",
    siteName: "iammaofao",
    locale: "ru_RU",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "iammaofao — портфолио",
    description: "Портфолио разработчика iammaofao. Веб, дизайн, проекты, контакты.",
    creator: "@iammaofao"
  },
  icons: {
    icon: "/cls.png",
    shortcut: "/cls.png",
    apple: "/cls.png"
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

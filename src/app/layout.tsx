import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pharmaistro.com"),
  title: {
    default: "Pharmaistro — Empowering Pharmacy Professionals to Innovate with AI",
    template: "%s | Pharmaistro",
  },
  description:
    "Pharmaistro helps pharmacists, technicians, and students build practical AI skills and integrate AI tools into daily pharmacy practice.",
  openGraph: {
    title: "Pharmaistro — Empower to Innovate",
    description:
      "Practical AI training built for pharmacy professionals — no technical background required.",
    url: "https://www.pharmaistro.com",
    siteName: "Pharmaistro",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharmaistro — Empower to Innovate",
    description:
      "Practical AI training built for pharmacy professionals — no technical background required.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} style={{ colorScheme: "light" }}>
      <body className="min-h-full flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

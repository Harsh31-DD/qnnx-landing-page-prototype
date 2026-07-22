import type { Metadata } from "next";
import { Outfit, Inter, Fraunces } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "QNNX | Post-Quantum Cryptographic Infrastructure",
  description: "Guarding Tomorrow's Digital Infrastructure with military-grade, NIST-compliant Post-Quantum Cryptographic algorithms and zero-trust security layers.",
  keywords: [
    "Post-Quantum Cryptography",
    "PQC",
    "Cybersecurity",
    "Kyber",
    "Dilithium",
    "NIST Compliant",
    "Quantum-Resistant Encryption",
    "Zero Trust",
  ],
  openGraph: {
    title: "QNNX | Post-Quantum Cryptographic Infrastructure",
    description: "Military-grade post-quantum security protecting critical systems against tomorrow's quantum threats.",
    url: "https://www.qnnx.in",
    siteName: "QNNX Security",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QNNX | Post-Quantum Cryptographic Infrastructure",
    description: "Military-grade post-quantum security protecting critical systems against tomorrow's quantum threats.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-primary-text font-sans">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}

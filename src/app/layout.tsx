import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompareDrawer from "@/components/compare/CompareDrawer";
import { CompareProvider } from "@/context/CompareContext";
import { SavedCollegesProvider } from "@/context/SavedCollegesContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PathFinder | College Discovery & Admission Predictor",
  description: "Find the best colleges, search courses and fees, compare colleges side-by-side, and predict your admission probability based on exam ranks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <CompareProvider>
          <SavedCollegesProvider>
            <Navbar />
            <main className="flex-grow flex flex-col">
              {children}
            </main>
            <CompareDrawer />
            <Footer />
          </SavedCollegesProvider>
        </CompareProvider>
      </body>
    </html>
  );
}

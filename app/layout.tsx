import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/header";
import { Providers } from "@/app/providers/provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bezgansejje - Лабораторная работа по информационной безопасности",
  description: "Изучение защиты от XSS и CSRF атак в веб-приложениях",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900 min-h-screen`}
      >
        <Providers>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          
          {/* Футер */}
          <footer className="bg-white border-t border-gray-200 mt-16">
            <div className="container-custom py-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                  <p className="font-semibold text-gray-800">Bezgansejje</p>
                  <p className="text-gray-600 text-sm">Лабораторная работа по информационной безопасности</p>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-gray-500 text-sm">© 2025</p>
                </div>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
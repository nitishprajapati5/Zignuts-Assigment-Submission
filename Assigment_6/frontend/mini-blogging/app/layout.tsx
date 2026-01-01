import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TanstackQueryClientProvider from "./_Providers/QueryClientProvider";
import ReduxReducer from "./_Providers/ReduxReducer";
import {PenIcon} from "lucide-react";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini Blogging Platform",
  description: "Blogging Platform"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReduxReducer>
          <TanstackQueryClientProvider>{children}
            <Toaster position="top-right" richColors />
          </TanstackQueryClientProvider>
        </ReduxReducer>
      </body>
    </html>
  );
}

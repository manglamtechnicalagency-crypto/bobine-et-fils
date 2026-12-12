import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans } from "next/font/google";
import { MotionPreferencesProvider } from "@/components/layout/MotionPreferencesProvider";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { Navbar } from "@/components/layout/Navbar";
import { StockistDrawerProvider } from "@/components/layout/StockistDrawerProvider";
import { StockistDrawer } from "@/components/ui/StockistDrawer";
import { BRAND } from "@/config/brand";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: BRAND.tagline,
  description: BRAND.valueProp,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#F7D131] selection:text-[#241612]">
        <div id="top" />
        <MotionPreferencesProvider>
          <StockistDrawerProvider>
            <Navbar />
            {children}
            <MotionToggle />
            <StockistDrawer />
          </StockistDrawerProvider>
        </MotionPreferencesProvider>
      </body>
    </html>
  );
}

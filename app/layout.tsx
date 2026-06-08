import type { Metadata } from "next";
import { Young_Serif, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/lib/cart";

const youngSerif = Young_Serif({
  weight: "400",
  variable: "--font-young-serif",
  subsets: ["latin"],
  display: "swap",
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Highdrinx — Handcrafted Wooden Benches & Display Ledges",
  description:
    "Raise Your Spirits. Hand-crafted wooden benches and display ledges. Each piece built to last.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${bricolageGrotesque.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <CartProvider>
            <Nav />
            <div className="flex-1 pt-16">{children}</div>
            <Footer />
          </CartProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

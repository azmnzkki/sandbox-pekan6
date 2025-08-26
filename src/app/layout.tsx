import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Providers from "@/providers/QueryClientProvider";
import Footer from "@/components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700"], // atur sesuai kebutuhan
});

export const metadata: Metadata = {
  title: "Furnitura - Elegant Furniture Website",
  description: "Website furniture elegan dengan desain modern dan menarik",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakartaSans.variable} antialiased font-sans`}>
        <Providers>
          <Header />
          <main className="mt-12">{children}</main>
        </Providers>
        <Footer />
      </body>
    </html>
  );
}

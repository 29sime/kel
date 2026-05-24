import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/Components/footer";
import Header from "@/Components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pamasoul Tackle Shop",
  description: "Your go-to fishing tackle shop",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Your Header at the top */}
        <Header />
        
        <main>
          {children}
        </main>

        {/* Your Footer at the bottom */}
        <Footer />
      </body>
    </html>
  );
}
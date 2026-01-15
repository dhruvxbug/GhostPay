import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Slush Style Font
import "./globals.css";
import { WalletProvider } from "@/components/providers/WalletProvider";
import { Toaster } from "@/components/ui/sonner";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GhostPay 👻",
  description: "Privacy-preserving payments on Solana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={outfit.className}>
        <WalletProvider>
          {children}
          <Toaster />
        </WalletProvider>
      </body>
    </html>
  );
}

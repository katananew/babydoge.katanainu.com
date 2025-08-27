import { Jost, Khand } from "next/font/google";
import "./globals.css";
import { Web3Modal } from "@/context/web3modal";
import Providers from "@/lib/provider";
import GoogleAnalytics from "./GoogleAnalytics";
import Head from "next/head";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jost",
});

const khand = Khand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-khand",
});

export const metadata = {
  title: "BabyDoge-KatanaInu",
  description:
    "Multiplayer on chain action game and minting platform - BabyDoge",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
   
      <body className={`${khand.variable} ${jost.variable}`}>
        {" "}
        <Providers>
          <Web3Modal>
            <GoogleAnalytics />

            {children}
          </Web3Modal>
        </Providers>
      </body>
    </html>
  );
}

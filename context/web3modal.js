"use client";

import { createWeb3Modal, defaultConfig } from "@web3modal/ethers5/react";

// 1. Get projectId at https://cloud.walletconnect.com
const projectId = "8ec0c378d24abbf93366b8f866a41d6c";

// 2. Set chains
const mainnet = {
  chainId: 13371,
  name: "Immutable zkEVM Mainnet",
  currency: "IMX",
  explorerUrl: "https://explorer.immutable.com/",
  rpcUrl: "https://rpc.immutable.com",
};

// 3. Create a metadata object
const metadata = {
  name: "BabyDoge-KatanaInu",
  description:
    "Multiplayer on chain action game and minting platform - BabyDoge",
  url: "https://babydoge.katanainu.com/", // origin must match your domain & subdomain
  icons: [
    "https://babydoge.katanainu.com/_next/image?url=%2Fassets%2Fimages%2FkatanaLogo.webp&w=64&q=75",
  ],
};

// 4. Create Ethers config
const ethersConfig = defaultConfig({
  /*Required*/
  metadata,

  /*Optional*/
  enableEIP6963: true, // true by default
  enableInjected: true, // true by default
  enableCoinbase: true, // true by default
  rpcUrl: "https://rpc.immutable.com", // used for the Coinbase SDK
  defaultChainId: 13371, // used for the Coinbase SDK
});

// 5. Create a Web3Modal instance
createWeb3Modal({
  ethersConfig,
  chains: [mainnet],
  projectId,
  enableAnalytics: true, // Optional - defaults to your Cloud configuration
  enableOnramp: true, // Optional - false as default
});

export function Web3Modal({ children }) {
  return children;
}

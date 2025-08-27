"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import FullWidthBorder from "../shared/FullWidthBorder";
import { RWebShare } from "react-web-share";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { ethers, providers } from "ethers";

import passportInstance from "@/context/passport";
import { endPoint } from "@/hooks/queryConstant";
import {
  useWeb3ModalAccount,
  useWeb3Modal,
  useWeb3ModalProvider,
} from "@web3modal/ethers5/react";
import LootboxAddress from "@/contracts/LootboxAddress.json";
import LootboxAbi from "@/contracts/Lootbox.json";
import CollectionAddress from "@/contracts/CollectionAddress.json";
import CollectionAbi from "@/contracts/Collection.json";
import { toast } from "react-toastify";
import { useQueryGetTotalMinted } from "@/hooks/useQuery";
import Loader from "@/app/loading";
import { Button } from "../ui/button";
import { passport } from "@imtbl/sdk";
export default function MintingDetails() {
  const [miningNumber, setMiningNumber] = useState(0);
  const { walletProvider } = useWeb3ModalProvider();

  const [isMinting, setIsMinting] = useState(false);
  const [isMinted, setIsMinted] = useState(false);
  const { open, close } = useWeb3Modal();
  const { data: totalMinted, refetch } = useQueryGetTotalMinted();
  const [mintingPercentage, setMintingPercentage] = useState(0);
  const [imxAddress, setImxAddress] = useState();

  const { address, chainId, isConnected } = useWeb3ModalAccount();

  const [minting, setMinting] = useState(1);
  const params = useSearchParams();
  let refCode = params.getAll("ref");

  const totalMiningNumber = 1000;

  const mainContentRef = useRef(null);
  const [mainContentWidth, setMainContentWidth] = useState(null);
  const [mainContentHeight, setMainContentHeight] = useState(null);

  const textVariant = {
    initial: {
      opacity: 0,
      y: 30,
      transition: { duration: 0.75 },
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75 },
    },
  };
  const imgVariant = {
    initial: {
      opacity: 0,
      x: 20,
      transition: { duration: 0.75 },
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75 },
    },
  };

  const getSingleMintDetails = async () => {
    try {
      const config = {
        method: "POST",
        url: `${endPoint}/referral/mint`,
        data: {
          referralCode: refCode[0],
          size: minting,
          address: address,
          collectionAddress: CollectionAddress.address,
        },
      };
      axios
        .request(config)
        .then((response) => {
          mintSingleCollection(response?.data);
        })
        .catch((error) => {
          console.log(error);
        });
    } catch (error) {
      console.log(error);
    }
  };

  const mintSingleCollection = async (res) => {
    try {
      setIsMinting(true);

      const provider = new ethers.providers.Web3Provider(walletProvider);
      const signer = provider.getSigner();
      const lootbox = new ethers.Contract(
        LootboxAddress.address,
        LootboxAbi,
        signer
      );
      const collectionContract = new ethers.Contract(
        CollectionAddress.address,
        CollectionAbi,
        signer
      );
      let price;

      if (res?.data?.isWhitelisted) {
        price = (await collectionContract.whitelistNftPrice()) * minting;
      } else {
        price = (await collectionContract.publicNftPrice()) * minting;
      }

      const { r, s, v } = ethers.utils.splitSignature(res?.signature);
      const Proof = {
        v,
        r,
        s,
      };
      const mint = await lootbox.mintSingleCollection(
        res?.data?.subType,
        res?.data?.nonce,
        res?.data?.referralCode,
        CollectionAddress.address,
        address,
        res?.data?.referralAddress,
        res?.data?.isWhitelisted,
        res?.data?.isReferred,
        Proof,
        { value: price.toString() }
      );
      await mint.wait();
      setIsMinting(false);
      setIsMinted(true);
      refetch();
    } catch (error) {
      setIsMinting(false);
      console.log(error);
      console.log(error);
      toast.error(error?.data?.message);
      toast.error(error?.reason);
    }
  };

  const getLootBoxDetails = async () => {
    try {
      const config = {
        method: "POST",
        url: `${endPoint}/referral/mint`,
        data: {
          referralCode: refCode[0],
          size: minting,
          address: address,
          collectionAddress: CollectionAddress.address,
        },
      };
      axios
        .request(config)
        .then((response) => {
          mintSingleCollection(response?.data);
        })
        .catch((error) => {
          console.log(error);
        });
    } catch (error) {
      console.log(error);
    }
  };

  const connectPassportWallet = async () => {
    try {
      // Connect to the provider
      const provider = passportInstance.connectEvm();
      const web3Provider = new providers.Web3Provider(provider);
      const signer = web3Provider.getSigner();

      // Request the user's Ethereum address
      const [userAddress] = await provider.request({
        method: "eth_requestAccounts",
      });
      setImxAddress(userAddress);

      // Configure the request for the referral minting
      const config = {
        method: "POST",
        url: `${endPoint}/referral/mint`,
        data: {
          referralCode: refCode[0],
          size: minting,
          address: userAddress,
          collectionAddress: CollectionAddress.address,
        },
      };

      // Make the request to the referral mint endpoint
      const response = await axios.request(config);

      // Check for a valid response
      if (!response?.data?.data) {
        throw new Error("Invalid response data");
      }

      const lootbox = new ethers.Contract(
        LootboxAddress.address,
        LootboxAbi,
        signer
      );
      const collectionContract = new ethers.Contract(
        CollectionAddress.address,
        CollectionAbi,
        signer
      );

      // Determine the price based on whitelist status
      const price = response.data.data.isWhitelisted
        ? (await collectionContract.whitelistNftPrice()) * minting
        : (await collectionContract.publicNftPrice()) * minting;

      // Split the signature into r, s, v components
      const { r, s, v } = ethers.utils.splitSignature(response.data.signature);
      const Proof = { v, r, s };

      // Mint the NFT
      const mint = await lootbox.mintSingleCollection(
        response.data.data.subType,
        response.data.data.nonce,
        response.data.data.referralCode,
        CollectionAddress.address,
        userAddress,
        response.data.data.referralAddress,
        response.data.data.isWhitelisted,
        response.data.data.isReferred,
        Proof,
        { value: price.toString() }
      );

      // Wait for the transaction to complete
      await mint.wait();

      // Update state and refetch data
      setIsMinting(false);
      setIsMinted(true);
      refetch();
    } catch (error) {
      // Handle errors and show a toast notification
      console.error(error);
      toast.error(
        error.message || "An error occurred during the minting process"
      );
    }
  };

  // const claimNft = async () => {
  //   try {
  //     setIsMinting(true);

  //     const provider = new ethers.providers.Web3Provider(walletProvider);
  //     const signer = provider.getSigner();
  //     const lootbox = new ethers.Contract(
  //       LootboxAddress.address,
  //       LootboxAbi,
  //       signer
  //     );
  //     const claim = await lootbox.freeClaim(1, 0, "0x");
  //     await claim.wait();
  //     setIsMinting(false);
  //     setIsMinted(true);
  //   } catch (error) {
  //     toast.error(error?.data?.message);
  //     toast.error(error?.reason);
  //     console.log(error);
  //   }
  // };

  const getMintingPercentage = () => {
    const percentage = (totalMinted * 100) / 1000;
    setMintingPercentage(percentage);
  };

  useEffect(() => {
    passportInstance.loginCallback();
  }, []);
  useEffect(() => {
    getMintingPercentage();
  }, [totalMinted]);

  const rightCardsVariant = {
    initial: {
      opacity: 0,
      x: -30,
      transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
    },
    animate: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.75,
        delay: 0.35 * i,
        ease: [0.76, 0, 0.24, 1],
      },
    }),
  };

  useEffect(() => {
    if (mainContentRef.current) {
      setMainContentWidth(mainContentRef.current.clientWidth);
      setMainContentHeight(mainContentRef.current.clientHeight);
    }

    function handleResize() {
      setMainContentWidth(mainContentRef.current.clientWidth);
      setMainContentHeight(mainContentRef.current.clientHeight);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (isMinted) {
      const timer = setTimeout(() => {
        setIsMinted(false);
      }, 5000);

      // Cleanup the timer if the component unmounts or if isMinted changes
      return () => clearTimeout(timer);
    }
  }, [isMinted]);

  // 383838 / 100
  // 434242 / 12

  return (
    <section
      id="mint-section"
      className="text-white overflow-hidden bg-[url('/assets/images/banner-bg-2.webp')] bg-cover bg-center mt-5 sm:mt-12 md:mt-14 lg:mt-20 relative"
    >
      {/* bottom gradient overlay */}
      <div
        className="h-[20%] absolute z-[3] bg-gradient-to-b from-transparent to-black bottom-0"
        style={{
          width: `${mainContentWidth}px`,
        }}
      />
      {/* full width gradient overlay */}
      <div
        className="bg-gradient-to-b from-transparent to-black z-[1] absolute"
        style={{
          width: `${mainContentWidth}px`,
          height: `${mainContentHeight}px`,
        }}
      />
      <div
        className="bg-gradient-to-b from-transparent to-black z-[1] absolute bottom-0 left-0"
        style={{
          width: `${mainContentWidth}px`,
          height: `${mainContentHeight / 2}px`,
        }}
      />

      {/* main content */}
      <div ref={mainContentRef} className="main-container relative z-10 ">
        {/* btn */}
        <div className="py-12 sm:py-8 md:pt-10 flex flex-col justify-center items-center gap-7">
          <div>
            <Image
              src={"/assets/icons/text-top-yellow.svg"}
              alt=""
              width={310}
              height={14}
            />
            <h5 className="uppercase text-base sm:text-lg md:text-xl font-bold tracking-[5px] text-center">
              MINT Here
            </h5>
          </div>
          <div>
            <p className="text-lg sm:text-xl md:text-2xl font-light text-white/80 text-center leading-5 sm:leading-normal mb-1 lg:mb-0">
              Each loot box include one of three skins for
              <span className="text-yellow2 font-medium"> BabyDoge</span>{" "}
              Character
            </p>
            {/* <p className="text-xs sm:text-sm md:text-base text-white/80 text-center">
              Check for Katana Inu Ecosystem for Renting, Staking, our
              Marketplace or for purchasing our $Kata Token:
            </p> */}
          </div>
        </div>
        {/* content */}
        <div className="flex flex-col justify-center items-center lg:justify-start lg:items-start lg:flex-row relative gap-10 lg:gap-0">
          <div className="lg:w-[22%] xl:w-[25%] 2xl:w-[30%] relative bottom-20 lg:bottom-10">
            <Image
              src={"/assets/images/mint-ch-1.png"}
              alt=""
              width={617}
              height={899}
              className="object-contain"
            />
          </div>
          {/* middle card */}
          <div className="-mt-36 lg:-mt-0 relative lg:col-start-3 lg:col-end-9 2xl:col-start-3 2xl:col-span-3 flex-1 w-full sm:w-[90%] md:w-[80%] lg:w-[56%] xl:w-[50%] 2xl:w-[40%] bg-[url('/assets/images/min-frame.png')] bg-no-repeat bg-cover px-4 xl:px-10 2xl:px-10 min-card-bg">
            {/* card content */}
            {/* ////////////////////////////////////////////// */}
            {/* content */}
            <div className="flex flex-col gap-3 md:gap-4 2xl:gap-6 justify-center items-center max-w-[418px] 2xl:max-w-[600px] mx-auto pt-7 pb-9 xl:pt-10 2xl:pt-14 mint-card">
              {/* favourite * share * affiliate */}
              <div className="flex items-center flex-wrap justify-center gap-2 md:gap-3 xl:gap-4 w-full lg:justify-center pb-3">
                {/* favourite */}
                {/* <div className="py-2 pl-2 pr-5 bg-[#000000] rounded-full flex items-center gap-2">
                  <div className="p-2 rounded-full bg-[#E4E4E41A]">
                    <Image
                      src="/assets/icons/favourite.svg"
                      alt="favourite"
                      width={16}
                      height={16}
                    />
                  </div>
                  <p className="text-white text-xs md:text-sm font-bold">
                    Favourite
                  </p>
                </div> */}
                {/* share */}
                <div className="py-2 pl-2 pr-5 bg-[#000000] rounded-full flex items-center gap-2">
                  <div className="p-2 rounded-full bg-[#E4E4E41A]">
                    <RWebShare
                      data={{
                        text: "BabyDoge-KatanaInu",
                        url: "https://babydoge.katanainu.com",
                        title: "Share BabyDoge Link",
                      }}
                    >
                      <button>
                        <Image
                          src="/assets/icons/share.svg"
                          alt="favourite"
                          width={16}
                          height={16}
                        />
                      </button>
                    </RWebShare>
                  </div>
                  <p className="text-white text-xs md:text-sm font-bold">
                    Share
                  </p>
                </div>
                {/* affiliate */}
                <a
                  href="https://babydogereferral.katanainu.com/"
                  target="_blank"
                >
                  <div className="py-2 pl-2 pr-5 bg-[#000000] rounded-full flex items-center gap-2">
                    <div className="p-2 rounded-full bg-[#E4E4E41A]">
                      <Image
                        src="/assets/icons/affiliate.svg"
                        alt="favourite"
                        width={16}
                        height={16}
                      />
                    </div>
                    <p className="text-white text-xs md:text-sm font-bold">
                      Affiliate
                    </p>
                  </div>
                </a>
              </div>

              {/* progress and details */}
              <div className="flex items-center justify-between w-full gap-6">
                <div className="flex flex-col gap-2 lg:gap-4">
                  <p className="text-xs md:text-sm text-[#D0D4EA]">
                    Total Available (Sold/Total)
                  </p>
                  <p className="text-base md:text-lg lg:text-xl xl:text-[28px] text-white font-bold">
                    <span className="text-[#F9C306]">
                      {totalMinted?.toString()}/{totalMiningNumber}
                    </span>
                  </p>
                </div>

                {/* radial progress */}
                <div className=" rounded-full bg-[#30373F]">
                  <div
                    className="radial-progress text-[#F9C306]"
                    style={{ "--value": mintingPercentage }}
                    role="progressbar"
                  >
                    <div className="bg-[#0e0c15] p-2 rounded-full">
                      <p className="rounded-full px-2 py-3 bg-[#30373F] text-white text-base">
                        {mintingPercentage}%
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* price & mint */}
              <div className="flex flex-col gap-4 md:gap-6 w-full">
                {/* minting details */}
                <div className="flex  gap-2 md:gap-3 lg:gap-4 xl:gap-5 justify-center">
                  <div className="flex flex-col gap-2 md:gap-3 lg:gap-4 item-center justify-center">
                    <div className="flex items-center justify-center gap-2 md:gap-3 lg:gap-4">
                      <p className="text-white text-center text-sm md:text-base lg:text-lg font-semibold tracking-wide">
                        CHAIN:{" "}
                        <span className="text-[#F9C306]">Immutable zkEVM</span>
                      </p>

                      <Image
                        src="/assets/icons/imx-logo.png"
                        alt="immutable"
                        width={35}
                        height={35}
                      />
                    </div>
                    <div className="flex gap-2 justify-center  md:gap-3 lg:gap-4">
                      <p className="text-white  text-sm md:text-base lg:text-lg font-semibold tracking-wide">
                        Rarities:{" "}
                        <span className="text-[#F9C306]">Immortal</span>
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 md:gap-3 lg:gap-4">
                      <p className="text-white text-center text-sm md:text-base lg:text-lg font-semibold tracking-wide">
                        Maximum Mint Per Wallet:{" "}
                        <span className="text-[#F9C306]">10</span>
                        {/* <span className="text-[#F9C306]">
                          1 For Guaranteed /5 FCFS/ 10 Public
                        </span> */}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row justify-center items-center gap-10">
                  {/* <h4 className="text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl font-bold text-[#F9C306]">
                    25 USD{" "}
                    <span className="font-normal text-sm md:text-base lg:text-lg 2xl:text-2xl text-white">
                      (25 USD)
                    </span>
                  </h4> */}
                  {/* minting btn */}
                  <div className="flex justify-center items-center gap-3 md:gap-4 lg:gap-5">
                    {/* minting increase & decrease btn */}
                    <div className="p-2 xl:p-3 rounded-full bg-[#ffffff] flex  items-center gap-2 lg:gap-3">
                      <button
                        onClick={() => {
                          setMinting((prev) => prev + 1);
                        }}
                      >
                        <Image
                          src="/assets/icons/add-circle.svg"
                          width={32}
                          height={32}
                          alt="plus or increase btn"
                          className="w-7 h-7 2xl:w-8 2xl:h-8"
                        />
                      </button>
                      <p className="min-w-[30px] text-black text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-center font-bold">
                        {minting}
                      </p>
                      <button
                        onClick={() => {
                          if (minting === 1) {
                            return;
                          } else {
                            setMinting((prev) => prev - 1);
                          }
                        }}
                      >
                        <Image
                          src="/assets/icons/minus-sign-circle.svg"
                          width={32}
                          height={32}
                          alt="minus or decrease btn"
                          className="w-7 h-7 2xl:w-8 2xl:h-8"
                        />
                      </button>
                    </div>
                  </div>
                </div>
                {isMinting ? (
                  <div className="modal-overlay">
                    <div className="modal-box">
                      <h3 className="font-bold text-lg text-center text-[#f9c306]">
                        Confirming Your Transaction
                      </h3>
                      <p className="py-4 text-center">
                        Please wait while the transaction is being confirmed.
                      </p>
                      <div className="flex justify-center">
                        {" "}
                        <span className="loading loading-bars loading-lg text-warning "></span>
                      </div>
                    </div>
                  </div>
                ) : null}
                {isMinted ? (
                  <div className="modal-overlay">
                    <div className="modal-box">
                      <h3 className="font-bold text-lg text-center text-[#f9c306]">
                        Transaction Confirmed
                      </h3>
                      <div className="flex justify-center mt-5">
                        {" "}
                        <Image
                          width={50}
                          height={50}
                          src={"/assets/icons/check.png"}
                        />
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* public sale */}
                <div className="flex flex-col gap-5 md:gap-6 lg:gap-6 xl:gap-5 2xl:gap-6 lg:px-10 mt-4 md:mt-0">
                  {isConnected ? (
                    <button
                      onClick={getSingleMintDetails}
                      className="px-3 py-2 md:px-4 lg:px-5 lg:py-3 2xl:px-6 2xl:py-4 bg-yellow2 hover:bg-[#4d4012] transition font-bold duration-200 ease-in uppercase rounded-md text-sm lg:text-base 2xl:text-xl text-black w-full"
                    >
                      Mint Now
                    </button>
                  ) : (
                    <button
                      onClick={open}
                      className="px-3 py-2 md:px-4 lg:px-5 lg:py-3 2xl:px-6 2xl:py-4 bg-yellow2 hover:bg-[#4d4012] transition font-bold duration-200 ease-in uppercase rounded-md text-sm lg:text-base 2xl:text-xl text-black w-full"
                    >
                      Connect Wallet
                    </button>
                  )}

                  {/* white list button */}
                  <div>
                    {/* white list btn */}
                    {/* <WhitelistButton isFullWidth={true} /> */}{" "}
                    <Button
                      variant="customAnimated"
                      style={{
                        "--gradClr": "#1a1a1a",
                        "--hoverClr": "#000000",
                      }}
                      onClick={connectPassportWallet}
                      className={`w-full h-5 uppercase font-extrabold rounded-none bg-yellow2 text-sm lg:text-base 2xl:text-xl text-black hover:text-white`}
                    >
                      Mint with IMX PASSPORT
                    </Button>
                  </div>
                </div>
                <div className="flex items-center  gap-5 md:gap-4">
                  {/* <p className="text-sm md:text-base text-white uppercase">
                    <span className="text-[#F9C306] font-semibold">
                      PRICE
                    </span>{" "}
                    16 IMX
                  </p> */}
                  <p className="text-sm md:text-base text-white uppercase">
                    <span className="text-[#F9C306] font-semibold">
                      Public Price:
                    </span>{" "}
                    16 IMX(25$)
                  </p>
                </div>
              </div>
            </div>
            {/* ////////////////////////////////////////////// */}
          </div>
          {/* avatar */}
          <div className="lg:w-[22%] xl:w-[25%] 2xl:w-[30%] relative bottom-10 lg:bottom-10">
            <Image
              src={"/assets/images/mint-ch-2.png"}
              alt=""
              width={531}
              height={805}
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <div className="absolute left-0 bottom-0 w-full h-2/5 bg-gradient-to-b from-transparent to-black z-[2]" />
      {/* border */}
      <div className="absolute top-0 left-0 z-10 w-full h-[3px]">
        <FullWidthBorder />
      </div>
    </section>
  );
}

export const avatarData = [
  {
    iconLink: "/assets/images/avatar-1.png",
  },
  {
    iconLink: "/assets/images/avatar-2.png",
  },
  {
    iconLink: "/assets/images/avatar-3.png",
  },
];

const whiteListBtn = [
  {
    textLabel: "whitelist now",
    bgColor: "#F9C306",
    textSize: "text-sm lg:text-base 2xl:text-xl ",
    innerBtnPadding: "px-10 h-8",
    bgVariantType: "#232323",
    hoverTextColor: "#ffffff",
    elementColor: "#ffffff",
    hoverElementColor: "#F9C306",
    showFullLines: true,
  },
];

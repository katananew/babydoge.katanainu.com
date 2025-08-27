"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import WhitelistButton from "../shared/WhitelistButton";

export default function Media() {
  const [currentVideo, setCurrentVideo] = useState(videoLinks[0]);
  const media = useRef(null);

  const handleMediaPlay = () => {
    if (media.current.paused) {
      media.current.play();
    } else {
      media.current.pause();
    }
  };
  const handleVideoPlay = (idx) => {
    setCurrentVideo(videoLinks[idx]);
  };

  const textVariant = {
    initial: {
      opacity: 0,
      y: 20,
      transition: { duration: 0.9 },
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9 },
    },
  };
  return (
    <section className="text-white overflow-hidden bg-[url('/assets/images/banner-bg-3.webp')] bg-cover bg-center pb-8 relative mt-8">
      <div className="main-container">
        <motion.div
          className="py-10 flex flex-col justify-center items-center"
          variants={textVariant}
          initial="initial"
          whileInView="animate"
          // viewport={{
          //   once: true,
          // }}
        >
          <Image
            src={"/assets/icons/text-top-yellow.svg"}
            alt=""
            width={310}
            height={14}
          />
          <h5 className="uppercase text-base sm:text-lg md:text-xl font-bold tracking-[5px]">
            Media
          </h5>
        </motion.div>

        <motion.div
          className="bg-[url('/assets/icons/frame.svg')] bg-contain bg-no-repeat w-full sm:min-h-[600px] sm:mt-10 md:mt-12 lg:mt-16 p-4 sm:px-8 sm:py-10 lg:px-20 pb-10 relative"
          variants={textVariant}
          initial="initial"
          whileInView="animate"
          // viewport={{
          //   once: true,
          // }}
        >
          <video
            ref={media}
            onClick={handleMediaPlay}
            src={currentVideo.videoLink}
            poster={currentVideo.poster}
            autoPlay
            loop
            width="100%"
            height="100%"
            className="cursor-pointer"
          />

          <div className="mt-5 grid grid-cols-3 items-center gap-5 w-full">
            {videoLinks.slice(1).map((video, idx) => (
              <video
                key={idx}
                onClick={() => handleVideoPlay(idx + 1)}
                src={video.videoLink}
                poster={video.poster}
                loop
                width="100%"
                height="100%"
                className="cursor-pointer"
              />
            ))}
          </div>

          {/* footer btn */}
          <div className="mt-7 flex justify-center w-[200px] sm:w-[260px] md:w-[300px] xl:w-[350px] mx-auto">
            {/* white list btn */}
            {/* <WhitelistButton isFullWidth={true} /> */}
          </div>
        </motion.div>
      </div>

      <div className="absolute top-0 left-0 flex flex-row justify-between w-full h-[3px] z-20">
        <div className="w-[10%] bg-yellow2 h-[3px]" />
        <div className="w-[60%] bg-white h-[3px]" />
      </div>
    </section>
  );
}

const whiteListBtn = [
  {
    textLabel: "whitelist now",
    bgColor: "#F9C306",
    textSize: "text-sm lg:text-base 2xl:text-xl",
    innerBtnPadding: "px-10 h-8",
    bgVariantType: "#232323",
    hoverTextColor: "#ffffff",
    elementColor: "#ffffff",
    hoverElementColor: "#F9C306",
    showFullLines: true,
  },
];

const videoLinks = [
  {
    videoLink:
      "https://res.cloudinary.com/dv9vv9ju7/video/upload/v1719251381/ccg7xab2slw1j3hctfrt.mp4",
    poster: "/assets/images/media-1.png",
  },
  {
    videoLink:
      "https://res.cloudinary.com/dv9vv9ju7/video/upload/v1719420517/jwbm5k41yshgsm69xw1y.mp4",
    poster: "/assets/images/media-4.png",
  },
  {
    videoLink:
      "https://themebeyond.com/videos/BD_Brutal.mp4",
    poster: "/assets/images/media-3.jpeg",
  },
  {
    videoLink:
      "https://res.cloudinary.com/dv9vv9ju7/video/upload/v1719421012/lrwu4yv6dcecsgxcavvb.mp4",
    poster: "/assets/images/media-5.png",
  },
  {
    //https://res.cloudinary.com/da4hvpv9t/video/upload/v1715833793/qcmfak96no938dpba2p6.mp4
    videoLink:
      "https://res.cloudinary.com/dv9vv9ju7/video/upload/v1719250551/nwmsnct6twvmow0zodb2.mp4",
    poster: "/assets/images/media-2.jpeg",
  },
  {
    videoLink:
      "https://res.cloudinary.com/dv9vv9ju7/video/upload/v1719250033/zc5iahcx2ggioxjpkcre.mp4",
    poster: "/assets/images/media-4.jpeg",
  },
];

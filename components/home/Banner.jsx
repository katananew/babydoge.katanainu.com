import { motion } from "framer-motion";
import Image from "next/image";
import BannerButton from "./BannerButton";
import CheckWhitelistButton from "../shared/checkWhitelistButton";

export default function Banner() {
  const textVariant = {
    initial: {
      opacity: 0,
      x: -30,
      transition: { duration: 0.75 },
    },
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.75 },
    },
  };

  const img1Variant = {
    initial: {
      opacity: 0,
      y: 30,
      transition: { duration: 0.85 },
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85 },
    },
  };
  return (
    <div className="text-white bg-[url('/assets/images/banner-bg-bottom.webp')] bg-cover bg-no-repeat pt-28 sm:pt-32 md:pt-0 xl:pt-10 relative sm:min-h-[600px] lg:min-h-[650px] xl:min-h-[700px] 2xl:min-h-[900px] flex items-center justify-center overflow-hidden">
      {/* top banner */}
      <div className="bg-[url('/assets/images/banner-bg.webp')] bg-right bg-no-repeat absolute top-0 right-0 w-full min-h-[900px] lg:min-h-[600px] xl:min-h-[700px] 2xl:min-h-[1000px] 2xl:pt-32 ml-44 z-[1]" />
      {/* left side lines */}
      <div className="bg-[url('/assets/icons/leftLines.svg')] bg-cover bg-no-repeat absolute top-0 left-0 min-w-[778px] min-h-[900px] lg:min-h-[600px] xl:min-h-[700px] 2xl:min-h-[1000px] z-[2] opacity-10" />
      {/* right side lines */}
      <div className="bg-[url('/assets/icons/rightLines.svg')] bg-cover bg-no-repeat absolute top-0 right-0 min-w-[778px] min-h-[900px] lg:min-h-[600px] xl:min-h-[700px] 2xl:min-h-[1000px] z-[2] opacity-10" />
      {/* left side dots */}
      <div className="absolute bottom-0 left-6 sm:left-10 md:left-12 lg:left-16 bg-[url('/assets/icons/bottomLeftDots.svg')] bg-cover bg-no-repeat z-[3] w-[130px] h-[35px] opacity-30" />
      {/* right side dots */}
      <div className="absolute top-32 right-6 sm:right-10 md:right-12 lg:right-16 bg-[url('/assets/icons/rightTopDots.svg')] bg-cover bg-no-repeat z-[3] w-[60px] h-[96px] opacity-30" />
      {/* gradient black overlay */}
      <div className="absolute z-[11] bottom-0 left-0 w-full h-1/2 lg:h-[80%] bg-gradient-to-b from-transparent to-[#000000]" />
      {/* gradient black overlay */}
      <div className="absolute z-[5] top-0 left-0 w-full h-1/3 bg-gradient-to-t from-transparent to-[#000000]" />
      {/* gradient black overlay */}
      <div className="absolute z-[5] top-0 left-0 w-1/2 h-full bg-gradient-to-l from-transparent to-[#000000]" />
      {/* main content */}
      <section className="flex flex-col-reverse lg:flex-row items-center justify-between main-container relative z-[15]">
        {/* texts and btn */}
        <motion.div
          className="flex justify-center items-center lg:justify-start lg:items-start gap-3 sm:gap-5 flex-1 sm:w-full mt-72 sm:mt-[530px] md:mt-[720px] lg:mt-7 lg:max-w-[500px] xl:max-w-[550px] 2xl:max-w-[645px] lg:my-10 xl:my-10 w-[320px] mx-auto lg:mx-0"
          variants={textVariant}
          initial="initial"
          whileInView="animate"
          viewport={{
            once: true,
          }}
        >
          <div className="flex flex-col gap-3">
            <div className="uppercase font-bold leading-[0.9] font-khand flex flex-col items-center lg:items-start gap-4 2xl:gap-6">
              <h1 className="text-[75px] md:text-[90px] lg:text-[80px] xl:text-[100px] 2xl:text-[152px] leading-[40px] xl:leading-[60px] tracking-wide">
                <span className="text-white">Baby</span>
                <span className="text-yellow2">Doge</span>
              </h1>
              <div className="flex items-center">
                <Image
                  src={"/assets/images/text-x.svg"}
                  alt=""
                  width={42}
                  height={46}
                  className="w-11 sm:w-11 md:w-12 xl:w-[60px] 2xl:w-[90px] mb-2 2xl:mb-3"
                />
                <h1 className="text-[58px] md:text-[70px] lg:text-[62px] xl:text-[78px] 2xl:text-[118px] tracking-wide">
                  <span className="text-white">Katana</span>
                  <span className="text-yellow2">Inu</span>
                </h1>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-base md:text-lg xl:text-xl 2xl:text-2xl leading-[0.9] font-medium text-center lg:text-start">
                Character in <span className="text-yellow2">Katana Inu</span>{" "}
                game on
                <span className="text-yellow2"> Baby Doge</span>
              </p>
              <p className="text-xs md:text-sm xl:text-base 2xl:text-lg text-[#DCDCDC] max-w-[450px] xl:max-w-[500px] 2xl:max-w-[645px] text-center lg:text-start">
                We have designed the special in-game character to show our
                tribute to the great Baby Doge community and now the community
                members can also claim one of their own through our NFT
                collection. These characters can be used as in-game skins and
                will have several different variations.
              </p>
              <p>
                Powered By <span className="text-yellow2"> Immutable zkEVM</span>
              </p>
            </div>
            {/* btn */}
            <div className="mt-5 md:mt-6 2xl:mt-12 flex flex-col justify-center items-center lg:justify-start lg:items-start">
              <BannerButton />

            </div>
          </div>
        </motion.div>
      </section>
      {/* right side content */}
      <motion.div
        className="flex items-center justify-center gap-10 lg:block absolute top-10 sm:top-14 right-2 xl:right-10 2xl:right-12 w-full lg:w-1/2 z-10 2xl:top-10"
        variants={img1Variant}
        initial="initial"
        whileInView="animate"
        viewport={{
          once: true,
        }}
      >
        <Image
          src={"/assets/images/banner-ch.webp"}
          alt="hero character 1"
          width={1035}
          height={1000}
          className="absolute -top-5 sm:top-0 h-[340px] object-cover sm:h-auto sm:object-contain hero-ch w-[450px] sm:min-w-[700px] lg:min-w-[500px] xl:min-w-[700px] 2xl:min-w-[850px] mx-auto banner-ch"
        />
      </motion.div>
    </div>
  );
}

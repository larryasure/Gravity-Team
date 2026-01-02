import { motion } from "framer-motion";
import React from "react";

export default function Hero2() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15, 
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <>
      <div className=" py-10 flex flex-col text-center max-w-3xl mx-auto">
        <motion.div className="flex flex-col gap-4 max-w-2xl mx-auto ">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl font-bold "
          >
            About Gravity Team
          </motion.p>
          <p className="leading-relaxed  text-[16px] text-white/80">
            At Gravity Team, we are on the mission to balance the supply and
            demand across crypto markets worldwide. We are a crypto native
            market maker founded by traders, developers, and innovators who are
            strong believers and supporters of the future of decentralization
            and digital assets.
          </p>
        </motion.div>

        <div className="relative my-10 ">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-4 grid-rows-2 gap-0 relative"
          >
            <motion.div className="flex flex-col gap-3 p-4 text-[16px]" variants={itemVariants}>
              <p className="text-2xl font-medium">~$100 billion</p>
              <p>cumulative trading volume to date</p>
            </motion.div>

            <motion.div className="flex flex-col gap-3 p-4 -bg-linear-210 from-[#6569d1] via-[#6ca5d8] to-[#aca991] text-white text-[16px] " variants={itemVariants}>
              <p className="text-2xl font-medium">0.8%</p>
              <p>Of the global crypto spottrading volume</p>
            </motion.div>

            <div className="flex flex-col gap-3 p-4 text-[16px]" variants={itemVariants}>
              <p className="text-2xl font-medium">~30</p>
              <p> Gravity Teammates (& growing)</p>
            </div>

            <motion.div className="flex flex-col gap-3 p-4 text-[16px]" variants={itemVariants}>
              <p className="text-2xl font-medium">25+</p>
              <p>leading global and local crypto exchanges</p>
            </motion.div>

            <motion.div className="flex flex-col gap-3 p-4 text-[16px]" variants={itemVariants}>
              <p className="text-2xl font-medium">2017</p>
              <p>Start, crypto-Natives</p>
            </motion.div>

            <motion.div className="flex flex-col gap-3 p-4 text-[16px]" variants={itemVariants}>
              <p className="text-2xl font-medium">1200+</p>

              <p>Crypto-assets pairs</p>
            </motion.div>

            <motion.div className="flex flex-col gap-3 p-4 text-[16px]" variants={itemVariants}>
              <p className="text-2xl font-medium">24/7</p>
              <p>Liquidity</p>
            </motion.div>

            <motion.div className="flex flex-col gap-3 p-4 text-[16px]"  variants={itemVariants}>
              <p className="text-2xl font-medium">5 Billions+</p>
              <p>Trades done up to date</p>
            </motion.div>
          </motion.div>

          <div className="absolute top-0 left-1/4 h-full border-l border-gray-400"></div>
          <div className="absolute top-0 left-2/4 h-full border-l border-gray-400"></div>
          <div className="absolute top-0 left-3/4 h-full border-l border-gray-400"></div>

          <div className="absolute top-1/2 left-0 w-full border-t border-gray-400"></div>
        </div>
      </div>
    </>
  );
}

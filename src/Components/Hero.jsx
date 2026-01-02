import { motion } from "framer-motion";
import React from "react";

export default function Hero() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="min-h-[70vh] px-9 bg-black text-white py-10"
      >
        <div className="flex flex-col text-center space-y-3.5  max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, rotate: -120}}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-6xl flex flex-col gap-3 font-medium "
          >
            Balancing <span>Crypto Markets</span>
          </motion.h1>

          <div className="max-w-2xl mx-auto text-center px-14">
            <p className="leading-relaxed text-[16px] text-white/80">
              Our fully automated proprietary quantitative trading software
              provides 24/7 liquidity to 170+ crypto assets across 25+
              centralized spot and derivative crypto exchanges.
            </p>
          </div>
          <div>
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 6px rgba(255,255,255,0.3)",
              }}
              className="bg-linear-260 px-7 hover:text-white/80 cursor-pointer py-3 rounded-md from-[#6569d1] via-[#6ca5d8] to-[#aca991] duration-500"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
}

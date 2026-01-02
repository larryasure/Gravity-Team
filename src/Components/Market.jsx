import React from "react";

export default function Market() {
  return (
    <div className="min-h-[90vh] py-5 ">
      <div className="w-full flex gap-7 items-center px-6 py-6 ">
        <div className="lola flex  flex-col space-y-3.5 w-1/2 text-left  ">
          <div className="max-w-96 space-y-5 px-3">
            <p className="text-2xl font-medium">
              Market Making for Crypto Projects
            </p>
            <p className="font-medium  text-[18px]">
              Accelerate your token’s journey by boosting its liquidity
            </p>
            <p className="text-white/80 leading-relaxed text-[16px]">
              We invest in building long-term, sustainable relationships and
              support our projects in their growth journey with our services,
              industry expertise and network.
            </p>
            <button className="flex items-center gap-3 cursor-pointer">
              <span className="relative inline-block pb-0.5">
                Learn More
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991]  "></span>
              </span>
              <span className="active:scale-125 duration-500">
                <img src="/src/assets/arrow.svg.png" alt="" />
              </span>
            </button>
          </div>
        </div>

        <div>
          <img src="/src/assets/marketicons.png" alt="" />
        </div>
      </div>
      <div className="lola  max-w-3xl mx-auto flex flex-col space-y-4.5 text-center pb-6  ">
        <h2 className="text-5xl font-medium ">Crypto Market Making</h2>

        <p className="text-white/80 leading-relaxed  ">
          We are a global crypto liquidity provider and algorithmic market
          maker. We trade digital assets listed on Centralized Exchanges in over
          15 countries worldwide.
        </p>
      </div>

      <div className="w-full flex gap-20 items-center px-6 py-6  ">
        <div className="w-1/2 lola">
          <img src="/src/assets/div third.png" alt="" />
        </div>

        <div className=" flex  flex-col space-y-5.5 w-1/2 text-left  ">
          <div className="max-w-96 space-y-5 px-3">
            <p className="text-2xl font-medium">
              Market Making for Crypto Exchanges
            </p>
            <p className="font-medium  text-[18px]">
              Attract more traders and projects with deep order books &
              liquidity
            </p>
            <p className="text-white/80 leading-relaxed text-[16px]">
              Our world-class market making services are proven to help local
              and emerging exchanges win traders and gain market-leading
              positions of up to 90% market dominance.
            </p>
            <button className="flex items-center gap-3 cursor-pointer">
              <span className="relative inline-block pb-0.5">
                Learn More
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-[#6569d1] via-[#6ca5d8] to-[#aca991]  "></span>
              </span>
              <span className="active:scale-125 duration-500">
                <img src="/src/assets/arrow.svg.png" alt="" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

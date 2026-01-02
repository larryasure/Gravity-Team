import React from "react";
import { Link } from "react-router-dom";

export default function Blog() {
  const blogs = [
    {
      id: 1,
      img: "/src/assets/blog1.jpeg",
      header: "How to Build Discipline and Confidence as a Trader",
      desc: "Practical steps to build trading discipline and confidence: create a plan, backtest, journal trades, set routines, and use mindset techniques.",
      date: "12th December, 2025",
    },

    {
      id: 2,
      img: "/src/assets/blog2.png",
      header: "How to Read Prop Firm Terms Before You Join",
      desc: "Spot hidden fees, profit splits, drawdown rules, jurisdiction issues, and banned strategies to avoid surprises before joining a prop trading firm.",
      date: "14th December, 2025",
    },

    {
      id: 3,
      img: "/src/assets/blog3.png",
      header: "How to Trade with Small Capital in 2025",
      desc: "How to grow a small trading account: strict 1–2% risk rules, low-cost markets (micro futures, ETFs, forex), simple strategies, and demo/prop practice.",
      date: "17th December, 2025",
    },

    {
      id: 4,
      img: "/src/assets/blog4.png",
      header: "How to Journal Your Trades Effectively",
      desc: "Keep a detailed trading journal logging entries, market context, emotions, execution, and metrics to spot patterns, manage risk, and boost performance.",
      date: "18th December, 2025",
    },

    {
      id: 5,
      img: "/src/assets/blog5.jpeg",
      header: "How to Build a Trading Plan That Actually Works",
      desc: "A disciplined, data-driven trading plan—clear goals, strict risk rules, backtesting, and a daily routine—for consistent trading results.",
      date: "22nd December, 2025",
    },

    {
      id: 6,
      img: "/src/assets/blog6.jpeg",
      header: "How to Pass a 2-Phase Evaluation Challenge",
      desc: "Step-by-step advice to pass two-phase prop firm evaluations: meet Phase 1 profit and drawdown rules, prove Phase 2 consistency, and prioritize strict risk control.",
      date: "23rd December, 2025",
    },

    {
      id: 7,
      img: "/src/assets/blog7.jpeg",
      header: "How to Choose the Right Trading Strategy for Your Lifestyle",
      desc: "Match your trading style to your schedule, personality, and risk tolerance—scalping, day, swing, position, or news trading—and test with demos first.",
      date: "24th December, 2025",
    },

    {
      id: 8,
      img: "/src/assets/blog9.jpeg",
      header: "How to Withdraw Profits from a Funded Account",
      desc: "Clear steps to withdraw profits from a funded trading account: meet profit-split rules, complete KYC, choose payout method, and manage drawdown risk.",
      date: "26th December, 2025",
    },

    {
      id: 9,
      img: "/src/assets/blog8.jpeg",
      header: "How to Use AI to Optimize Your Trading Strategy",
      desc: "Learn how to use AI to backtest, generate signals, and optimize trading strategies with quality data, realistic simulations, and strict risk controls.",
      date: "27th December, 2025",
    },

    {
      id: 10,
      img: "/src/assets/blog10.jpeg",
      header: "How to Combine Technical and Fundamental Analysis",
      desc: "Use fundamentals to pick quality stocks and technical tools to time entries, set stops, and manage risk—ideal for refining strategies in simulated trading.",
      date: "29th December, 2025",
    },

    {
      id: 11,
      img: "/src/assets/blog11.jpeg",
      header: "How to Trade with Small Capital in 2025",
      desc: "How to grow a small trading account: strict 1–2% risk rules, low-cost markets (micro futures, ETFs, forex), simple strategies, and demo/prop practice.",
      date: "30th December, 2025",
    },

    {
      id: 12,
      img: "/src/assets/blog12.jpeg",
      header: "How to Read Prop Firm Terms Before You Join",
      desc: "Spot hidden fees, profit splits, drawdown rules, jurisdiction issues, and banned strategies to avoid surprises before joining a prop trading firm",
      date: "31st December, 2025",
    },
  ];

  return (
    <>
      <div className="min-h-[90vh] bg-black  text-white px-9 py-20">
        <div className=" text-5xl font-medium  text-center py-7">
          Blog For Traders
        </div>

        <div className="flex flex-wrap md:flex-row flex-col gap-7 items-center py-10 ">
          {blogs.map((items) => (
            <div
              key={items.id}
              className="min-h-90 max-w-90 flex flex-col  space-y-3 "
            >
              <div className="relative overflow-hidden w-full   ">
                <img
                  className="hover:scale-110 overflow-hidden duration-500 cursor-pointer w-full h-60 rounded-lg object-cover  "
                  src={items.img}
                  alt=""
                />
                <div className="flex flex-col gap-2 px-3.5 py-4 text-[#b0ac8d] font-medium">
                  <p className="text-[22px] leading-relaxed">{items.header}</p>
                  <p className="text-white/80 text-[16px]">{items.desc}</p>
                  <button className="flex items-center justify-between text-[15px]  px-1">
                    <Link to="">
                      <span className="underline cursor-pointer">
                        Read More
                      </span>
                    </Link>
                    {items.date}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div></div>

        <div className="flex items-center justify-center">
          <Link>
            <span className="text-center text-2xl  py-2  rounded-lg hover:shadow/20 cursor-pointer border px-5">
              Latest Articles
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}

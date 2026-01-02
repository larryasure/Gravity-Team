import { Dot, Mail, Minus, Plus } from "lucide-react";
import React, { useState } from "react";

export default function ContactUs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const faqs = [
    {
      question: "What Is For Traders?",
      answer:
        " For Traders is an evaluation and education firm for traders.We give you a unique opportunity to evaluate your trading skills through our trading challenges, trade on demo accounts with virtual capital, and earn real profits as a reward for your success.Essentially, we evaluate your skill, and then you're given a pool of virtual money to trade and maximize profits.You focus on trading, while we cover the losses.",
    },

    {
      question: "What Is a Trading Challenge?",
      answer:
        " The For Traders Challenge is an evaluation program and trading course designed to help you learn trading and demonstrate your skills on demo accounts.​Our challenges are structured with specific rules, allowing us to identify the most skilled traders for our evaluation program. Participants who excel can access a For Traders demo account (funded stage) equipped with virtual funds.​​Successful traders will have the opportunity to trade on a demo account with virtual funds and earn a reward on your demo trading performance.",
    },

    {
      question: "What Are the Leverages?",
      answer: "No Leverages whatsoever,",
    },

    {
      question: "Holding Trades Over the Weekend?",
      answer: " Holding trades over the weekend is allowed at all stages.",
    },
  ];
  return (
    <div className="min-h-[90vh] bg-black text-white px-4 sm:px-6 md:px-9 py-10 sm:py-15 w-full">
      <div className="flex justify-center items-center">
        <Dot className="text-green-400 fill-green-400" size={30} />
        <span className="capitalize font-medium  text-[18px] text-green-500 ">
          online
        </span>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col py-8 sm:py-10 text-center space-y-5 ">
        <h2 className="text-2xl sm:text-3xl md:text-[35px]">Contact Our Customer Service </h2>
        <h2 className="text-2xl sm:text-3xl md:text-[35px]">
          Online 24/7, We reply to your questions in less than 3 -5 hours
        </h2>
        <p className="text-white/80 tracking-wider leading-relaxed font-medium text-sm sm:text-base md:text-[16px]">
          Our support team is here for you and responds quickly. Contact us on
          our social media or send us an email.
        </p>
      </div>

      <div className="flex flex-col space-y-5 text-white  my-10 sm:my-15 justify-center items-center">
        <Mail
          size={40}
          className="text-[#aca991]"
          style={{ boxShadow: '0 0 50px rgba(172, 169, 145, 0.8)' }}
        />
        <p className="text-sm sm:text-base md:text-[16px] font-medium ">Email</p>
        <p className="text-sm sm:text-base md:text-[16px] font-medium ">support@gravityteam.com</p>
        <button className="font-semibold px-4 cursor-pointer active:scale-110 duration-500 py-1.5 rounded-lg border-gray-500 border bg-white/15 mb-10">
          Send Email
        </button>
      </div>

      <div className="w-full justify-between items-start flex flex-col lg:flex-row gap-8 sm:gap-10 mt-10 sm:mt-15 md:mt-20">
        <div className="w-full lg:w-1/2 flex flex-col space-y-5 items-start ">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold ">
            Frequently Asked Questions
          </h1>
          <p className="text-white/80 tracking-wider leading-relaxed font-medium text-sm sm:text-base md:text-[16px]">
            Something left unanswered? Check out the full FAQs.
          </p>
          <button className="font-semibold px-4 cursor-pointer active:scale-110 duration-500 py-1.5 rounded-lg border-gray-500 border bg-white/15 mb-10">
            More FAQs
          </button>
        </div>

        <section className="space-y-4 w-full lg:w-1/2 px-2">
          {faqs.map((faq, index) => (
            <div
              onClick={() => toggleFAQ(index)}
              key={index}
              className="rounded-lg p-4 cursor-pointer transition-all duration-300"
            >
              <div className="flex justify-between items-start sm:items-center gap-3">
                <h3 className="font-medium text-sm sm:text-base">{faq.question}</h3>
                <span className="text-xl duration-500 transition-all shrink-0">
                  {activeIndex === index ? <Minus /> : <Plus />}
                </span>
              </div>
              {activeIndex === index && (
                <p className="mt-3 text-gray-300 text-xs sm:text-sm">{faq.answer}</p>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
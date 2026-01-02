import React, { useEffect, useState } from "react";

export default function Partners() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  const testimonials = [
    {
      text: "Since 2019, Gravity team has been an astounding market maker for Bitkub. They have proven themselves to be one of the most consistent, committed and driven market makers on our exchange. Gravity Team has contributed high-quality volume and has proven to be very reliable and trustworthy partner. We strongly advocate Gravity Team as they have been an indispensable part of our market-making team.",
      name: "~ Atthakrit Chimplapibul ~",
      title: "Co-founder & CEO of Bitkub",
      logo: "/src/assets/bitkub-logo-light-trimmed.png.png",
    },
    {
      text: "Working with Gravity has been a game-changer for our organization. Their expertise and dedication to excellence have significantly improved our market presence. They consistently deliver results that exceed our expectations and have become a trusted partner in our growth journey.",
      name: "~ John Smith ~",
      title: "CEO of CryptoExchange",
      logo: "/src/assets/bitkub-logo-light-trimmed.png.png",
    },
    {
      text: "Gravity Team's professionalism and commitment to quality are unmatched. They have demonstrated exceptional skill in market making and have been instrumental in maintaining liquidity across our platform. Their reliability is something we truly value.",
      name: "~ Sarah Johnson ~",
      title: "Director of Operations, TradeFX",
      logo: "/src/assets/bitkub-logo-light-trimmed.png.png",
    },
    {
      text: "The partnership with Gravity has transformed how we approach market making. Their innovative strategies and consistent performance have set new standards in our industry. We highly recommend their services to anyone looking for excellence.",
      name: "~ Michael Chen ~",
      title: "Founder of DigitalAssets Inc",
      logo: "/src/assets/bitkub-logo-light-trimmed.png.png",
    },
  ];

   const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  return (
    <>
      <div className="flex w-full gap-40 pb-10 items-center px-9">
        <div className="lola2  flex  gap-2  ">
          <div className=" flex flex-col  gap-2">
            <img src="/src/assets/solana.png.png" alt="" />
            <img src="/src/assets/near.png.png" alt="" />
          </div>
          <div>
            <img src="/src/assets/mena.png.png" alt="" />
          </div>
        </div>

        <div className="flex text-4xl flex-col">
          <p>Our Partners</p>
          <p>& Friends</p>
        </div>

        <div className="w-2/3">
          <img src="/src/assets/partners icons.png" alt="" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto max-h-56 flex flex-col space-y-3.5 text-center pb-8 ">
        <p className="font-medium text-3xl ">We are in a good company</p>
        <p className="text-white/80 leading-relaxed">
          Our partnerships have delivered great value to our projects and we’re
          happy to share some of their feedback below
        </p>
        
      </div>

      <div className="w-full py-5 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col space-y-3.5 text-center items-center">
            <p className="text-gray-300 text-lg leading-relaxed">
              {testimonials[activeSlide].text}
            </p>
            <p className="font-semibold text-white pt-2">
              {testimonials[activeSlide].name}
            </p>
            <p className="text-white/80 flex gap-3 items-center">
              {testimonials[activeSlide].title}
              <span className="border-l border-gray-500 px-3">
                <img
                  src={testimonials[activeSlide].logo}
                  alt="Company logo"
                  className="h-4 w-auto"
                />
              </span>
            </p>
          </div>

          
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-2 transition-all"
              aria-label="Previous slide"
            >
              <img
                src="/src/assets/paginationright.png"
                alt="Previous"
                className="h-8 w-auto rotate-180"
              />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 transition-all"
              aria-label="Next slide"
            >
              <img
                src="/src/assets/paginationright.png"
                alt="Next"
                className="h-8 w-auto"
              />
            </button>
          </div>

          {/* Dot Pagination */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeSlide
                    ? "bg-white w-8"
                    : "bg-gray-600 w-2.5 hover:bg-gray-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

import React from "react";
import Hero from "../Components/Hero";
import Hero2 from "../Components/Hero2";
import Market from "../Components/Market";
import Partners from "../Components/Partners";
import JoinUs from "../Components/JoinUs";
import Contact from "../Components/Contact";

export default function Home() {
  return (
    <>
      <div className="bg-black text-white  ">
        <Hero />
        <Hero2 />
        <Market />
        <Partners />
        <JoinUs />
        <Contact />
      </div>
    </>
  );
}

import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black/95 shadow-2xl text-white py-7 px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row  justify-between items-center gap-6">
        <div className="flex flex-col">
          <span className="font-bold text-lg">Gravity Team</span>
          <a href="/about" className="hover:text-blue-400 transition">
            About Us
          </a>
          <a href="/workwithus" className="hover:text-blue-400 transition">
            Work with Us
          </a>
        </div>

        <div className="flex  items-center gap-3">
         <Link to="/">
            <img src="/src/assets/logo-light.png.png" alt="" />
          </Link>
        </div>
      </div>

      <div className="pt-8 text-center flex md:flex-row flex-col justify-between items-center text-gray-400 text-sm">
        <p>Terms of Use & Privacy Policy</p>
        <p>©2022 Gravity Team. All Rights Reserved</p>
      </div>
    </footer>
  );
}

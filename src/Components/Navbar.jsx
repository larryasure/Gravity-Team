import { ChevronDown, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-black text-white h-20 px-4 sm:px-8 sticky z-50 top-0 flex items-center justify-between uppercase shadow-lg">
        {/* Logo */}
        <div>
          <Link to="/">
            <img src="/src/assets/logo-light.png.png" alt="Logo" className="h-12" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-9 items-center">
          <li>
            <Link to="about" className="hover:text-gray-300 transition">About Us</Link>
          </li>
          <li
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
            className="relative group"
          >
            <span className="cursor-pointer flex items-center gap-2 hover:text-gray-300 transition">
              Our Services
              <motion.span
                animate={{ rotate: isServicesOpen ? 180 : 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <ChevronDown size={18} />
              </motion.span>
            </span>

            <AnimatePresence>
              {isServicesOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 2 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute top-full left-0 space-y-2 pb-3 rounded-md bg-black text-white shadow-2xl min-w-40"
                >
                  <li>
                    <Link
                      to="algorithmic"
                      className="block px-4 py-2 hover:bg-gray-700 transition"
                    >
                      Algorithmic
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="liquidity"
                      className="block px-4 py-2 hover:bg-gray-700 transition"
                    >
                      Liquidity
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="projects"
                      className="block px-4 py-2 hover:bg-gray-700 transition"
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="exchanges"
                      className="block px-4 py-2 hover:bg-gray-700 transition"
                    >
                      Exchanges
                    </Link>
                  </li>
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
          <li>
            <Link to="workwithus" className="hover:text-gray-300 transition">Work with Us</Link>
          </li>
          <li>
            <Link to="blog" className="hover:text-gray-300 transition">Blog</Link>
          </li>
          <li>
            <Link to="contactus" className="hover:text-gray-300 transition">Contact</Link>
          </li>
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center gap-2.5">
          <img src="/src/assets/button_before.png" alt="" />
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 0 4px rgba(255,255,255,0.3)" }}
            className="cursor-pointer uppercase hover:text-white/70 duration-300 hover:border px-2 rounded-md py-1.5"
          >
            Get Started
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex items-center"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black text-white px-4 py-4 space-y-4 uppercase"
          >
            <Link
              to="about"
              className="block hover:text-gray-300 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>

            <div className="space-y-2">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full flex items-center justify-between hover:text-gray-300 transition"
              >
                Our Services
                <motion.span
                  animate={{ rotate: isServicesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={18} />
                </motion.span>
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 pl-4"
                  >
                    <Link
                      to="algorithmic"
                      className="block hover:text-gray-300 transition"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Algorithmic
                    </Link>
                    <Link
                      to="liquidity"
                      className="block hover:text-gray-300 transition"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Liquidity
                    </Link>
                    <Link
                      to="projects"
                      className="block hover:text-gray-300 transition"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Projects
                    </Link>
                    <Link
                      to="exchanges"
                      className="block hover:text-gray-300 transition"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Exchanges
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="workwithus"
              className="block hover:text-gray-300 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Work with Us
            </Link>
            <Link
              to="blog"
              className="block hover:text-gray-300 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link
              to="contactus"
              className="block hover:text-gray-300 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-4 border-t border-gray-700">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="w-full cursor-pointer uppercase hover:text-white/70 duration-300 hover:border px-2 rounded-md py-1.5"
              >
                Get Started
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
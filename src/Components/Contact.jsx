import { motion } from 'framer-motion'
import React from 'react'

export default function Contact() {
  return (
    <>
      <div  className='lola py-8 flex flex-col space-y-3.5 max-w-2xl mx-auto text-center '>
        <h1 className='text-2xl font-medium'>Contact Us</h1>
        <p className='leading-relaxed text-white/85 text-[16px]'>We are always open to discuss new value-adding partnerships. Do reach out if you are an exchange or a project looking for liquidity; an algorithmic trader or a software developer looking to improve the markets with us or just have a great idea you can’t wait to share with us!</p>
          <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 6px rgba(255,255,255,0.3)",
              }}
              className="bg-linear-260 px-7 hover:text-white/80 cursor-pointer py-3 rounded-md from-[#6569d1] via-[#6ca5d8] to-[#aca991] duration-500 self-center"
            >
              Get Started
            </motion.button>


      </div>
    
    </>
  )
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  "/image/godrej.png",
  "/image/infosys.jpg",
  "/image/nipro.png",
  "/image/parle.jpg",
  "/image/reliance.jpg",
  "/image/mankind.png"
 
];

export default function TopRecruiters() {
  return (
    <section className="w-full bg-white py-20 px-6 overflow-hidden font-['Poppins']">
      <div className="max-w-9xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">

        {/* LEFT IMAGE – SLIDE FROM LEFT */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative h-[500px] rounded-2xl overflow-hidden group"
        >
          <Image
            src="/image/458454.jpeg"
            alt="Students"
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
        </motion.div>

        {/* RIGHT CONTENT – SLIDE FROM RIGHT */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="font-['Poppins'] hover:-translate-y-1 transition-transform duration-300"
        >
          <span className="text-[#ff6900] text-4xl font-semibold">
            Our Hiring Partners
          </span>

          <h2 className="mt-3 text-8xl font-bold text-gray-900 leading-tight">
            Trusted By <br /> Top Companies
          </h2>

          {/* ===== LOGO SCROLL ===== */}
          <div className="mt-10 overflow-hidden relative">
            <motion.div
              className="flex gap-14 items-center"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                duration: 18,
                ease: "linear",
              }}
            >
              {[...logos, ...logos].map((logo, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  className="relative w-36 h-16 flex-shrink-0 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <Image
                    src={logo}
                    alt="Company Logo"
                    fill
                    className="object-contain p-2"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
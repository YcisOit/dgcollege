"use client";
import { motion } from "framer-motion";

export default function RecruitmentSlider() {
  const companies = [
    "/image/tcs.png",
    "/image/accenture.png",
    "/image/infosys.jpg",
    "/image/wipro.jpg",
    "/image/techm.png",
    "/image/parle.jpg",
    "/image/mankind.png",
    "/image/cipla.png",
    "/image/godrej.png",
    "/image/nipro.png",
    "/image/reliance.jpg",
  ];

  return (
    <div className="w-full py-14 bg-white font-['Poppins']">
      <h2 className="text-center text-4xl font-bold mb-14 text-[#024357] tracking-wide">
        Our Recruitment
      </h2>


      <div className="overflow-hidden w-full">
        <motion.div
          className="flex gap-20 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
        >
          {/* ORIGINAL SET */}
          {companies.map((logo, idx) => (
            <img
              key={idx}
              src={logo}
              className="h-20 w-auto object-contain opacity-90 hover:opacity-100 transition-all"
            />
          ))}

          {/* DUPLICATE SET */}
          {companies.map((logo, idx) => (
            <img
              key={`dup-${idx}`}
              src={logo}
              className="h-20 w-auto object-contain opacity-90 hover:opacity-100 transition-all"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

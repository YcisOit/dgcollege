"use client";
import { motion } from "framer-motion";

const containerVariant = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function VCsDesk() {
  return (
    <section className="w-full bg-[#F2FAFB] py-12 relative overflow-hidden font-['Poppins'] text-[22px]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
        >
          {/* IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center items-start"
          >
            {/* GOLD BACKGROUND */}
            <div
              className="absolute -bottom-8 left-10 w-[55%] h-[85%] rounded-[40px] z-0
              bg-gradient-to-r from-[#d3632d] via-[#e28b57] to-[#fdd1a0]"
            />

            {/* DOT PATTERN */}
            <div className="absolute top-4 right-4 grid grid-cols-8 gap-3 opacity-70 z-0">
              {Array.from({ length: 64 }).map((_, i) => (
                <span key={i} className="w-2 h-2 bg-[#f54900] rounded-full" />
              ))}
            </div>

            {/* IMAGE */}
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-xl">
              <img
                src="/image/04.jpg"
                alt="Vice Chancellor"
                className="w-[360px] h-auto object-cover"
              />
            </div>

            {/* LOGO */}
            <div className="absolute bottom-0 left-6 bg-white p-3 rounded-full shadow-xl z-20">
              <img
                src="/image/rayat.webp"
                alt="University Logo"
                className="w-24 h-24 object-contain rounded-full"
              />
            </div>
          </motion.div>

          {/* CONTENT SECTION */}
          <motion.div variants={containerVariant}>
            <motion.h2
              variants={itemVariant}
              className="text-[30px] font-bold mb-6 text-black"
            >
              🎓 Hon&apos;ble{" "}
              <span className="text-[#f54900]">Vice Chancellor</span>
            </motion.h2>

            <motion.p
              variants={itemVariant}
              className="text-[22px] text-black leading-relaxed mb-5"
            >
              As the Vice Chancellor of this esteemed university, my commitment
              lies in achieving excellence across all facets of our operations.
                 We aim to develop a robust research environment through innovation,
              partnerships, and global collaborations.
            </motion.p>

            <motion.p
              variants={itemVariant}
              className="text-[22px] text-black leading-relaxed mb-6"
            >
           
            </motion.p>

            <motion.h4
              variants={itemVariant}
              className="text-[24px] font-semibold text-black"
            >
              Dr. Rakesh Singhai
            </motion.h4>

            <motion.p
              variants={itemVariant}
              className="text-[22px] text-black mb-8"
            >
              Vice-Chancellor <br />
              Email: vc.davv@dauniv.ac.in
            </motion.p>

           {/* BUTTONS SECTION */}
<motion.div variants={itemVariant} className="flex flex-col gap-6">
  {/* TOP ROW — OUTLINE BUTTONS */}
  <div className="flex gap-6 flex-wrap">
    <button
      className="text-[18px] border border-[#d3632d]/30 px-3 py-3 rounded-xl hover:bg-[#ffffff]/5 transition flex-1 max-w-[320px]"
    >
      🎯 University Mission Statement
    </button>

    <button
      className="text-[18px] border border-[#d3632d]/30 px-3 py-3 rounded-xl hover:bg-[#ffffff]/5 transition flex-1 max-w-[320px]"
    >
      🏛️ University Vision Statement
    </button>
  </div>

  {/* BOTTOM ROW — FILLED BUTTONS */}
  <div className="flex gap-6 flex-wrap">
    <button
      className="relative overflow-hidden bg-[#ff6900] text-white text-[18px] px-3 py-3 rounded-xl border-2 border-transparent hover:border-[#d3632d] transition-all duration-300 group flex-1 max-w-[320px]"
    >
      <span className="relative z-10 group-hover:text-[#ff6900] transition-colors duration-300">
        Discover More →
      </span>
      <span className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
    </button>

    <button
      className="relative overflow-hidden bg-[#ff6900] text-white text-[18px] px-3 py-3 rounded-xl border-2 border-transparent hover:border-[#d3632d] transition-all duration-300 group flex-1 max-w-[320px]"
    >
      <span className="relative z-10 group-hover:text-[#ff6900] transition-colors duration-300">
        Grievance Redressal System →
      </span>
      <span className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
    </button>
  </div>
</motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

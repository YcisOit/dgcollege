"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryItems = [
  {
    column: [
      { id: 1, src: "/rayat/r1.jpeg", label: "Automotive Engineering and Assembly Lab", height: 600 },
    ],
  },
  {
    column: [
      { id: 2, src: "/rayat/r2.jpeg", label: "Precision CNC Machining Unit", height: 290 },
      { id: 3, src: "/rayat/r3.jpeg", label: "Modern Startup Incubation Cell and Lounge", height: 290 },
    ],
  },
  {
    column: [
      { id: 4, src: "/rayat/r4.jpeg", label: "CIII Innovation Facility Corridor", height: 600 },
    ],
  },
  {
    column: [
      { id: 5, src: "/rayat/r5.jpeg", label: "Collaborative Entrepreneurship Hub and Brainstorming Area", height: 290 },
      { id: 6, src: "/rayat/r6.jpeg", label: "Advanced Industrial Workshop and Welding Station", height: 290 },
    ],
  },
  {
    column: [
      { id: 7, src: "/rayat/r8.jpeg", label: "Professional Co-working Space for Innovators", height: 600 },
    ],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Reactciii() {
  return (
    <section className="max-w-7xl mx-auto p-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
      {/* Gallery */}
      <motion.div
        className="flex gap-6 min-w-max"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
      >
        {galleryItems.map((col, colIndex) => (
          <div
            key={colIndex}
            className="flex flex-col gap-6 snap-start flex-shrink-0"
            style={{ width: 220 }}
          >
            {col.column.map((item) => (
              <motion.div
                key={item.id}
                className={`relative rounded-3xl overflow-hidden shadow-lg group`}
                style={{ height: item.height }}
                variants={cardVariants}
              >
                <motion.div
                  className="relative w-full h-full overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    className="object-cover rounded-3xl"
                    sizes="(max-width: 768px) 100vw, 220px"
                  />

                  {/* Black blur overlay swipe from center */}
                  <div className="absolute inset-0 flex flex-col">
                    <motion.div
                      className="bg-black/50 backdrop-blur-sm h-1/2 w-full origin-bottom"
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                    />
                    <motion.div
                      className="bg-black/50 backdrop-blur-sm h-1/2 w-full origin-top"
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                    />
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-4 left-0 right-0 text-center text-white font-semibold text-lg drop-shadow-lg pointer-events-none">
                    {item.label}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Info Button Below Gallery */}
      <div className="mt-6 text-center">
        <a
          href="/rayat/Rayat CIII.pdf"
          target="_blank"
          className="bg-yellow-500 text-black font-semibold text-sm px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-400 transition-all"
        >
          Information
        </a>
      </div>
    </section>
  );
}

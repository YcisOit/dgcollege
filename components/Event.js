"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const events = [
  { title: "Trade Fair Day", img: "/image/e2.webp" },
  { title: "Youth Festival", img: "/image/e3.jpg" },
  { title: "Innovation Workshop", img: "/image/e4.jpg" },
  { title: "Sport Festival", img: "/image/e5.avif" },
  { title: "Gadget Expo Day", img: "/image/e6.jpg" },
  { title: "Cyber Security Bootcamp", img: "/image/e7.jpg" },
  { title: "Drone Technology", img: "/image/e8.webp" },
  { title: "Kala Avishkar", img: "/image/e10.jpg" }
];

export default function UpcomingEventsAutoScroll() {
  const [page, setPage] = useState(0);

  // ---- GROUP 4 CARDS PER SLIDE ----
  const chunkSize = 4;
  const groups = [];
  for (let i = 0; i < events.length; i += chunkSize) {
    groups.push(events.slice(i, i + chunkSize));
  }

  // ---- AUTO SLIDE ----
  useEffect(() => {
    const timer = setInterval(() => {
      setPage((prev) => (prev + 1) % groups.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [groups.length]);

  return (
    <div className="w-full bg-[#f2fafb] py-20 overflow-hidden font-['Poppins']">

      <h2 className="text-center text-4xl font-bold mb-16 text-[#f54900] tracking-wide">
        Upcoming Events
      </h2>

      <div className="relative w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 150 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -150 }}
            transition={{
              duration: 0.8,
              ease: "easeInOut"
            }}
            className="flex justify-center gap-10 px-6 flex-wrap"
          >
            {groups[page].map((event, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
                className="backdrop-blur-xl bg-white/80 
                           border border-white/40 
                           shadow-xl rounded-2xl 
                           p-5 w-[300px] h-[400px]
                           hover:shadow-2xl"
              >
                <motion.img
                  src={event.img}
                  alt={event.title}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-xl h-[260px] w-full object-cover"
                />

                <h3 className="text-[20px] font-semibold text-center mt-5 text-[#f54900]">
                  {event.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Aboutnews() {
  const scrollRef = useRef(null);

  // ✅ CONTINUOUS AUTO SCROLL (BOTTOM → TOP)
  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;

    let isPaused = false;
    let scrollTop = 0;
    const speed = 0.6;

    const animate = () => {
      if (!isPaused) {
        scrollTop += speed;
        if (scrollTop >= box.scrollHeight / 2) {
          scrollTop = 0;
        }
        box.scrollTop = scrollTop;
      }
      requestAnimationFrame(animate);
    };

    animate();

    box.addEventListener("mouseenter", () => (isPaused = true));
    box.addEventListener("mouseleave", () => (isPaused = false));

    return () => {
      box.removeEventListener("mouseenter", () => {});
      box.removeEventListener("mouseleave", () => {});
    };
  }, []);

  const newsItems = [
    "Commerce Week Celebration",
    "Bizfest Dept of Commerce",
    "Week Celebration Department of Computer & Management",
    "शिष्यवृत्ती फॉर्म भरणे बाबत निवेदन",
    "Annual Cultural Event Announcement",
  ];

  const loopNews = [...newsItems, ...newsItems];

  return (
    <section className="w-full bg-[#F2FAFB] py-16 px-6 font-['Poppins'] text-[22px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">

        {/* LEFT — ABOUT COLLEGE */}
        <motion.div
          whileHover={{ y: -6, boxShadow: "0px 12px 30px rgba(0,0,0,0.15)" }}
          transition={{ duration: 0.3 }}
          className="md:col-span-7 bg-white p-8 rounded-2xl shadow-lg border-l-4 border-[#d3632d]"
        >
          <h2 className="text-[30px] font-bold text-[#d3632d] mb-4 font-['Poppins']">
            About College
          </h2>

          <p className="text-[#0a0503] mb-4 leading-relaxed font-['Poppins']">
            <strong>Dhanajayrao Gadgil College of Commerce, Satara</strong> is a
            reputed institution established in 1957. It is a 65 years old
            co-educational grant-in-aid college. The institution caters to the
            need of around 4000 agrarian-based rural students, especially girls,
            who constitute 64% of the total strength.
          </p>

          <p className="leading-relaxed">
            The college offers UG and PG programs including B.Sc., B.A., B.Com.,
            B.C.S., B.C.A., B.B.A., and M.A., M.Com., M.Sc. It is affiliated to
            Shivaji University and YCMOU.
          </p>

          <a
            href="#"
            className="inline-block mt-3 text-[#024357] font-semibold underline hover:text-[#03627A]"
          >
            Read More
          </a>
        </motion.div>

        {/* RIGHT — NEWS */}
        <div className="md:col-span-5">
          <motion.div
            whileHover={{ scale: 1.02, boxShadow: "0px 10px 25px rgba(0,0,0,0.12)" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg border flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#d3632d] rounded-2xl text-white px-6 py-4 text-[24px] font-semibold">
              News & Circulars
            </div>

            {/* SCROLL AREA */}
            <div
              ref={scrollRef}
              className="h-[320px] overflow-hidden px-6 py-4 space-y-4"
            >
              {loopNews.map((item, i) => (
                <div
                  key={i}
                  className="border-b pb-3 text-[20px] text-gray-800
                             hover:text-[#03627A] hover:pl-2
                             transition-all duration-300 cursor-pointer"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* ALL NEWS */}
            <div className="px-6 py-4 border-t bg-[#F9FBFC] rounded-2xl">
              <a
                href="#"
                className="text-[#024357] font-semibold underline hover:text-[#03627A]"
              >
                View All News →
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
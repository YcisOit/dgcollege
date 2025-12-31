"use client";

import React, { useEffect, useState } from "react";
import { FaUserGraduate, FaChalkboardTeacher, FaBookOpen, FaUniversity } from "react-icons/fa";
import Image from "next/image";

const images = ["/slider/01.jpg", "/slider/02.jpg", "/slider/03.jpg", "/slider/04.jpg"];

const items = [
  {
    id: 1,
    title: "Admission",
    link: "#",
    icon: <FaUserGraduate className="text-7xl transition-transform duration-300 group-hover:scale-110" />,
    overlayColor: "bg-gradient-to-b from-[#D3632D] via-white to-[#8F3A1B]",
    start: 1,
    end: 500,
    taller: true,
  },
  {
    id: 2,
    title: "Faculty",
    link: "#",
    icon: <FaChalkboardTeacher className="text-7xl transition-transform duration-300 group-hover:scale-110" />,
    overlayColor: "bg-gradient-to-b from-[#D3632D] via-white to-[#8F3A1B]",
    start: 50,
    end: 250,
  },
  {
    id: 3,
    title: "Students",
    link: "#",
    icon: <FaBookOpen className="text-7xl transition-transform duration-300 group-hover:scale-110" />,
    overlayColor: "bg-gradient-to-b from-[#D3632D] via-white to-[#8F3A1B]",
    start: 200,
    end: 1000,
  },
  {
    id: 4,
    title: "Campus",
    link: "#",
    icon: <FaUniversity className="text-7xl transition-transform duration-300 group-hover:scale-110" />,
    overlayColor: "bg-gradient-to-b from-[#D3632D] via-white to-[#8F3A1B]",
    start: 5,
    end: 50,
    taller: true,
  },
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [counters, setCounters] = useState(items.map((item) => item.start));

  // Slide auto change
  useEffect(() => {
    const sliderInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(sliderInterval);
  }, []);

  // Smooth counters
  useEffect(() => {
    const intervals = items.map((item, index) => {
      const duration = 3000; // total duration for count animation
      const steps = item.end - item.start;
      const incrementTime = steps > 0 ? Math.floor(duration / steps) : duration;
      let current = item.start;

      return setInterval(() => {
        if (current < item.end) {
          current++;
          setCounters((prev) => {
            const newCounters = [...prev];
            newCounters[index] = current;
            return newCounters;
          });
        }
      }, incrementTime);
    });

    return () => intervals.forEach((id) => clearInterval(id));
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden z-0 font-['Poppins']">

      {/* Slider Images */}
      <div className="relative w-full h-full">
        {images.map((src, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentIndex ? "opacity-100 scale-105 z-0" : "opacity-0 scale-100 z-0"
            }`}
          >
            <Image
              src={src}
              alt={`Slide ${index}`}
              fill
              className="object-cover w-full h-full"
              priority
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to bottom, rgba(53, 40, 40, 0.12) 0%, rgba(53, 40, 40, 0.5) 100%)" }}
            ></div>
          </div>
        ))}
      </div>

      {/* Count Cards */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 z-10 items-end">
        {items.map(({ id, title, icon, overlayColor, taller, link }, index) => (
          <a
            key={id}
            href={link}
            className="group relative flex flex-col justify-end items-center text-center transition-all duration-300 bg-white shadow-xl p-6 hover:-translate-y-2 hover:shadow-2xl rounded-[50px_50px_80px_50px]"
            style={{ height: taller ? "250px" : "220px" }}
          >
            {/* Overlay on hover */}
            <div
              className={`absolute inset-0 rounded-[50px_50px_80px_50px] ${overlayColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            ></div>

            {/* Icon */}
            <div className="mt-1 z-20 text-black group-hover:text-black transition-colors">{icon}</div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-black z-20 group-hover:text-black transition-colors mt-2">
              {title}
            </h2>

            {/* Counter */}
            <div className="text-3xl font-bold z-20 text-black group-hover:text-black transition-colors mt-1">
              +{counters[index]}
            </div>

            {/* Read More */}
            <div className="flex items-center gap-2 font-semibold text-black transition-all duration-300 group-hover:underline z-20 group-hover:text-black mt-2 text-lg">
              Read More
              <svg
                width="12"
                height="8"
                viewBox="0 0 12 10"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M11 5L7 9M11 5L7 1M11 5H1.7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </a>
        ))}
      </div>

      {/* Slider Arrows */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white text-4xl font-bold hover:text-gray-300 transition-colors"
      >
        &#10094;
      </button>
      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white text-4xl font-bold hover:text-gray-300 transition-colors"
      >
        &#10095;
      </button>
    </div>
  );
};

export default ImageSlider;

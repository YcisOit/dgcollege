'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";

export default function Header() {
  const [showSearch, setShowSearch] = useState(false);
  const [showSlider, setShowSlider] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showSlider ? "hidden" : "";
  }, [showSlider]);

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 w-full h-[110px] z-50
          backdrop-blur-md transition-all duration-300
          ${scrolled ? "bg-white" : "bg-transparent"}
        `}
      >
        <div className="max-w-[1400px] mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
           <div className="w-[110px] h-[110px] relative rounded-full overflow-hidden
              border border-white/60 shadow-lg bg-white">
              <Image
                src="/image/dg.jpg"
                alt="Logo"
                fill
                className="object-cover rounded-full"
              />
            </div>

            <div className="leading-tight">
              <p className="text-sm font-['Poppins'] text-green-700 ">
                Rayat Shikshan Sansthas
              </p>

              <h1 className="text-4xl font-['Poppins'] text-gray-900">
                Dhananjayrao Gadgil College of Commerce, Satara
              </h1>

              <h2 className="text-xl font-['Poppins'] text-yellow-600 ">
                A Constituent College of Karmaveer Bhaurao Patil University Autonomous | NAAC “A++”
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="w-11 h-11 border rounded-lg flex items-center justify-center"
            >
              <Search size={20} />
            </button>

            <button
              onClick={() => setShowSlider(true)}
              className="w-11 h-11 flex flex-col justify-center items-center gap-1.5"
            >
              <span className="w-7 h-[3px] bg-black"></span>
              <span className="w-7 h-[3px] bg-black"></span>
              <span className="w-7 h-[3px] bg-black"></span>
            </button>
          </div>
        </div>
      </header>

      {showSearch && (
        <div className="fixed top-[110px] right-6 z-50 bg-white/90 backdrop-blur-md rounded-lg px-4 py-2">
          <input autoFocus placeholder="Search..." className="outline-none w-full" />
        </div>
      )}

      {showSlider && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setShowSlider(false)}
          />
          <aside className="fixed top-0 right-0 w-[360px] h-full bg-white/90 backdrop-blur-md z-50 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">All Menus</h2>
              <button onClick={() => setShowSlider(false)}><X /></button>
            </div>
            <ul className="space-y-4  font-['Poppins']">
              <li><Link href="/">Home</Link></li>
              <li><Link href="#">About</Link></li>
              <li><Link href="#">Academics</Link></li>
              <li><Link href="#">Admissions</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </aside>
        </>
      )}
    </>
  );
}

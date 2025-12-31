"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaFacebook,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[#670D22] text-white py-8 overflow-hidden font-[Poppins]">
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-xl pointer-events-none" />

      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-400/80 to-transparent" />

      {/* MAIN GRID – 80% WIDTH */}
      <div className="w-[90%] mx-auto relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6 items-start">

        {/* 1️⃣ LOGO */}
        <div className="flex flex-col gap-3 text-base sm:text-lg">
          <Image
            src="/images/rayatlogo1.png"
            alt="Rayat Shikshan Sanstha Logo"
            width={105}
            height={70}
            priority
          />

          <div className="flex gap-2">
            {[FaFacebook, FaInstagram, FaYoutube, FaLinkedin, FaWhatsapp].map(
              (Icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  className="p-1 rounded-full bg-white text-[#8A0B36] cursor-pointer"
                >
                  <Icon size={16} />
                </motion.div>
              )
            )}
          </div>
        </div>

        {/* 2️⃣ DESCRIPTION */}
        <div className="text-base sm:text-lg leading-relaxed text-white/80">
          <p>
            <span className="text-yellow-300 font-semibold">
              Rayat Shikshan Sanstha
            </span>{" "}
            is one of India’s most respected educational institutions, providing
            value-based quality education since 1919.
          </p>

          <p className="text-white/70 mt-2">Satara, Maharashtra – 415001</p>
        </div>

        {/* 3️⃣ USEFUL LINKS */}
        <div className="text-base sm:text-lg">
          <h4 className="text-yellow-300 font-semibold mb-2">Useful Links</h4>
          <ul className="space-y-2">
            <li>
              <Link href="https://gr.maharashtra.gov.in/" target="_blank">
                Government Resolutions
              </Link>
            </li>
            <li>
              <Link href="/scholarships">Scholarships</Link>
            </li>
            <li>
              <Link href="/achievements">Achievements</Link>
            </li>
          </ul>
        </div>

        {/* 4️⃣ IMPORTANT LINKS */}
        <div className="text-base sm:text-lg">
          <h4 className="text-yellow-300 font-semibold mb-2">Important Links</h4>
          <ul className="space-y-2">
            <li>
              <Link href="https://mahateacherrecruitment.org.in/" target="_blank">
                Pavitra Portal
              </Link>
            </li>
            <li>
              <Link href="https://www.maharashtra.gov.in/" target="_blank">
                MahaGov
              </Link>
            </li>
            <li>
              <Link href="https://mahadbt.maharashtra.gov.in/" target="_blank">
                MahaDBT
              </Link>
            </li>
          </ul>
        </div>

        {/* 5️⃣ CONTACT US */}
        <div className="text-base sm:text-lg">
          <h4 className="text-yellow-300 font-semibold mb-2">Contact Us</h4>
          <p>📞 02162 233 857</p>
          <p>🌐 www.rayatshikshan.edu</p>
          <p>✉ secretary@rayatshikshan.edu</p>
        </div>
{/* 6️⃣ MAP */}
{/* 6️⃣ MAP */}
<div className="overflow-hidden rounded-md border border-yellow-400/30 h-[160px] w-full">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3789.769290379455!2d73.99856761520646!3d17.68576550423209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc239ef6aaaaaab%3A0xb8359627af43a6b2!2sRayat%20Shikshan%20Sanstha%2C%20Satara!5e0!3m2!1sen!2sin!4v1700000000000"
    className="w-full h-full border-0"
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>


      </div>

      {/* COPYRIGHT */}
      <div className="mt-5 text-center text-sm sm:text-base text-white/80">
        © {new Date().getFullYear()} Rayat Shikshan Sanstha, Satara |
        <span className="text-yellow-300"> Powered by YCIS OIT</span>
      </div>
    </footer>
  );
}

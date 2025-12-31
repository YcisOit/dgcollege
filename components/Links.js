"use client";

import React from "react";
import { FaSchool, FaUniversity } from "react-icons/fa";
import { PiChalkboardTeacherFill } from "react-icons/pi";
import { PiStudentFill } from "react-icons/pi";
import { GiBed } from "react-icons/gi";
import { MdBusinessCenter } from "react-icons/md";
import { GiVillage } from "react-icons/gi";
import { MdAccountTree } from "react-icons/md";
import { MdScience } from "react-icons/md";
import { FaListOl } from "react-icons/fa";
import { FaCertificate, FaBook, FaChalkboardTeacher } from "react-icons/fa";
import { GiSoccerField, GiGears, GiIndianPalace } from "react-icons/gi";

// 12 ITEMS (You can replace titles/icons anytime)
const features = [
  { icon: <PiStudentFill size={40} className="text-orange-500" />, title: "ACCOUNTANCY" },
  { icon: <FaUniversity size={40} className="text-orange-500" />, title: "BUSINESS ECONOMICS" },
  { icon: <FaChalkboardTeacher size={40} className="text-orange-500" />, title: "Teacher Training Colleges(07)" },
  { icon: <PiChalkboardTeacherFill size={40} className="text-orange-500" />, title: "INFORMATION TECHNOLOGY" },
  { icon: <FaSchool  size={40} className="text-orange-500" />, title: "BANK MANAGEMENT" },
  { icon: <MdBusinessCenter size={40} className="text-orange-500" />, title: "BUSINESS STATISTICS" },
  { icon: <GiVillage size={40} className="text-orange-500" />, title: "GYMKHANA" },
  { icon: <GiGears size={40} className="text-orange-500" />, title: "NSS" },
  { icon: <MdAccountTree size={40} className="text-orange-500" />, title: "NCC" },
];

export default function Links() {
  return (
    <div className="w-full py-12 px-6 lg:px-20 bg-gray-50 font-['Poppins']">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE TEXT */}
        <div>
          <h3 className="text-orange-500 text-xl font-semibold"></h3>

          <h1 className="text-4xl font-extrabold leading-tight mt-3">
           Rayat Shikshan Sanstha
          </h1>

          <p className="text-gray-700 mt-4 leading-relaxed text-lg">
           Rayat Shikshan Sanstha is a premier educational institution, renowned nationally and globally. Founded by Karmaveer Bhaurao Patil and supported by his wife, Sou. Laxmibai Patil, the institution has been dedicated to the noble mission of education and social upliftment.<br /> <br />
           Over the years, Rayat Shikshan Sanstha has expanded its reach, providing quality education to students from diverse backgrounds. With numerous schools, colleges, and professional institutes under its umbrella, it continues to empower the youth through knowledge and skill development.
           </p>

          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-md font-semibold flex items-center gap-2 transition-all">
            Explore more →
          </button>
        </div>

        {/* RIGHT SIDE – 12 SMALL SQUARE CARDS (3 COLUMNS) */}
        <div className="grid grid-cols-3 gap-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="
                bg-white rounded-xl shadow 
                p-4 flex flex-col items-center text-center
                hover:shadow-lg transition-all
                border border-orange-100
                h-[130px] w-full
              "
            >
              {item.icon}
              <p className="mt-2 text-sm font-medium text-gray-800">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
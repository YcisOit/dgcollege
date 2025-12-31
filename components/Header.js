'use client';
import React from "react";


const Header = () => {
  return (
    <header className="w-full flex flex-col items-center bg-white shadow-lg font-['Poppins']">

      {/* 🔹 TOP BAR  */}
      <div className="w-full bg-[#024357] text-white py-2 px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between text-sm font-medium">
          
          {/* Left Links */}
          <ul className="flex gap-6">
            <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              📌 Admission
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              📃 Prospectus
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              🎯 Vision & Mission
            </li>
          </ul>

          {/* Right Links */}
          <ul className="flex gap-6">
            <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              🧾 IQAC
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              🏛️ NIRF
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              📰 Libarary
            </li>
             <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              📃 आपले सरकार
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-all duration-300 hover:scale-105">
              🎯 विद्यापीठ लॉगीन
            </li>
          </ul>

        </div>
      </div>

      {/* 🔹 MAIN HEADER SECTION (Height reduced) */}
      <div className="w-full flex justify-center items-center py-6 px-6">
        <div className="flex justify-between items-center w-full max-w-7xl gap-4">

          <img 
  src="/image/dg.jpg" 
  alt="Ghanajayrao Gadgil" 
  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-white shadow-lg transition hover:scale-110 duration-300"
/> 

          <div className="flex flex-col items-center text-center px-4">
            <p className="text-md md:text-lg font-semibold text-black">
              Rayat Shikshan Sansthas
            </p>
            <h1 className="text-xl md:text-3xl font-extrabold text-[#024357] leading-tight tracking-wide">
              Dhananjayrao Gadgil College of Commerce, Satara
            </h1>
            <p className="text-sm md:text-base font-medium text-black ">
              A Constituent College of Karmaveer Bhaurao Patil University
            </p>
            <p className="text-sm font-semibold text-black">
              Autonomous | NAAC “A++”
            </p>
          </div>

          <img 
  src="/image/founder.png" 
  alt="Karmaveer Bhaurao Patil"
  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-white shadow-lg transition hover:scale-110 duration-300"
/>

        </div>
      </div>

      

    </header>
  );
};

export default Header;

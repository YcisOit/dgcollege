'use client';
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  FileText,
  GraduationCap,
  FileCheck,
  CalendarDays,
} from "lucide-react";

const HEADER_COLOR = "#ff6900"; // Main color

const tabs = [
  { id: "notices", label: "All Notices", icon: <AlertCircle size={18} /> },
  { id: "circulars", label: "Notice and Circulars", icon: <FileText size={18} /> },
  { id: "exams", label: "Exams and Results", icon: <GraduationCap size={18} /> },
  { id: "tenders", label: "Tenders", icon: <FileCheck size={18} /> },
  { id: "events", label: "Upcoming Events", icon: <CalendarDays size={18} /> },
];

const contentData = {
  notices: [
    "Notice Regarding Exam Postponement and Reschedule for ME 1st Semester. 10-12-2025",
    "Revised Notice Regarding Exam Postponement for ME 3rd Semester. 26-11-2025",
    "Theory Time Table for B.Tech & B.Tech - PTDC (AICTE). 20-11-2025",
  ],
  circulars: [
    "Circular – Academic Calendar Update 2025-26",
    "Circular – Library Offline Access Notice",
  ],
  exams: [
    "Exam Form Forwarding Notice for B.Tech AICTE. 24-11-2025",
    "M.Sc / MCA Exam Time Table Released. 20-11-2025",
  ],
  tenders: [
    "Tender: House-Keeper & Cleaners Contract. 27-11-2025",
    "Tender: Printing & Stationery Supply. 15-11-2025",
  ],
  events: [
    "Commerce Week Celebration – Jan 2026",
    "BizFest Department Event – Feb 2026",
    "Convocation Ceremony – March 2026",
  ],
};

export default function NoticesTabs() {
  const [active, setActive] = useState("notices");
  const [direction, setDirection] = useState("right");

  const handleTabClick = (id) => {
    setDirection(
      tabs.findIndex((t) => t.id === id) >
        tabs.findIndex((t) => t.id === active)
        ? "right"
        : "left"
    );
    setActive(id);
  };

  return (
    <section className="w-full py-16 px-6 bg-[#F2FAFB] font-['Poppins']">
      <div className="max-w-7xl mx-auto">

        {/* ---------- TABS ---------- */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
                ${active === tab.id ? "text-white shadow-lg scale-105" : "bg-white border hover:scale-105"}`}
              style={{
                backgroundColor: active === tab.id ? HEADER_COLOR : "#ffffff",
                color: active === tab.id ? "#ffffff" : HEADER_COLOR,
                borderColor: HEADER_COLOR,
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* ---------- CONTENT ---------- */}
        <div className="bg-white rounded-3xl shadow-xl p-10 border border-gray-200 overflow-hidden">
          <motion.div
            key={active}
            initial={{ x: direction === "right" ? 80 : -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {contentData[active].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-start border-b border-gray-200 pb-4 hover:shadow-lg rounded-xl transition-all duration-300 p-4"
                >
                  <div
                    className="w-8 h-8 text-white flex items-center justify-center rounded-full shadow-lg flex-shrink-0"
                    style={{ backgroundColor: HEADER_COLOR }}
                  >
                    ✓
                  </div>
                  <p className="text-gray-900 text-sm leading-relaxed font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

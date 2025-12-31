'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { title: "Home", link: "/" },
  {
    title: "About",
    submenus: [
      { name: "About University", link: "/about-university" },
      { name: "Leadership", link: "/leadership" },
      { name: "Vision & Mission", link: "/vision" },
    ],
  },
  {
    title: "Academics",
    submenus: [
      { name: "Programmes", link: "/programmes" },
      { name: "Departments", link: "/departments" },
      { name: "Academic Calendar", link: "/calendar" },
    ],
  },
  {
    title: "Admissions",
    submenus: [
      { name: "How to Apply", link: "/apply" },
      { name: "Eligibility", link: "/eligibility" },
      { name: "Fees Structure", link: "/fees" },
    ],
  },
  { title: "Research", link: "/research" },
  { title: "Campus Life", link: "/campus-life" },
  { title: "Contact", link: "/contact" },
];

/* 🔹 ONE COMMON ANIMATION */
const navAnimation = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      variants={navAnimation}
      initial="hidden"
      animate="visible"
      className={`
        fixed top-[110px] left-0 w-full z-40
        backdrop-blur-md transition-all duration-300
        ${scrolled ? "bg-white" : "bg-transparent"}
      `}
    >
      {/* TOP HR */}
      <hr className="w-[75%] mx-auto border-black/70" />

      {/* NAVBAR */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center items-center relative font-['Poppins']">

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden absolute left-6"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-10 items-center font-['Poppins']">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => setOpenMenu(index)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <div className="flex items-center gap-1 font-medium text-gray-900 hover:text-[#D3632C] transition cursor-pointer">
                {item.link ? <Link href={item.link}>{item.title}</Link> : item.title}
                {item.submenus && <ChevronDown size={16} />}
              </div>

              {/* SUB MENU */}
              <AnimatePresence>
                {item.submenus && openMenu === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="
                      absolute top-full left-0 mt-4
                      bg-white/90 backdrop-blur-lg
                      shadow-xl rounded-lg w-64
                      border border-white/30
                    "
                  >
                    {item.submenus.map((sub, i) => (
                      <Link
                        key={i}
                        href={sub.link}
                        className="block px-5 py-3 text-gray-700 hover:bg-black/5 hover:text-[#D3632C]"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
      </div>

      {/* BOTTOM HR */}
      <hr className="w-[75%] mx-auto border-black/70" />

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="md:hidden bg-white/70 backdrop-blur-md"
          >
            {menuItems.map((item, index) => (
              <div key={index} className="border-b border-white/20">
                <button
                  onClick={() =>
                    setOpenMenu(openMenu === index ? null : index)
                  }
                  className="w-full flex justify-between items-center px-6 py-4 font-medium"
                >
                  {item.title}
                  {item.submenus && <ChevronDown size={16} />}
                </button>

                {item.submenus && openMenu === index && (
                  <div className="bg-black/5">
                    {item.submenus.map((sub, i) => (
                      <Link
                        key={i}
                        href={sub.link}
                        className="block px-10 py-3 text-sm hover:text-[#D3632C]"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

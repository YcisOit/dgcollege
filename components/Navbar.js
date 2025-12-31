'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, LayoutGrid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { title: "Home", link: "/" },
  {
    title: "About Us",
    submenus: [
      { name: "About Rayat", link: "#" },
      { name: "About Sanstha", link: "#" },
      { name: "About College", link: "#" },
    ],
  },
  {
    title: "Statutory Committees",
    submenus: [
      { name: "Governing Body", link: "#" },
      { name: "College Development Committee", link: "#" },
      { name: "Academic Council", link: "#" },
      { name: "Board Of Studies", link: "#" },
      { name: "Examination Cell", link: "/statutory/examcell1" },
      { name: "Fianance Committee", link: "/statutory/finance" },
    ],
  },
  {
    title: "Innovation Activity Laboratory",
    submenus: [
      { name: "Projects", link: "#" },
      { name: "Resources", link: "#" },
      { name: "Success Stories", link: "#" },
    ],
  },
  {
    title: "Programme",
    submenus: [
      { name: "UG Programmes", link: "#" },
      { name: "PG Programmes", link: "#" },
      { name: "COC Courses", link: "#" },
    ],
  },
  
  {
    title: "Placement",
    submenus: [
      { name: "Projects", link: "#" },
      { name: "Success Stories", link: "#" },
    ],
  },
  {
    title: "RTI",
    submenus: [
      { name: "Projects", link: "#" },
      { name: "Resources", link: "#" },
      { name: "Success Stories", link: "#" },
    ],
  },
  {
    title: "NIRF",
    submenus: [
      { name: "Projects", link: "#" },
      { name: "Resources", link: "#" },
      { name: "Success Stories", link: "#" },
    ],
  },
  {
    title: "Alumni",
    submenus: [
      { name: "Projects", link: "#" },
      { name: "Resources", link: "#" },
      { name: "Success Stories", link: "#" },
    ],
  },
  {
    title: "Education Activities",
    submenus: [{ name: "National Science day", link: "/scienceday" }],
  },
  {
    title: "Other Activities",
    submenus: [{ name: "Science Competition", link: "/com" }],
  },
  { title: "Photo Gallery", link: "/photogallery" },
  { title: "Notice", submenus: [{ name: "Latest Notice", link: "#" }] },
  { title: "Event", link: "/photoworkshop" },
  { title: "Contact", link: "/contact" },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAllMenus, setShowAllMenus] = useState(false);
  const [activeSidebarMenu, setActiveSidebarMenu] = useState(null);

  // **Dynamic split of menus:** first 6 visible, rest in All Menus
  const VISIBLE_COUNT = 10;
  const visibleMenus = menuItems.slice(0, VISIBLE_COUNT);
  const hiddenMenus = menuItems.slice(VISIBLE_COUNT);

  const toggleSidebarMenu = (index) => {
    setActiveSidebarMenu(activeSidebarMenu === index ? null : index);
  };

  useEffect(() => {
    document.body.style.overflow = showAllMenus ? "hidden" : "";
  }, [showAllMenus]);

  // Framer Motion variants
  const submenuAnimation = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, type: "spring" } },
  };
  const submenuItem = { hidden: { opacity: 0, x: -10 }, show: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.07 } }) };

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-[#024357] text-white px-6 py-2 shadow-md relative font-['Poppins']">
        <div className="flex justify-between items-center md:hidden">
          <span className="font-bold text-xl">MENU</span>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <ul className={`flex flex-col md:flex-row md:justify-center gap-6 ${mobileMenuOpen ? "flex" : "hidden md:flex"}`}>
          {visibleMenus.map((item, index) => (
            <li
              key={index}
              className="relative group cursor-pointer"
              onMouseEnter={() => !mobileMenuOpen && setOpenDropdown(index)}
              onMouseLeave={() => !mobileMenuOpen && setOpenDropdown(null)}
            >
              <span className="relative px-2 py-1 text-lg flex items-center">
                {item.title}
                {item.submenus && <ChevronDown className="ml-1 w-4 h-4" />}
                <motion.div
                  className="absolute left-0 right-0 h-[2.5px] bg-yellow-400 rounded-full bottom-0"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: openDropdown === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </span>

              <AnimatePresence>
                {item.submenus && openDropdown === index && (
                  <motion.ul
                    initial="hidden"
                    animate="show"
                    exit={{ opacity: 0, y: -10 }}
                    variants={submenuAnimation}
                    className="absolute bg-white text-black mt-1 shadow-xl rounded w-56 py-2 z-50"
                  >
                    {item.submenus.map((submenu, i) => (
                      <motion.li key={i} custom={i} variants={submenuItem}>
                        <Link
                          href={submenu.link}
                          className="block px-4 py-2 hover:bg-gray-200"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {submenu.name}
                        </Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          ))}

          {hiddenMenus.length > 0 && (
            <li>
              <button
                onClick={() => setShowAllMenus(true)}
                className="flex items-center gap-1 hover:underline px-2 py-1"
              >
                <LayoutGrid size={18} />
                <span>All Menus</span>
              </button>
            </li>
          )}
        </ul>
      </nav>

      {/* Dark Overlay */}
      {showAllMenus && <div className="fixed top-0 left-0 w-full h-full bg-black/60 z-40" onClick={() => setShowAllMenus(false)} />}

      {/* Sidebar Drawer for All Menus */}
      <div
        className={`fixed top-0 right-0 h-full w-[500px] bg-[#236f84] text-white z-50 p-6 overflow-y-auto transform transition-transform duration-500 ease-in-out ${
          showAllMenus ? "translate-x-0" : "translate-x-full"
        } shadow-2xl rounded-l-xl`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">All Menus</h2>
          <button onClick={() => setShowAllMenus(false)}>
            <X size={24} />
          </button>
        </div>

        {hiddenMenus.map((item, idx) => (
          <div key={idx} className="mb-4">
            <button
              className="w-full text-left font-semibold flex justify-between items-center py-2 border-b border-white/20"
              onClick={() => toggleSidebarMenu(idx)}
            >
              {item.title}
              {item.submenus && <ChevronDown className={`transition-transform ${activeSidebarMenu === idx ? "rotate-180" : ""}`} />}
            </button>
            {activeSidebarMenu === idx && item.submenus && (
              <ul className="bg-white/10 text-sm ml-2 mt-1 rounded px-3 py-2 space-y-1">
                {item.submenus.map((sub, subIdx) => (
                  <li key={subIdx}>
                    <Link href={sub.link} className="block hover:underline hover:text-yellow-200 transition">
                      {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

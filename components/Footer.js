import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Rss,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full font-sans bg-[#ff6900] ">
      {/* MAP BACKGROUND */}
<div className="relative h-[280px] w-full overflow-hidden font-['Poppins']">
  <iframe
    title="Dananjayrao Gadgil College of Commerce, Satara"
    src="https://www.google.com/maps?q=Dananjayrao+Gadgil+College+of+Commerce+Satara&output=embed"
    className="w-full h-full border-0"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>


      {/* FLOATING CARD */}
      <div className="absolute top-[180px] left-1/2 -translate-x-1/2 w-[85%] max-w-6xl bg-white shadow-2xl p-12">
        {/* SOCIAL ICONS */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-4">
          {[Facebook, Twitter, Rss, Linkedin, Rss].map((Icon, i) => (
            <div
              key={i}
              className="w-12 h-12 rounded-full bg-[#f54900] flex items-center justify-center text-white hover:bg-black transition"
            >
              <Icon size={20} />
            </div>
          ))}
        </div>

        {/* TITLE */}
        <h2 className="text-center text-[#f54900] text-3xl font-bold mb-12">
          Let&apos;s Connect
        </h2>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* SERVICES */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-500 text-sm">
            <li><a href="#" className="hover:text-yellow-500">Home</a></li>
            <li><a href="#" className="hover:text-yellow-500">About Us</a></li>
           <li><a href="#" className="hover:text-yellow-500">Coc Courses</a></li>
            <li><a href="#" className="hover:text-yellow-500">Alumni</a></li>

            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Other Links</h3>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-yellow-500">Placement</a></li>
            <li><a href="#" className="hover:text-yellow-500">Research</a></li>
            <li><a href="#" className="hover:text-yellow-500">Patent</a></li>
       
            <li><a href="#" className="hover:text-yellow-500">Contact</a></li>
            <li><a href="#" className="hover:text-yellow-500">Support</a></li>

            </ul>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-yellow-500">About Us</a></li>
              <li><a href="#" className="hover:text-yellow-500">Story</a></li>
              <li><a href="#" className="hover:text-yellow-500">Terms</a></li>
              <li><a href="#" className="hover:text-yellow-500">Contact Us</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Get in Touch</h3>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#ff6929]" />
                info@dgccsatara.edu.in
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#ff6929]" />
                 +91 2162234729
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#ff6929]" />
                <span>
                  Sadar Bazaar, Powai Naka 
                  <br />
                  Satara, Maharashtra
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* RED SPACE UNDER CARD */}
      <div className="h-[260px]" />

      {/* COPYRIGHT */}
      <div className="border-t border-white/30 py-6 text-center text-white text-xs tracking-widest">
         Dhananjayrao Gadgil College of Commerce, Satara.| Powered by YCIS OIT, Satara

      </div>
    </footer>
  );
}

"use client";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function Navbar() {
  return (
    <motion.nav 
      className="fixed top-0 w-full z-50 glass-card border-b border-white/5"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#hero" className="text-xl font-bold text-white">
          {profile.name.split(" ")[0]}<span className="text-blue-500">.</span>
        </a>
        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <a href="#contact" className="px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
          Get in touch
        </a>
      </div>
    </motion.nav>
  );
}
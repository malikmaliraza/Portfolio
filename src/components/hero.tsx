"use client";
import { motion } from "framer-motion";
import { ArrowDown, FileDown } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-6 px-4 py-1.5 glass-card rounded-full text-sm text-blue-300"
        >
          BS Artificial Intelligence Student
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {profile.name}
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-gray-400 mb-10 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {profile.role} crafting <span className="text-white">Computer Vision</span> & <span className="text-white">Mobile AI</span> applications.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a 
            href="#projects" 
            className="px-8 py-3.5 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group"
          >
            View Projects 
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
          <a 
            href={profile.resumeUrl} 
            download 
            className="px-8 py-3.5 glass-card rounded-xl font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            Download Resume <FileDown className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
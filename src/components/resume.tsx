"use client";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";
import { profile } from "@/data/profile";

export default function Resume() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto text-center">
      <motion.div 
        className="glass-card rounded-3xl p-12 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-600/10 rounded-full blur-3xl" />
        <h2 className="text-3xl font-bold mb-4">Get My Resume</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          Interested in my detailed background? Download my resume to see my education, experience, and technical timeline.
        </p>
        <a 
          href={profile.resumeUrl} 
          download
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition-all"
        >
          <FileDown className="w-5 h-5" /> Download PDF
        </a>
      </motion.div>
    </section>
  );
}
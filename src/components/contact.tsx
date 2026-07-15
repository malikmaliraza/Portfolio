"use client";
import { motion } from "framer-motion";
import { Linkedin, Github, Mail } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionHeading title="Get In Touch" subtitle="Let's connect and build the future of AI" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.a href={`mailto:${profile.email}`} 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}
        >
          <GlassCard className="text-center h-full flex flex-col items-center justify-center py-10">
            <Mail className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-sm text-gray-400 break-all">{profile.email}</p>
          </GlassCard>
        </motion.a>

        <motion.a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}
        >
          <GlassCard className="text-center h-full flex flex-col items-center justify-center py-10">
            <Linkedin className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="font-semibold mb-1">LinkedIn</h3>
            <p className="text-sm text-gray-400">Let's network professionally</p>
          </GlassCard>
        </motion.a>

        <motion.a href={profile.socials.github} target="_blank" rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}
        >
          <GlassCard className="text-center h-full flex flex-col items-center justify-center py-10">
            <Github className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="font-semibold mb-1">GitHub</h3>
            <p className="text-sm text-gray-400">Check out my code</p>
          </GlassCard>
        </motion.a>
      </div>
    </section>
  );
}
"use client";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionHeading title="Certifications" subtitle="Continuous learning and professional achievements" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <a href={cert.link} target="_blank" rel="noopener noreferrer">
              <GlassCard className="flex items-center gap-4 h-full">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <Award className="w-6 h-6 text-blue-400" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-white">{cert.title}</h3>
                  <p className="text-sm text-gray-400">{cert.issuer} • {cert.date}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-500" />
              </GlassCard>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
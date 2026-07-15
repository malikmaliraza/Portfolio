"use client";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { BrainCircuit, Camera, Smartphone, Code2 } from "lucide-react";

const interests = [
  { icon: Camera, title: "Computer Vision", desc: "Building systems that see and interpret the visual world." },
  { icon: BrainCircuit, title: "Deep Learning", desc: "Designing neural networks for complex pattern recognition." },
  { icon: Smartphone, title: "Mobile AI", desc: "Optimizing models for on-device smartphone inference." },
  { icon: Code2, title: "AI Applications", desc: "Bridging the gap between research and production software." },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionHeading title="About Me" subtitle="Getting to know my background and focus areas" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4 text-gray-300 leading-relaxed"
        >
          <p>
            I am a <span className="text-white font-medium">BS Artificial Intelligence</span> student with a deep passion for building intelligent systems. 
            My journey in AI is driven by a fascination with how machines perceive and understand the world.
          </p>
          <p>
            My primary focus lies in <span className="text-white font-medium">Computer Vision</span> and <span className="text-white font-medium">Deep Learning</span>. 
            I am particularly interested in the intersection of AI and mobile technology—bringing powerful neural networks directly into the hands of consumers through mobile applications.
          </p>
          <p>
            My ultimate goal is to become a <span className="text-white font-medium">Mobile AI Engineer</span> in the smartphone industry, shaping the future of how devices enhance human life.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {interests.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="h-full">
                <item.icon className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div 
      className={`glass-card rounded-2xl p-6 transition-all duration-300 ${className}`}
      whileHover={{ y: -5 }}
    >
      {children}
    </motion.div>
  );
}
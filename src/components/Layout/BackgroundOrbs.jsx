import React from 'react';
import { motion } from 'framer-motion';

export default function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Top Left - Apple Blue Orb */}
      <motion.div 
        className="absolute w-[500px] h-[500px] rounded-full orb orb-blue -left-48 -top-48"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Top Right - Apple Purple Orb */}
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full orb orb-purple -right-60 -top-24"
        animate={{
          x: [0, -30, 30, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* Bottom Center-Left - Apple Gray Orb */}
      <motion.div 
        className="absolute w-[500px] h-[500px] rounded-full orb orb-gray -left-36 bottom-12"
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 20, -40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />
    </div>
  );
}

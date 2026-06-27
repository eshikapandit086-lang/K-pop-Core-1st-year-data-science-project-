import React from "react";
import { motion } from "motion/react";

export const NeonStageLighting: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Pink wash stage light */}
      <motion.div
        className="absolute top-[5%] left-[-10%] w-[500px] h-[500px] rounded-full bg-pink-500/5 blur-[140px]"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -50, 60, 0],
          scale: [1, 1.15, 0.9, 1]
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Purple wash stage light */}
      <motion.div
        className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[160px]"
        animate={{
          x: [0, -90, 50, 0],
          y: [0, 70, -60, 0],
          scale: [1, 0.9, 1.1, 1]
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Blue wash stage light */}
      <motion.div
        className="absolute bottom-[10%] left-[20%] w-[550px] h-[550px] rounded-full bg-blue-500/5 blur-[150px]"
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.1, 0.95, 1]
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

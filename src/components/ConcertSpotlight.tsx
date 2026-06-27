import React, { useState, useEffect } from "react";
import { motion, useSpring } from "motion/react";

interface ConcertSpotlightProps {
  isActive: boolean;
  color: string; // e.g., "rgba(168,85,247,0.35)"
}

export const ConcertSpotlight: React.FC<ConcertSpotlightProps> = ({ isActive, color }) => {
  // Use springs to smooth out the spotlight cursor tracking for a premium cinematic drift!
  const springConfig = { stiffness: 45, damping: 25 };
  const targetX = useSpring(50, springConfig);
  const targetY = useSpring(50, springConfig);

  useEffect(() => {
    if (!isActive) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate cursor position percentage
      const pctX = (e.clientX / window.innerWidth) * 100;
      const pctY = (e.clientY / window.innerHeight) * 100;

      // Restrict drift slightly so it floats near but doesn't instantly snap
      targetX.set(pctX);
      targetY.set(pctY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isActive, targetX, targetY]);

  const [currentStyle, setCurrentStyle] = useState<React.CSSProperties>({
    opacity: 0,
    transition: "opacity 1.5s ease"
  });

  // Track coordinates and update gradient with react state synced with spring triggers
  useEffect(() => {
    let active = true;
    const updateGradient = () => {
      if (!active) return;
      
      const xVal = targetX.get();
      const yVal = targetY.get();

      setCurrentStyle({
        background: `radial-gradient(circle 38vw at ${xVal}% ${yVal}%, ${color} 0%, transparent 80%)`,
        opacity: isActive ? 0.22 : 0,
        transition: "opacity 1.5s ease"
      });

      requestAnimationFrame(updateGradient);
    };

    updateGradient();
    return () => {
      active = false;
    };
  }, [isActive, color, targetX, targetY]);

  return (
    <div 
      className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-screen z-0"
      style={currentStyle}
    />
  );
};

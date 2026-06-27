import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Music, Disc, Layers, Flame, Database, Sparkles } from "lucide-react";

// Floating Album cover mock datasets representing the 5 projects (no real artists)
const DRIFTING_ALBUMS = [
  {
    id: "drift1",
    day: "DAY 1",
    title: "Excel Pipeline",
    bg: "from-emerald-950/40 to-teal-950/40",
    border: "border-emerald-500/10",
    text: "text-emerald-400",
    icon: Database,
    delay: 0,
    duration: 25,
    top: "15%",
    left: "8%"
  },
  {
    id: "drift2",
    day: "DAY 2",
    title: "Pandas Wrangler",
    bg: "from-blue-950/40 to-indigo-950/40",
    border: "border-blue-500/10",
    text: "text-blue-400",
    icon: Flame,
    delay: 3,
    duration: 32,
    top: "55%",
    left: "12%"
  },
  {
    id: "drift3",
    day: "DAY 3",
    title: "Graph Topology",
    bg: "from-purple-950/40 to-fuchsia-950/40",
    border: "border-purple-500/10",
    text: "text-purple-400",
    icon: Layers,
    delay: 6,
    duration: 28,
    top: "22%",
    left: "75%"
  },
  {
    id: "drift4",
    day: "DAY 4",
    title: "SQL Query Plan",
    bg: "from-pink-950/40 to-rose-950/40",
    border: "border-pink-500/10",
    text: "text-pink-400",
    icon: Sparkles,
    delay: 1.5,
    duration: 35,
    top: "68%",
    left: "82%"
  }
];

export const DriftingAlbumCovers: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {DRIFTING_ALBUMS.map((album) => {
        const IconComponent = album.icon;
        return (
          <motion.div
            key={album.id}
            className={`absolute w-36 p-3 rounded-xl border ${album.border} bg-gradient-to-tr ${album.bg} backdrop-blur-[3px] shadow-[0_15px_30px_rgba(0,0,0,0.4)] flex flex-col justify-between aspect-square opacity-20 hover:opacity-40 transition-opacity duration-500`}
            style={{
              top: album.top,
              left: album.left,
              filter: "blur(0.8px)"
            }}
            animate={{
              y: [0, -35, 35, 0],
              x: [0, 15, -15, 0],
              rotate: [0, 6, -6, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: album.duration,
              delay: album.delay,
              ease: "easeInOut"
            }}
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
              <span className="text-[7.5px] font-mono tracking-widest text-white/40">{album.day}</span>
              <IconComponent className={`w-3 h-3 ${album.text} opacity-60`} />
            </div>
            <div className="pt-4 pb-2">
              <h6 className="text-[10px] font-bold text-white uppercase tracking-tight leading-none truncate">
                {album.title}
              </h6>
              <span className="text-[6.5px] font-mono text-white/30 block mt-0.5">RELEASE SPEC</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export const FloatingVinyl: React.FC = () => {
  // Leverage scroll positions to warp/tweak rotation and translate offset!
  const { scrollY } = useScroll();
  const rotateY = useTransform(scrollY, [0, 1000], [0, 45]);
  const yTranslate = useTransform(scrollY, [0, 1000], [0, -80]);

  return (
    <div className="relative w-72 h-72 shrink-0 select-none z-10 flex items-center justify-center">
      {/* Cinematic neon aura behind record */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-500 blur-3xl opacity-[0.12] animate-pulse" />

      {/* Floating rotating container */}
      <motion.div
        className="relative w-64 h-64 rounded-full bg-[#111113] shadow-[0_30px_60px_rgba(0,0,0,0.9),_inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/10 flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{
          perspective: 1000,
          rotateY,
          y: yTranslate,
          background: "radial-gradient(circle, #222 15%, #050505 16%, #121214 24%, #080808 25%, #18181a 35%, #050505 36%, #1a1a1c 45%, #0a0a0c 46%, #222 55%, #111113 56%, #28282b 70%)"
        }}
        animate={{
          rotate: 360
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "linear"
        }}
      >
        {/* Record concentric sound grooves styling */}
        <div className="absolute inset-6 rounded-full border border-white/[0.02]" />
        <div className="absolute inset-12 rounded-full border border-white/[0.02]" />
        <div className="absolute inset-16 rounded-full border border-white/[0.03]" />
        <div className="absolute inset-24 rounded-full border border-white/[0.04]" />

        {/* Center label sleeve (k-pop core) */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#161321] via-[#09070f] to-[#1e1026] border-4 border-[#0c0c0e] flex flex-col items-center justify-center text-center p-2 shadow-2xl relative z-10">
          <div className="absolute inset-1.5 rounded-full border border-purple-500/20" />
          
          <span className="text-[7px] font-mono tracking-widest text-purple-400 font-bold block uppercase leading-none">
            ALBUM RELEASE
          </span>
          <h5 className="text-[9px] font-bold text-white uppercase leading-tight tracking-tight mt-1 max-w-[70px] truncate">
            k-pop
          </h5>
          <span className="text-[6px] font-mono text-white/40 uppercase block leading-none mt-0.5">
            core
          </span>
          
          {/* Spindle hole */}
          <div className="w-4 h-4 rounded-full bg-black border border-white/20 shadow-inner mt-2 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-white/25" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

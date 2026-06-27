import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, Pause, SkipForward, SkipBack, Music, Volume2, Sparkles, 
  Tv, Compass, Star, Heart, CheckCircle2, Award, Zap, RefreshCw, X 
} from "lucide-react";

interface Track {
  id: string;
  title: string;
  album: string;
  artist: string;
  duration: string;
  color: string;
  bgGlow: string;
  accentText: string;
  sectionId: string;
}

const TRACKS: Track[] = [
  {
    id: "day1",
    title: "Day 1 — Advanced Excel Engineering",
    album: "k-pop core",
    artist: "Eshika Pandit",
    duration: "06:00",
    color: "from-emerald-500 to-teal-500",
    bgGlow: "rgba(16,185,129,0.2)",
    accentText: "text-emerald-400",
    sectionId: "day1"
  },
  {
    id: "day2",
    title: "Day 2 — Python Data Analysis",
    album: "k-pop core",
    artist: "Eshika Pandit",
    duration: "08:00",
    color: "from-blue-500 to-indigo-500",
    bgGlow: "rgba(59,130,246,0.2)",
    accentText: "text-blue-400",
    sectionId: "day2"
  },
  {
    id: "day3",
    title: "Day 3 — Graph Theory",
    album: "k-pop core",
    artist: "Eshika Pandit",
    duration: "05:00",
    color: "from-purple-500 to-fuchsia-500",
    bgGlow: "rgba(168,85,247,0.2)",
    accentText: "text-purple-400",
    sectionId: "day3"
  },
  {
    id: "day4",
    title: "Day 4 — SQL Analytics",
    album: "k-pop core",
    artist: "Eshika Pandit",
    duration: "07:00",
    color: "from-fuchsia-500 to-rose-500",
    bgGlow: "rgba(217,70,239,0.2)",
    accentText: "text-fuchsia-400",
    sectionId: "day4"
  },
  {
    id: "dashboard",
    title: "Interactive Dashboard Release",
    album: "k-pop core",
    artist: "Eshika Pandit",
    duration: "04:00",
    color: "from-rose-500 to-pink-500",
    bgGlow: "rgba(244,63,94,0.2)",
    accentText: "text-rose-400",
    sectionId: "dashboard"
  }
];

interface MusicExperienceProps {
  activeSection: string;
  hoveredCardId: string | null;
  visitedProjects: Set<string>;
  onMarkVisited: (id: string) => void;
}

export const MusicExperience: React.FC<MusicExperienceProps> = ({
  activeSection,
  hoveredCardId,
  visitedProjects,
  onMarkVisited
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isLightstickOpen, setIsLightstickOpen] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(80);

  // Sync current track index with the observed active section
  useEffect(() => {
    const matchedIndex = TRACKS.findIndex(t => t.sectionId === activeSection);
    if (matchedIndex !== -1) {
      setCurrentTrackIndex(matchedIndex);
    }
  }, [activeSection]);

  // Handle overall scroll tracking for the progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTrack = TRACKS[currentTrackIndex] || TRACKS[0];

  const handleScrollToTrack = (index: number) => {
    if (index >= 0 && index < TRACKS.length) {
      setCurrentTrackIndex(index);
      const targetId = TRACKS[index].sectionId;
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        onMarkVisited(targetId);
      }
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const isEncoreComplete = visitedProjects.size >= 5;

  return (
    <>
      {/* 1. FLOATING MUSIC PLAYER */}
      <div 
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-4xl"
        id="spotify-music-player"
      >
        <div className="glass-card rounded-2xl border border-white/10 p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_30px_60px_rgba(0,0,0,0.8),_0_0_40px_rgba(168,85,247,0.15)] bg-black/70 backdrop-blur-xl relative overflow-hidden group">
          {/* Subtle Stage lighting line inside player */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-60" />

          {/* LEFT: Currently Playing Album Art & Info */}
          <div className="flex items-center gap-3.5 w-full md:w-[30%]">
            {/* Spinning Album Cover Vinyl */}
            <div className="relative w-12 h-12 shrink-0">
              <motion.div
                className={`w-12 h-12 rounded-full bg-gradient-to-tr ${currentTrack.color} p-0.5 flex items-center justify-center shadow-lg relative z-10`}
                animate={{
                  rotate: isPlaying ? 360 : 0
                }}
                transition={{
                  repeat: isPlaying ? Infinity : 0,
                  duration: 6,
                  ease: "linear"
                }}
              >
                {/* Simulated Vinyl Label */}
                <div className="w-10 h-10 rounded-full bg-[#0a0a0c] flex items-center justify-center border border-white/10">
                  <Music className="w-4 h-4 text-white/50" />
                </div>
                {/* Vinyl Center Hole */}
                <div className="absolute w-2 h-2 rounded-full bg-black border border-white/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </motion.div>
              {/* Outer Glow based on track */}
              <div 
                className="absolute inset-[-4px] rounded-full blur-md opacity-40 transition-all duration-500 pointer-events-none"
                style={{ backgroundColor: currentTrack.bgGlow }}
              />
            </div>

            {/* Title / Info */}
            <div className="text-left overflow-hidden">
              <span className="text-[9px] font-mono tracking-widest text-purple-400 font-bold block uppercase">
                NOW SENSING // TRACK 0{currentTrackIndex + 1}
              </span>
              <h5 className="text-xs font-semibold text-white truncate max-w-[200px] leading-tight mt-0.5">
                {currentTrack.title}
              </h5>
              <p className="text-[9px] font-mono text-white/40 truncate mt-0.5 uppercase tracking-wider">
                {currentTrack.album} • {currentTrack.artist}
              </p>
            </div>
          </div>

          {/* CENTER: Playback Controls & Progress */}
          <div className="flex flex-col items-center gap-2 w-full md:w-[45%]">
            <div className="flex items-center gap-4">
              {/* Previous Track */}
              <button 
                onClick={() => handleScrollToTrack(currentTrackIndex - 1)}
                disabled={currentTrackIndex === 0}
                className="text-white/40 hover:text-white disabled:opacity-20 transition-colors cursor-pointer"
                title="Scroll to previous stage"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              {/* Play / Pause Toggle with subtle concentric ripples */}
              <button 
                onClick={togglePlay}
                className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer relative"
                title={isPlaying ? "Pause journey tracker" : "Resume journey tracker"}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-black" /> : <Play className="w-3.5 h-3.5 fill-black ml-0.5" />}
              </button>

              {/* Next Track */}
              <button 
                onClick={() => handleScrollToTrack(currentTrackIndex + 1)}
                disabled={currentTrackIndex === TRACKS.length - 1}
                className="text-white/40 hover:text-white disabled:opacity-20 transition-colors cursor-pointer"
                title="Scroll to next stage"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Custom scroll-linked music progress bar */}
            <div className="flex items-center gap-2 w-full text-[9px] font-mono text-white/40">
              <span>0{currentTrackIndex + 1}:00</span>
              <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden relative">
                <div 
                  className={`h-full bg-gradient-to-r ${currentTrack.color} transition-all duration-300`}
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>
              <span>{currentTrack.duration}</span>
            </div>
          </div>

          {/* RIGHT: Volume, Equalizer and Lightstick Controller */}
          <div className="flex items-center justify-end gap-5 w-full md:w-[25%] border-t md:border-t-0 border-white/5 pt-3 md:pt-0">
            {/* Live Audio Equalizer beside the music player */}
            <div 
              className="flex items-end gap-1 h-5 cursor-pointer"
              title={hoveredCardId ? "Equalizer hyper-active (Hover state)" : "Live scrolling audio equalizer"}
            >
              {[...Array(6)].map((_, i) => {
                const duration = [0.8, 1.2, 0.6, 1.4, 0.9, 1.1][i];
                // Double the speed if any card is hovered
                const speed = hoveredCardId ? duration / 2.5 : duration;
                return (
                  <motion.div
                    key={i}
                    className="w-[3.5px] bg-gradient-to-t from-purple-500 to-pink-500 rounded-full"
                    animate={{
                      height: isPlaying ? [4, 20, 8, 22, 5, 16, 4][i % 7] : 4
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: speed,
                      ease: "easeInOut"
                    }}
                    style={{ height: "4px" }}
                  />
                );
              })}
            </div>

            {/* Volume Control widget */}
            <div className="hidden sm:flex items-center gap-1.5 text-white/40 hover:text-white transition-colors">
              <Volume2 className="w-3.5 h-3.5" />
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-14 h-1 bg-white/10 hover:bg-white/30 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Interactive Concert Lightstick Trigger */}
            <button
              onClick={() => setIsLightstickOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-500/30 bg-purple-950/20 text-[10px] font-mono text-purple-300 hover:bg-purple-500/20 hover:border-purple-400 transition-all cursor-pointer relative overflow-hidden group/btn"
              title="Activate virtual concert lightstick panel"
            >
              <Zap className={`w-3 h-3 text-pink-400 ${isPlaying ? "animate-bounce" : ""}`} />
              <span className="font-semibold">LIGHTSTICK</span>
              <span className="px-1 py-0.2 rounded bg-pink-500/20 text-pink-300 text-[8px] border border-pink-400/20">
                {visitedProjects.size}/5
              </span>
              
              {/* Completed beacon pulse */}
              {isEncoreComplete && (
                <span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 2. VIRTUAL LIGHTSTICK OVERLAY MODAL */}
      <AnimatePresence>
        {isLightstickOpen && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLightstickOpen(false)}
            />

            {/* Lightstick Core Container */}
            <motion.div
              className="relative w-full max-w-md bg-[#0a0a0c] border border-white/10 rounded-2xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.8),_0_0_50px_rgba(168,85,247,0.3)] overflow-hidden text-center z-10"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Radial gradient background accent */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-1.5 text-xs font-mono text-purple-400">
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <span>K-POP CONCERT INTERACTION</span>
                </div>
                <button 
                  onClick={() => setIsLightstickOpen(false)}
                  className="p-1 rounded-md hover:bg-white/5 text-white/40 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Virtual Lightstick SVG Art */}
              <div className="py-6 flex justify-center relative">
                {/* Stage Backlight Aura */}
                <div className="absolute top-16 w-32 h-32 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 opacity-25 blur-xl animate-pulse" />

                <svg className="w-44 h-64 drop-shadow-[0_0_25px_rgba(236,72,153,0.3)]" viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Outer Glass Globe of the Lightstick */}
                  <circle cx="100" cy="100" r="60" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="rgba(255,255,255,0.03)" />
                  <path d="M41 110C41 77.4 67.4 51 100 51C132.6 51 159 77.4 159 110" stroke="rgba(255,255,255,0.05)" strokeWidth="3" strokeLinecap="round" />

                  {/* Inside Crown / Logo structure representing k-pop core (KC) */}
                  <path d="M85 110L100 80L115 110H85Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <circle cx="100" cy="95" r="14" stroke="rgba(168,85,247,0.3)" strokeWidth="1.5" />

                  {/* 5 Dynamic LED Nodes inside Globe */}
                  {/* Node 1 (Day 1): Bottom Left */}
                  <circle 
                    cx="65" 
                    cy="125" 
                    r="6" 
                    fill={visitedProjects.has("day1") ? "#10b981" : "#1a1a24"} 
                    className="transition-all duration-500"
                    style={{ filter: visitedProjects.has("day1") ? "drop-shadow(0 0 8px #10b981)" : "none" }}
                  />
                  {/* Node 2 (Day 2): Mid Left */}
                  <circle 
                    cx="55" 
                    cy="90" 
                    r="6" 
                    fill={visitedProjects.has("day2") ? "#3b82f6" : "#1a1a24"} 
                    className="transition-all duration-500"
                    style={{ filter: visitedProjects.has("day2") ? "drop-shadow(0 0 8px #3b82f6)" : "none" }}
                  />
                  {/* Node 3 (Day 3): Center Top */}
                  <circle 
                    cx="100" 
                    cy="65" 
                    r="6" 
                    fill={visitedProjects.has("day3") ? "#a855f7" : "#1a1a24"} 
                    className="transition-all duration-500"
                    style={{ filter: visitedProjects.has("day3") ? "drop-shadow(0 0 8px #a855f7)" : "none" }}
                  />
                  {/* Node 4 (Day 4): Mid Right */}
                  <circle 
                    cx="145" 
                    cy="90" 
                    r="6" 
                    fill={visitedProjects.has("day4") ? "#ec4899" : "#1a1a24"} 
                    className="transition-all duration-500"
                    style={{ filter: visitedProjects.has("day4") ? "drop-shadow(0 0 8px #ec4899)" : "none" }}
                  />
                  {/* Node 5 (Dashboard): Bottom Right */}
                  <circle 
                    cx="135" 
                    cy="125" 
                    r="6" 
                    fill={visitedProjects.has("dashboard") ? "#f43f5e" : "#1a1a24"} 
                    className="transition-all duration-500"
                    style={{ filter: visitedProjects.has("dashboard") ? "drop-shadow(0 0 8px #f43f5e)" : "none" }}
                  />

                  {/* Ring holder linking handle */}
                  <rect x="75" y="158" width="50" height="8" rx="4" fill="#1e1b29" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  
                  {/* Sleek Carbon Handle */}
                  <path d="M85 166H115V260C115 264.4 111.4 268 107 268H93C88.6 268 85 264.4 85 260V166Z" fill="#09090b" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
                  
                  {/* Handle grip rings */}
                  <line x1="86" y1="185" x2="114" y2="185" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
                  <line x1="86" y1="205" x2="114" y2="205" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
                  <line x1="86" y1="225" x2="114" y2="225" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />

                  {/* Floating power switch button */}
                  <circle 
                    cx="100" 
                    cy="200" 
                    r="7" 
                    fill={isEncoreComplete ? "#ec4899" : "#222"} 
                    stroke="rgba(255,255,255,0.1)" 
                    strokeWidth="1" 
                    className="transition-all duration-500"
                    style={{ filter: isEncoreComplete ? "drop-shadow(0 0 5px #ec4899)" : "none" }}
                  />
                  <line x1="100" y1="197" x2="100" y2="203" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

                  {/* Glow Core Tube inside Handle */}
                  <line 
                    x1="100" 
                    y1="110" 
                    x2="100" 
                    y2="155" 
                    stroke={isEncoreComplete ? "url(#glowGrad)" : "rgba(255,255,255,0.1)"} 
                    strokeWidth="6" 
                    strokeLinecap="round" 
                    className="transition-all duration-500"
                    style={{ filter: isEncoreComplete ? "drop-shadow(0 0 10px #ec4899)" : "none" }}
                  />

                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="glowGrad" x1="100" y1="110" x2="100" y2="155" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Status Indicator */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase">
                    Interactive Arena Lightstick
                  </h4>
                  <p className="text-[11px] text-white/50 leading-relaxed max-w-xs mx-auto">
                    Each stage you explore lights up one LED coordinate. Light up all 5 to complete your digital concert showcase!
                  </p>
                </div>

                {/* Checklist Nodes */}
                <div className="grid grid-cols-5 gap-1.5 max-w-xs mx-auto pt-1">
                  {TRACKS.map((track, i) => {
                    const isVisited = visitedProjects.has(track.sectionId);
                    return (
                      <div 
                        key={track.id}
                        className={`p-2 rounded-lg border text-center transition-all ${
                          isVisited 
                            ? "bg-purple-950/20 border-purple-500/30 text-purple-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" 
                            : "bg-white/[0.01] border-white/5 text-white/20"
                        }`}
                        title={track.title}
                      >
                        <span className="text-[10px] font-mono block">D0{i + 1}</span>
                        <div className={`w-1.5 h-1.5 rounded-full mx-auto mt-1.5 ${isVisited ? "bg-purple-400" : "bg-white/10"}`} />
                      </div>
                    );
                  })}
                </div>

                {/* Encore Celebratory Banner */}
                <div className="pt-2">
                  {isEncoreComplete ? (
                    <motion.div 
                      className="p-3 bg-gradient-to-r from-purple-900/40 via-pink-900/40 to-rose-900/40 border border-pink-500/30 rounded-xl space-y-1 shadow-[0_0_20px_rgba(236,72,153,0.15)]"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-400 to-rose-300 tracking-widest uppercase animate-pulse flex items-center justify-center gap-1.5">
                        <Star className="w-3.5 h-3.5 text-pink-400 animate-spin" /> ✨ ENCORE COMPLETE ✨
                      </span>
                      <p className="text-[10px] text-pink-200/60 font-mono">
                        You have fully toured the exhibition!
                      </p>
                    </motion.div>
                  ) : (
                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl text-xs text-white/40 font-mono">
                      PENDING ENCORE: {5 - visitedProjects.size} MORE TO GO
                    </div>
                  )}
                </div>

                {/* Reset button */}
                <button
                  onClick={() => {
                    // Trigger simple clear or mark all
                    if (isEncoreComplete) {
                      // reset
                      visitedProjects.clear();
                      onMarkVisited("reset_flag"); // forces parent update
                    } else {
                      // cheat-code to visit all for testing
                      TRACKS.forEach(t => onMarkVisited(t.sectionId));
                    }
                  }}
                  className="text-[9px] font-mono text-white/30 hover:text-white/60 transition-colors pt-2 block mx-auto underline cursor-pointer"
                >
                  {isEncoreComplete ? "RE-PLAY PERFORMANCE (RESET)" : "AUTOMATICALLY ILLUMINATE ALL"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

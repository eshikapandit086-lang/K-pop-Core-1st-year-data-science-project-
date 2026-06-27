import React, { useState } from "react";
import { motion } from "motion/react";
import { FileText, Eye, Clock, ShieldCheck, Sparkles, Database, Code, Library, ChevronRight, Disc } from "lucide-react";



export interface Report {
  id: string;
  dayNumber: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  filePath: string;
  readTime: string;
  status: string;
  colorScheme: {
    accent: string;
    border: string;
    glow: string;
    bg: string;
    text: string;
    spine: string;
  };
  metadataCode: string;
}

export const reports: Report[] = [
  {
    id: "day1",
    dayNumber: "DAY 1",
    title: "Advanced Excel Engineering",
    subtitle: "DATA AUDIT & CLEANING PIPELINE",
    description: "Complete Excel dataset conversion and frozen navigation setup. Features systematic DATA_AUDIT reporting, outlier isolation, blank corrections, and multi-variable pivot calculations.",
    technologies: ["Microsoft Excel", "Formula Auditing", "Pivot Tables", "Data Quality Control"],
    filePath: "/Day_1_Advanced_Excel_Engineering.pdf",
    readTime: "6 min read",
    status: "Completed",
    colorScheme: {
      accent: "from-emerald-500 to-teal-600",
      border: "border-emerald-500/20",
      glow: "rgba(16,185,129,0.15)",
      bg: "bg-emerald-950/10",
      text: "text-emerald-400",
      spine: "from-emerald-950/80 to-emerald-900/40"
    },
    metadataCode: "XLSX_ENGINE_V1.1"
  },
  {
    id: "day2",
    dayNumber: "DAY 2",
    title: "Python Data Wrangling",
    subtitle: "DEMOGRAPHICS FEATURE ENGINEERING",
    description: "Multi-layered demographics cleaning pipeline. Ingests raw platform followers, formats countries, handles numeric anomalies with NumPy, and isolates brand loyalists by engagement index.",
    technologies: ["Python", "Pandas", "NumPy DataFrames", "Data Ingestion Pipeline"],
    filePath: "/Day_2_Python_Data_Cleansing_and_Feature_Engineering.pdf",
    readTime: "8 min read",
    status: "Completed",
    colorScheme: {
      accent: "from-blue-500 to-indigo-600",
      border: "border-blue-500/20",
      glow: "rgba(59,130,246,0.15)",
      bg: "bg-blue-950/10",
      text: "text-blue-400",
      spine: "from-blue-950/80 to-blue-900/40"
    },
    metadataCode: "PY_WRANGLER_V2.0"
  },
  {
    id: "day3",
    dayNumber: "DAY 3",
    title: "Graph Theory Modeling",
    subtitle: "AGENCY-IDOL BILATERAL NETWORKS",
    description: "Formal topological representation of social agency connections. Models node degree distributions, visualizes bipartite hub structures using NetworkX, and maps corporate reach metrics.",
    technologies: ["Python", "NetworkX Math", "Graph Visuals", "Topological Metrics"],
    filePath: "/Day_3_Graph_Theory_Representing_Social_Networks_Mathematically.pdf",
    readTime: "5 min read",
    status: "Completed",
    colorScheme: {
      accent: "from-purple-500 to-fuchsia-600",
      border: "border-purple-500/20",
      glow: "rgba(168,85,247,0.15)",
      bg: "bg-purple-950/10",
      text: "text-purple-400",
      spine: "from-purple-950/80 to-purple-900/40"
    },
    metadataCode: "GRAPH_TOPOLOGY_V3.2"
  },
  {
    id: "day4",
    dayNumber: "DAY 4",
    title: "SQL Social Analytics",
    subtitle: "RELATIONAL DATABASE EXTRACTION",
    description: "Engineered high-performance relational schemas. Normalizes raw platform data tables, executes multi-stage grouping queries, filters on fan boundaries, and formats high-fidelity exports.",
    technologies: ["Relational SQL", "Database Schemas", "Complex Aggregations", "Query Optimization"],
    filePath: "/Day_4_SQL_Analytics_and_Database_Operations.pdf",
    readTime: "7 min read",
    status: "Completed",
    colorScheme: {
      accent: "from-fuchsia-500 to-rose-600",
      border: "border-fuchsia-500/20",
      glow: "rgba(217,70,239,0.15)",
      bg: "bg-fuchsia-950/10",
      text: "text-fuchsia-400",
      spine: "from-fuchsia-950/80 to-fuchsia-900/40"
    },
    metadataCode: "SQL_RELATIONAL_V4.0"
  },
  {
    id: "dashboard",
    dayNumber: "DASHBOARD",
    title: "Looker Studio BI Release",
    subtitle: "STAKEHOLDER CONTROL FRAME",
    description: "Interactive visual control panel translating raw metrics into responsive charts. Connects data pipes with KPI scorecards, country filters, and dynamic follower growth vectors.",
    technologies: ["Looker Studio", "KPI Scorecards", "Dynamic Dashboards", "Follower Growth Map"],
    filePath: "https://datastudio.google.com/reporting/e79ffb07-f1ba-4c02-a38c-bdaf0753279c",
    readTime: "4 min read",
    status: "Live Release",
    colorScheme: {
      accent: "from-rose-500 to-pink-600",
      border: "border-rose-500/20",
      glow: "rgba(244,63,94,0.15)",
      bg: "bg-rose-950/10",
      text: "text-rose-400",
      spine: "from-rose-950/80 to-rose-900/40"
    },
    metadataCode: "LOOKER_BI_EXHIBITION"
  }
];

interface DocumentCardProps {
  report: Report;
  onHoverChange?: (hovered: boolean) => void;
  onVisit?: () => void;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ 
  report, 
  onHoverChange,
  onVisit 
}) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shineX, setShineX] = useState(50);
  const [shineY, setShineY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  const handleOpenPdf = () => {
    if (onVisit) onVisit();
    window.open(report.filePath, "_blank", "noopener,noreferrer");
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert to percentages
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    setShineX(px);
    setShineY(py);

    // Limit tilt ranges: -8deg to +8deg
    const rx = ((y / rect.height) - 0.5) * -12;
    const ry = ((x / rect.width) - 0.5) * 12;
    setRotateX(rx);
    setRotateY(ry);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (onHoverChange) onHoverChange(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    if (onHoverChange) onHoverChange(false);
  };

  return (
    <div 
      className="relative flex items-center select-none"
      style={{ perspective: 1000 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Vinyl Disc sliding out from behind on hover */}
      <motion.div
        className="absolute right-0 w-52 h-52 rounded-full shadow-2xl flex items-center justify-center border border-white/10 cursor-pointer pointer-events-none"
        style={{
          zIndex: isHovered ? 5 : -1,
          background: "radial-gradient(circle, #222 15%, #050505 16%, #121214 24%, #080808 25%, #18181a 35%, #050505 36%, #1a1a1c 45%, #0a0a0c 46%, #222 55%, #111113 56%, #28282b 70%)"
        }}
        animate={{
          x: isHovered ? "45%" : "0%",
          rotate: isHovered ? 360 : 0,
        }}
        transition={{
          x: { type: "spring", stiffness: 90, damping: 14 },
          rotate: { repeat: Infinity, duration: 5, ease: "linear" }
        }}
        onClick={handleOpenPdf}
      >
        {/* Record Grooves design */}
        <div className="absolute inset-4 rounded-full border border-white/[0.01]" />
        <div className="absolute inset-8 rounded-full border border-white/[0.02]" />
        <div className="absolute inset-12 rounded-full border border-white/[0.03]" />
        <div className="absolute inset-16 rounded-full border border-white/[0.04]" />

        {/* Center colorful record label sticker */}
        <div className={`w-16 h-16 rounded-full bg-gradient-to-tr ${report.colorScheme.accent} p-1 border-4 border-[#0d0d0f] flex flex-col items-center justify-center text-center relative`}>
          <span className="text-[5px] font-mono tracking-widest text-white/80 font-bold block leading-none">
            {report.dayNumber}
          </span>
          {/* Spindle hole */}
          <div className="w-3.5 h-3.5 rounded-full bg-black border border-white/20 shadow-inner mt-1.5 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-white/40" />
          </div>
        </div>
      </motion.div>

      {/* Main Sleeve Card Frame */}
      <motion.div
        onClick={handleOpenPdf}
        onMouseMove={handleMouseMove}
        className={`group rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md p-5 cursor-pointer relative overflow-hidden flex flex-col justify-between transition-all duration-300 h-full w-full z-10 shadow-[0_15px_30px_rgba(0,0,0,0.7)]`}
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
          boxShadow: isHovered 
            ? `0 25px 50px rgba(0, 0, 0, 0.8), 0 0 35px ${report.colorScheme.glow}` 
            : "0 15px 30px rgba(0,0,0,0.7)"
        }}
        id={`publication-card-${report.id}`}
      >
        {/* Holographic Shiny Gradient Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 mix-blend-color-dodge"
          style={{
            background: `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255, 255, 255, 0.18) 0%, rgba(168, 85, 247, 0.1) 40%, transparent 70%)`
          }}
        />

        {/* Subtle Stage spotlight follow filter overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-45 transition-opacity duration-500 z-0"
          style={{
            background: `radial-gradient(circle at ${shineX}% ${shineY}%, ${report.colorScheme.glow.replace("0.15", "0.25")} 0%, transparent 60%)`
          }}
        />

        {/* Soft Ambient Inner Glow */}
        <div className={`absolute -right-20 -top-20 w-44 h-44 rounded-full bg-gradient-to-br ${report.colorScheme.accent} opacity-[0.03] blur-3xl group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />

        {/* Top Row: File Badge and Reading Time */}
        <div className="flex items-center justify-between mb-5 z-10">
          <span className={`text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 font-semibold flex items-center gap-1 text-white/60`}>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" /> PREMIUM ALBUM SLEEVE
          </span>
          <div className="flex items-center gap-1 text-[10px] font-mono text-white/40">
            <Clock className="w-3 h-3" />
            <span>{report.readTime}</span>
          </div>
        </div>

        {/* Document Cover Preview Block */}
        <div className="w-full h-64 bg-[#050507] rounded-xl border border-white/5 relative overflow-hidden flex shadow-inner mb-6 select-none group-hover:border-white/10 transition-colors">
          {/* Binder crease / Spine depth simulator */}
          <div className={`w-3.5 h-full bg-gradient-to-r ${report.colorScheme.spine} border-r border-black/40 z-20 shrink-0 shadow-[2px_0_5px_rgba(0,0,0,0.5)]`} />
          
          {/* Cover background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] opacity-40 z-0" />
          
          {/* Visual geometric accent inside cover */}
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gradient-to-tr ${report.colorScheme.accent} opacity-5 blur-2xl group-hover:opacity-15 transition-opacity duration-500`} />

          {/* Cover Content Elements */}
          <div className="flex-1 p-5 flex flex-col justify-between relative z-10 text-left">
            {/* Header stamps */}
            <div className="flex items-start justify-between">
              <div>
                <span className={`text-[10px] font-mono tracking-widest font-bold uppercase ${report.colorScheme.text}`}>
                  {report.dayNumber}
                </span>
                <span className="text-[9px] font-mono block text-white/30 uppercase mt-0.5 tracking-wider">
                  OFFICIAL ALBUM RELEASE
                </span>
              </div>
              <FileText className={`w-6 h-6 opacity-30 group-hover:opacity-80 transition-opacity ${report.colorScheme.text}`} />
            </div>

            {/* Central title layout */}
            <div className="my-auto py-4">
              <h4 className="text-sm font-bold tracking-tight text-white uppercase leading-snug font-sans group-hover:text-purple-300 transition-colors">
                {report.title}
              </h4>
              <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest mt-1">
                {report.subtitle}
              </p>
            </div>

            {/* Cover footer metadata stamp */}
            <div className="border-t border-white/5 pt-3 flex items-center justify-between text-[8px] font-mono text-white/30">
              <span>CAT_REF: {report.metadataCode}</span>
              <span className="flex items-center gap-1 text-purple-400 font-bold">
                <Sparkles className="w-3 h-3 text-pink-400" /> TOP SPEC
              </span>
            </div>
          </div>
        </div>

        {/* Card Content & Text */}
        <div className="space-y-4 flex-1 flex flex-col justify-between z-10">
          <div className="space-y-2 text-left">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold text-white group-hover:text-purple-400 transition-colors">
                {report.title}
              </h4>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 font-semibold uppercase tracking-wider">
                {report.status}
              </span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed min-h-[50px]">
              {report.description}
            </p>
          </div>

          {/* Key Technologies Tags */}
          <div className="space-y-3 pt-3 border-t border-white/5">
            <div className="flex flex-wrap gap-1.5">
              {report.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.02] border border-white/5 text-white/40 group-hover:text-white/60 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Indicator */}
            <div className="flex items-center justify-between text-[10px] font-mono text-white/40 pt-1 group-hover:text-purple-400 transition-colors">
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" /> EXPLORE TRACK
              </span>
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


interface DocumentGalleryProps {
  onHoverChange?: (id: string | null) => void;
  onVisit?: (id: string) => void;
}

export const DocumentGallery: React.FC<DocumentGalleryProps> = ({
  onHoverChange,
  onVisit
}) => {
  return (
    <div className="space-y-12">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
        <div className="space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-blue-400 uppercase flex items-center gap-1.5">
            <Library className="w-3.5 h-3.5" /> OFFICIAL DOCUMENT GALLERY
          </span>
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
            Interactive Publications Gateway
          </h3>
          <p className="text-xs text-white/40 max-w-xl">
            Each research sprint is preserved in its native format. Click any report to read the complete publication in a dedicated high-fidelity browser tab, optimized with zoom, search, and printing features.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-white/30 border border-white/5 bg-white/[0.01] px-3.5 py-1.5 rounded-lg">
          <span>SECURED DOCUMENT ARCHIVE</span>
          <div className="w-2 h-2 rounded-full bg-[#ec4899] animate-pulse" />
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reports.map((report) => (
          <DocumentCard 
            key={report.id} 
            report={report} 
            onHoverChange={(hovered) => onHoverChange?.(hovered ? report.id : null)}
            onVisit={() => onVisit?.(report.id)}
          />
        ))}
      </div>
    </div>
  );
};

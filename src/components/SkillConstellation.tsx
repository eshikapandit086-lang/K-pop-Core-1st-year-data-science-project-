import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Terminal, Compass, TrendingUp, Layers, ArrowRight, Star } from "lucide-react";
import { SkillNode } from "../types";

const SKILL_NODES: SkillNode[] = [
  {
    name: "Spreadsheet Engineering",
    x: 20,
    y: 25,
    size: 22,
    category: "Data",
    concepts: ["Pivot Tables", "DATA_AUDIT profiling", "Freeze Panes & Filtering", "Statistical Outliers", "Spreadsheet Automation"],
    learningOutcomes: ["Learned structured tabular inspection and data profiling to audit datasets before advanced script ingestion."],
    futureGoals: ["Advanced VBA scripts and macros", "Google Apps Script automation"],
    projects: ["day1"]
  },
  {
    name: "Python Data Engineering",
    x: 45,
    y: 20,
    size: 26,
    category: "Python",
    concepts: ["Pandas DataFrames", "NumPy matrices", "CSV pipelines", "Data Cleansing", "Iterative Exploration"],
    learningOutcomes: ["Created end-to-end Python pipeline to ingest, clean, transform, rank, and export highly reliable datasets."],
    futureGoals: ["Integrate predictive ML models using Scikit-Learn", "Deploy analytics APIs"],
    projects: ["day2", "day3"]
  },
  {
    name: "SQL Social Analytics",
    x: 75,
    y: 30,
    size: 24,
    category: "SQL",
    concepts: ["Relational Algebra", "GROUP BY aggregations", "Database schemas", "LIMIT paging", "WHERE criteria filtering"],
    learningOutcomes: ["Queried massive follower tables to extract corporate agency reach, demography distributions, and statistical idol rankings."],
    futureGoals: ["Complex window functions", "Query plan optimizations", "Nested common table expressions (CTEs)"],
    projects: ["day4"]
  },
  {
    name: "Graph Theory Networks",
    x: 35,
    y: 50,
    size: 24,
    category: "Core",
    concepts: ["NetworkX modeling", "Nodes & Edges structure", "Degree Centrality", "Spring Layout positioning", "Connectivity analytics"],
    learningOutcomes: ["Modeled relational agency connections visually using Python, translating real-world networks into mathematical network representations."],
    futureGoals: ["Social Network Analysis algorithms", "Community detection (Louvain community profiling)"],
    projects: ["day3"]
  },
  {
    name: "Looker Studio BI",
    x: 65,
    y: 55,
    size: 25,
    category: "Business Intelligence",
    concepts: ["Looker Studio templates", "KPI scorecards", "Dynamic dashboard filters", "High-contrast visual design", "Stakeholder reporting"],
    learningOutcomes: ["Transformed static analytical insights into fully functional, interactive business intelligence control panels."],
    futureGoals: ["Real-time stream dash connections (Grafana, Tableau automation, custom D3 panels)"],
    projects: ["dashboard"]
  },
  {
    name: "Data Visualization",
    x: 50,
    y: 75,
    size: 23,
    category: "Business Intelligence",
    concepts: ["Matplotlib charts", "Seaborn distributions", "Pivot chart distributions", "Interactive SVG structures", "Typography and hierarchy"],
    learningOutcomes: ["Designed custom charts selecting optimal palettes and clean layouts over robotic default configurations."],
    futureGoals: ["Custom interactive D3.js micro-visualizations"],
    projects: ["day1", "day2", "day3", "day4", "dashboard"]
  },
  {
    name: "SEO & Growth Analytics",
    x: 18,
    y: 65,
    size: 20,
    category: "Data",
    concepts: ["Keyword intent mapping", "Organic search indexing", "Audience retention analysis", "Core Web Vitals tracking"],
    learningOutcomes: ["Audited web traffic structures and engagement loops to align content with real-world organic audience behavior."],
    futureGoals: ["Automated SEO scrapers", "Programmatic schema injections", "Rank tracking engines"],
    projects: ["dashboard"]
  },
  {
    name: "Narrative Case Studies",
    x: 82,
    y: 70,
    size: 21,
    category: "Core",
    concepts: ["Editorial copy writing", "Curiosity-driven narrative structure", "Technical reporting", "Visual presentation flow"],
    learningOutcomes: ["Learned to present analytics not as dry code blocks but as gripping, decision-making insights."],
    futureGoals: ["Publishing detailed interactive research reports on Substack and Medium"],
    projects: ["day1", "day2", "day4"]
  }
];

// Galaxy Connections
const CONNECTIONS = [
  [0, 1], // Excel -> Python
  [1, 2], // Python -> SQL
  [1, 3], // Python -> Graph Theory
  [3, 4], // Graph Theory -> Looker BI
  [2, 4], // SQL -> Looker BI
  [4, 5], // Looker BI -> Visualization
  [3, 5], // Graph Theory -> Visualization
  [0, 6], // Excel -> SEO
  [6, 5], // SEO -> Visualization
  [2, 7], // SQL -> Case Studies
  [4, 7]  // Looker BI -> Case Studies
];

interface SkillConstellationProps {
  onSelectProject: (id: string) => void;
}

export const SkillConstellation: React.FC<SkillConstellationProps> = ({ onSelectProject }) => {
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);

  const getNodeColor = (category: string) => {
    switch (category) {
      case "Data": return "rgba(16, 185, 129, 0.8)"; // Emerald
      case "Python": return "rgba(14, 165, 233, 0.8)"; // Sky Blue
      case "SQL": return "rgba(217, 70, 239, 0.8)"; // Fuchsia
      case "Business Intelligence": return "rgba(236, 72, 153, 0.8)"; // Pink
      default: return "rgba(168, 85, 247, 0.8)"; // Purple / Core
    }
  };

  const getNodeGlow = (category: string) => {
    switch (category) {
      case "Data": return "shadow-[0_0_20px_rgba(16,185,129,0.3)] border-emerald-500/40";
      case "Python": return "shadow-[0_0_20px_rgba(14,165,233,0.3)] border-sky-500/40";
      case "SQL": return "shadow-[0_0_20px_rgba(217,70,239,0.3)] border-fuchsia-500/40";
      case "Business Intelligence": return "shadow-[0_0_20px_rgba(236,72,153,0.3)] border-pink-500/40";
      default: return "shadow-[0_0_20px_rgba(168,85,247,0.3)] border-purple-500/40";
    }
  };

  return (
    <div className="w-full relative" id="skill-constellation-section">
      <div className="absolute inset-0 bg-neutral-950/10 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Interactive Galaxy Map Panel */}
        <div className="col-span-1 lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-2xl p-6 relative overflow-hidden h-[420px] md:h-[520px] shadow-2xl flex flex-col justify-between backdrop-blur-md">
          
          {/* Header Indicators */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Active Neural Galaxy Map</span>
            </div>
            <span className="text-[10px] font-mono text-white/30">CLICK STAR TO PROFILE NODE</span>
          </div>

          {/* Core Star Map Visualizer */}
          <div className="flex-1 relative mt-4">
            
            {/* SVG Connecting Network Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: "drop-shadow(0px 0px 4px rgba(59, 130, 246, 0.15))" }}>
              {CONNECTIONS.map(([srcIdx, destIdx], idx) => {
                const src = SKILL_NODES[srcIdx];
                const dest = SKILL_NODES[destIdx];
                const isHighlighted = (selectedNode && (selectedNode.name === src.name || selectedNode.name === dest.name)) || 
                                      (hoveredNode && (hoveredNode.name === src.name || hoveredNode.name === dest.name));
                return (
                  <motion.line
                    key={idx}
                    x1={`${src.x}%`}
                    y1={`${src.y}%`}
                    x2={`${dest.x}%`}
                    y2={`${dest.y}%`}
                    stroke={isHighlighted ? "rgba(59, 130, 246, 0.45)" : "rgba(255, 255, 255, 0.04)"}
                    strokeWidth={isHighlighted ? "1.5" : "0.75"}
                    initial={{ strokeDasharray: "4 4", strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: isHighlighted ? -20 : 0 }}
                    transition={{ ease: "linear", duration: 10, repeat: Infinity }}
                  />
                );
              })}
            </svg>

            {/* Render stars (nodes) */}
            {SKILL_NODES.map((node, idx) => {
              const isSelected = selectedNode?.name === node.name;
              const isHovered = hoveredNode?.name === node.name;
              
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedNode(isSelected ? null : node)}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="absolute group focus:outline-none cursor-pointer transition-all duration-300"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: `translate(-50%, -50%) scale(${isSelected ? 1.15 : isHovered ? 1.08 : 1})`,
                    zIndex: isSelected ? 30 : 20
                  }}
                >
                  {/* Glowing halo */}
                  <div className={`absolute inset-0 rounded-full transition-all duration-500 scale-[2.2] blur-[15px] ${
                    isSelected ? "opacity-40" : "opacity-0 group-hover:opacity-20"
                  }`} 
                  style={{ backgroundColor: getNodeColor(node.category) }} 
                  />

                  {/* Core Star Orb */}
                  <div className={`relative flex items-center justify-center rounded-full border bg-black transition-all ${
                    getNodeGlow(node.category)
                  }`}
                  style={{ 
                    width: `${node.size}px`, 
                    height: `${node.size}px`,
                    borderColor: isSelected ? "#fff" : "rgba(255,255,255,0.08)"
                  }}>
                    {/* Tiny glowing dot center */}
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getNodeColor(node.category) }} />
                  </div>

                  {/* Star Label Label */}
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className={`text-[10px] font-mono tracking-wide px-2 py-0.5 rounded-md border backdrop-blur-md transition-all ${
                      isSelected 
                        ? "bg-purple-950/40 text-white border-purple-500/40 font-semibold" 
                        : "bg-black/80 text-white/60 border-white/5 group-hover:text-white group-hover:border-white/10"
                    }`}>
                      {node.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Category Legend Map Footer */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/5 pt-4 text-[9px] font-mono text-white/40">
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Spreadsheet</div>
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-sky-500" /> Python Dev</div>
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" /> SQL Queries</div>
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-pink-500" /> Looker BI</div>
            <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Core Maths</div>
          </div>

        </div>

        {/* Dynamic Detail Constellation Side Panel Card */}
        <div className="col-span-1 lg:col-span-5 h-full">
          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                key={selectedNode.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 shadow-2xl h-full flex flex-col justify-between backdrop-blur-md"
              >
                <div className="space-y-5">
                  {/* Category Pill Tag */}
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-white/30">Mastered Concept Profile</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono border border-white/10 bg-black/40 text-blue-400">
                      {selectedNode.category.toUpperCase()} ENG
                    </span>
                  </div>

                  {/* Constellation Title */}
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white flex items-center gap-2">
                      <Star className="w-5 h-5 text-blue-400 shrink-0" /> {selectedNode.name}
                    </h3>
                    <p className="text-xs text-white/50 mt-1.5">
                      Mastered through rigorous analytical exercises, testing academic logic in actual dataset case studies.
                    </p>
                  </div>

                  {/* Core Concepts Mastered */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1">
                      <Terminal className="w-3 h-3" /> Core Mastery Blocks
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedNode.concepts.map((concept, cIdx) => (
                        <span key={cIdx} className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/5 text-white/75">
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Learning Outcomes */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1">
                      <Compass className="w-3 h-3" /> Learning Outcomes
                    </span>
                    <p className="text-xs text-white/70 leading-relaxed bg-white/[0.01] border border-white/5 p-3 rounded-xl italic">
                      &ldquo;{selectedNode.learningOutcomes[0]}&rdquo;
                    </p>
                  </div>

                  {/* Future Goals */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> Future In-Demand Milestones
                    </span>
                    <ul className="space-y-1 text-xs text-white/50">
                      {selectedNode.futureGoals.map((goal, gIdx) => (
                        <li key={gIdx} className="flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Related Projects Linker */}
                <div className="pt-6 border-t border-white/5 mt-5">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block mb-2.5">
                    Synthesized Projects
                  </span>
                  <div className="flex flex-col gap-2">
                    {selectedNode.projects.map((projId) => {
                      const displayTitle = projId === "day1" ? "Excel Streaming Analytics" :
                                           projId === "day2" ? "Python Pandas Engineering" :
                                           projId === "day3" ? "Graph Theory Model" :
                                           projId === "day4" ? "SQL Social Media Analysis" : "Interactive Looker Studio";
                      return (
                        <button
                          key={projId}
                          onClick={() => onSelectProject(projId)}
                          className="w-full flex items-center justify-between p-3 rounded-xl border border-white/5 bg-black/20 hover:bg-white/[0.02] hover:border-blue-500/20 transition-all text-left group"
                        >
                          <div className="flex items-center gap-2">
                            <Layers className="w-3.5 h-3.5 text-white/40 group-hover:text-blue-400" />
                            <span className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors">{displayTitle}</span>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-white group-hover:translate-x-1 transition-all" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 shadow-2xl h-full flex flex-col justify-center items-center text-center text-white/40 space-y-3 min-h-[300px] backdrop-blur-md">
                <div className="w-12 h-12 rounded-full border border-white/5 bg-white/[0.01] flex items-center justify-center text-white/40">
                  <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white/80">Constellation Decrypted</h4>
                  <p className="text-xs text-white/40 mt-1 max-w-[250px] mx-auto">
                    Click any star in the galaxy neural map to analyze masteries, learning outcomes, and case studies.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

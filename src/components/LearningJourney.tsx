import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronDown, ChevronUp, Calendar, ArrowRight, Zap, Target, Award, ArrowUpRight
} from "lucide-react";

interface Milestone {
  id: string;
  day: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  date: string;
  concepts: string[];
  growthInsight: string;
  icon: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "day1",
    day: "DAY 1",
    title: "Advanced Excel Data Pipeline Setup",
    shortDesc: "Audited and structured raw Spotify and YouTube K-pop datasets with DATA_AUDIT systems.",
    longDesc: "Acquired real-world experience cleaning tabular inputs. Developed systemic freeze guidelines, removed noise variables, executed metadata audits for empty values, and mapped distribution patterns via multi-artist pivot arrays.",
    date: "June 2026",
    concepts: ["Data Profiling", "Outlier Removal", "DATA_AUDIT sheet", "Pivot Tables"],
    growthInsight: "Ensuring clean foundations is 90% of analytics work. I learned that data is dirty and auditing must precede aggregation.",
    icon: "📊"
  },
  {
    id: "day2",
    day: "DAY 2",
    title: "Python Data Wrangling & Feature Design",
    shortDesc: "Built an end-to-end Pandas script to ingest, profile, engineer and output music records.",
    longDesc: "Engineered a custom engagement_score feature summing streaming and video views, then grouped stats by country and platform. Designed Matplotlib visualizations to export machine-ready clean analytics CSVs.",
    date: "June 2026",
    concepts: ["Pandas DataFrames", "Feature Engineering", "Null Ingestion", "Matplotlib Profiles"],
    growthInsight: "Python streamlines and automates. Creating the engagement metric proved that raw metrics only become smart when combined thoughtfully.",
    icon: "🐍"
  },
  {
    id: "day3",
    day: "DAY 3",
    title: "Graph Theory Connections Network Map",
    shortDesc: "Represented agency and artist partnerships as logical networks using NetworkX.",
    longDesc: "Mapped abstract real-world partnerships into structured mathematical graphs. Adjusted node spring dimensions, colored indices by connectivity ranks, and rendered layouts to discover core structural hubs.",
    date: "June 2026",
    concepts: ["Graph Topology", "Degree Centrality", "NetworkX Model", "Spring Layouts"],
    growthInsight: "Connected systems reveal insights that columnar rows hide. Visualizing connections mathematically unlocks structural cluster power.",
    icon: "🕸️"
  },
  {
    id: "day4",
    day: "DAY 4",
    title: "SQL Instagram Audience Analytics",
    shortDesc: "Queried massive follower registers to map agency shares and top-performing demographic profiles.",
    longDesc: "Applied SQLite Online sandboxes to compose aggregations, where filters, and conditional counts. Calculated total and average corporate followings, ranking major entertainment labels and idol demographics.",
    date: "June 2026",
    concepts: ["SQLite online sandboxes", "Relational database concepts", "GROUP BY Aggregates", "WHERE filters"],
    growthInsight: "Structured queries retrieve insights from massive files instantly. Group aggregations are the core of marketing demography parsing.",
    icon: "🗄️"
  },
  {
    id: "dashboard",
    day: "BI STEP",
    title: "Interactive Analytics BI Dashboard",
    shortDesc: "Engineered Looker Studio charts transforming dry tabular records into interactive KPI panels.",
    longDesc: "Unified Excel audits, Python outputs, and SQL demography metrics into an interactive business intelligence portal. Provided stakeholders with dynamic filtering and scorecards for clear storytelling.",
    date: "June 2026",
    concepts: ["BI Scorecards", "Dashboard Visuals", "Dynamic Filter Maps", "Stakeholder UX"],
    growthInsight: "Analytics must be actionable. BI portals bridge the gap, translating mathematical models into intuitive business narratives.",
    icon: "💻"
  }
];

export const LearningJourney: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>("day1");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full relative py-6" id="learning-journey-timeline">
      {/* Visual background timeline line trace */}
      <div className="absolute left-6 md:left-12 top-10 bottom-10 w-[1px] bg-gradient-to-b from-purple-500/30 via-neutral-800 to-transparent pointer-events-none" />

      <div className="space-y-6">
        {MILESTONES.map((milestone) => {
          const isExpanded = expandedId === milestone.id;

          return (
            <div 
              key={milestone.id}
              className="relative pl-12 md:pl-24 group"
            >
              {/* Chronological Dot Indicator Node */}
              <button
                onClick={() => toggleExpand(milestone.id)}
                className={`absolute left-3.5 md:left-9.5 top-2 w-5 h-5 rounded-full border bg-[#050505] flex items-center justify-center transition-all cursor-pointer z-10 ${
                  isExpanded 
                    ? "border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.4)] scale-110" 
                    : "border-white/10 group-hover:border-white/30 group-hover:scale-105"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  isExpanded ? "bg-blue-400" : "bg-white/20 group-hover:bg-white/40"
                }`} />
              </button>

              {/* Chronicle Card Frame */}
              <div 
                className={`glass-card rounded-2xl border transition-all duration-300 ${
                  isExpanded 
                    ? "border-white/15 bg-white/[0.04] p-6 shadow-2xl" 
                    : "border-white/5 p-4 hover:border-white/15 hover:bg-white/[0.01] cursor-pointer"
                }`}
                onClick={() => {
                  if (!isExpanded) toggleExpand(milestone.id);
                }}
              >
                {/* Header Row */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl shrink-0">{milestone.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-blue-400 font-bold tracking-widest uppercase">
                          {milestone.day}
                        </span>
                        <span className="text-[9px] font-mono text-white/40 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {milestone.date}
                        </span>
                      </div>
                      <h4 className="text-sm md:text-base font-semibold text-white mt-0.5">
                        {milestone.title}
                      </h4>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(milestone.id);
                    }}
                    className="p-1 rounded-lg border border-white/10 bg-black/40 text-white/60 hover:text-white transition-colors cursor-pointer"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {/* Always visible description */}
                <p className="text-xs text-white/50 leading-relaxed mt-2 pl-0 md:pl-8">
                  {milestone.shortDesc}
                </p>

                {/* Expandable Case Narrative Panel */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5 mt-5 border-t border-white/10 space-y-4 pl-0 md:pl-8">
                        
                        {/* Narrative */}
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5 text-blue-400" /> Deliverables Overview
                          </span>
                          <p className="text-xs text-white/70 leading-relaxed">
                            {milestone.longDesc}
                          </p>
                        </div>

                        {/* Mastered concepts tags */}
                        <div className="space-y-1.5">
                          <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1.5">
                            <Target className="w-3.5 h-3.5 text-blue-400" /> Skill Acquisition
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {milestone.concepts.map((concept, cIdx) => (
                              <span key={cIdx} className="text-[10px] px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/5 text-white/60 font-mono">
                                {concept}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Growth and Storytelling reflection */}
                        <div className="bg-black/40 p-4 border border-white/5 rounded-xl space-y-1">
                          <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-purple-400" /> Synthesis Reflection
                          </span>
                          <p className="text-xs text-white/70 leading-relaxed italic">
                            &ldquo;{milestone.growthInsight}&rdquo;
                          </p>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

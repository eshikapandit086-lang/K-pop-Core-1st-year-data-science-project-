import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, BookOpen, Terminal, Cpu, Layers, Compass, ArrowDown, Mail, 
  Linkedin, Github, ExternalLink, Calendar, CheckCircle, ChevronRight, Star, GraduationCap,
  Download, Database, LineChart, Table, GitBranch, Share2, Target
} from "lucide-react";
import projectsData from "./projects.json";
import { Project } from "./types";
import { SkillConstellation } from "./components/SkillConstellation";
import { LearningJourney } from "./components/LearningJourney";
import { DocumentGallery, DocumentCard, reports } from "./components/DocumentGallery";

// K-pop Interactive Components
import { MusicExperience } from "./components/MusicExperience";
import { FloatingVinyl, DriftingAlbumCovers } from "./components/HeroAnimations";
import { NeonStageLighting } from "./components/NeonStageLighting";
import { ConcertSpotlight } from "./components/ConcertSpotlight";

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // Track hovered state and visited status of projects for synchronized K-pop interactions
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [visitedProjects, setVisitedProjects] = useState<Set<string>>(new Set<string>());

  const handleMarkVisited = (id: string) => {
    if (id === "reset_flag") {
      setVisitedProjects(new Set<string>());
    } else {
      setVisitedProjects((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    }
  };

  useEffect(() => {
    setProjects(projectsData as Project[]);

    // Parallax mouse tracking for ambient backdrop glows
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Intersection Observer Scroll Spy to automatically track active sections and add them to visited list
  useEffect(() => {
    const sections = ["home", "journey", "gallery", "day1", "day2", "day3", "day4", "dashboard", "objective"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          
          // If entering an exhibition project section, mark as visited
          const projectSectionIds = ["day1", "day2", "day3", "day4", "dashboard"];
          if (projectSectionIds.includes(entry.target.id)) {
            handleMarkVisited(entry.target.id);
          }
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleScrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // Also mark visited immediately if it matches a project
    const projectSectionIds = ["day1", "day2", "day3", "day4", "dashboard"];
    if (projectSectionIds.includes(id)) {
      handleMarkVisited(id);
    }
  };

  // Find individual projects for readers
  const day1Proj = projects.find(p => p.id === "day1");
  const day2Proj = projects.find(p => p.id === "day2");
  const day3Proj = projects.find(p => p.id === "day3");
  const day4Proj = projects.find(p => p.id === "day4");
  const dashboardProj = projects.find(p => p.id === "dashboard");

  const day1Report = reports.find(r => r.id === "day1");
  const day2Report = reports.find(r => r.id === "day2");
  const day3Report = reports.find(r => r.id === "day3");
  const day4Report = reports.find(r => r.id === "day4");
  const dashboardReport = reports.find(r => r.id === "dashboard");

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans relative overflow-x-hidden glow-grid">
      
      {/* K-pop Neon Stage Lighting */}
      <NeonStageLighting />

      {/* Cinematic Ambient Atmosphere Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900/20 blur-[130px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-indigo-900/15 blur-[100px] rounded-full pointer-events-none z-0"></div>

      {/* Moving interactive vector stars */}
      <motion.div 
        className="absolute top-[15%] left-[20%] w-[300px] h-[300px] rounded-full bg-blue-900/10 blur-[80px] pointer-events-none z-0"
        animate={{
          x: mousePos.x,
          y: mousePos.y
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.8 }}
      />
      <motion.div 
        className="absolute top-[60%] right-[10%] w-[400px] h-[400px] rounded-full bg-purple-900/10 blur-[100px] pointer-events-none z-0"
        animate={{
          x: -mousePos.x,
          y: -mousePos.y
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.8 }}
      />

      {/* Header Bar */}
      <header className="border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-45 px-6 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo identity */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-sm shadow-lg shadow-blue-500/20 italic text-white">
              KC
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-white uppercase block">k-pop core</span>
              <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Data Analytics Case Exhibition // v1.2</span>
            </div>
          </div>

          {/* Minimalist Navigation containing EXACTLY the requested items */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] uppercase tracking-widest text-white/50 font-medium">
            <button 
              onClick={() => handleScrollTo("home")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "home" ? "text-blue-400 font-semibold" : ""}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleScrollTo("journey")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "journey" ? "text-blue-400 font-semibold" : ""}`}
            >
              Learning Journey
            </button>
            <button 
              onClick={() => handleScrollTo("day1")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "day1" ? "text-blue-400 font-semibold" : ""}`}
            >
              Day 1
            </button>
            <button 
              onClick={() => handleScrollTo("day2")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "day2" ? "text-blue-400 font-semibold" : ""}`}
            >
              Day 2
            </button>
            <button 
              onClick={() => handleScrollTo("day3")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "day3" ? "text-blue-400 font-semibold" : ""}`}
            >
              Day 3
            </button>
            <button 
              onClick={() => handleScrollTo("day4")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "day4" ? "text-blue-400 font-semibold" : ""}`}
            >
              Day 4
            </button>
            <button 
              onClick={() => handleScrollTo("dashboard")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "dashboard" ? "text-blue-400 font-semibold" : ""}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => handleScrollTo("objective")} 
              className={`hover:text-white transition-colors cursor-pointer ${activeSection === "objective" ? "text-blue-400 font-semibold" : ""}`}
            >
              Project Objective
            </button>
          </nav>

          {/* Quick link button */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleScrollTo("objective")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-[10px] font-mono text-white/70 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/[0.01] transition-all cursor-pointer"
            >
              <Target className="w-3.5 h-3.5 text-purple-400" />
              <span>OBJECTIVE</span>
            </button>
          </div>

        </div>
      </header>

      {/* SECTION 1: HOME */}
      <section className="relative min-h-[90vh] flex items-center px-4 py-16 md:py-24 overflow-hidden" id="home">
        
        {/* Drifting Album Covers Backdrop */}
        <DriftingAlbumCovers />

        {/* Floating Code Card Illustration */}
        <div className="absolute right-[5%] lg:right-[8%] top-[20%] w-[420px] h-[260px] hidden lg:block pointer-events-none rotate-[3deg] transition-all z-10">
          <div className="glass-card rounded-2xl p-6 border border-white/10 w-full h-full shadow-[0_30px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl bg-white/[0.01]">
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
              <span className="text-[9px] font-mono text-white/40">DATA_SET // SPOTIFY_YT_KPOP</span>
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </div>
            <div className="space-y-3">
              <div className="h-4 w-1/3 bg-white/[0.04] rounded-md border border-white/5" />
              <div className="h-3 w-3/4 bg-white/[0.02] rounded-md" />
              <div className="h-3 w-5/6 bg-white/[0.02] rounded-md" />
              <div className="pt-3 flex flex-wrap gap-2">
                <span className="text-[10px] font-mono text-blue-400 bg-blue-950/20 px-2 py-0.5 rounded border border-blue-900/30">PANDAS_READY: TRUE</span>
                <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/20 px-2 py-0.5 rounded border border-indigo-900/30">GRAPH_THEORY</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/30">LOOKER_BI</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-950/10 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-300 font-semibold">
                Entertainment & Fan Demographics Analytics Project
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-light leading-[1.05] tracking-tight text-white">
                k-pop <br />
                <span className="italic font-serif text-blue-400">core.</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-2xl font-light">
                An interactive digital exhibition documenting how first-year Data Analytics concepts were transformed into practical analytical research stages.
              </p>
            </div>

            {/* Narrative Overview of Project Goal */}
            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl max-w-2xl space-y-3 backdrop-blur-md">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-400" /> Project Objective
              </h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Rather than treating analytical models as sterile, static equations, <strong>k-pop core</strong> deconstructs raw platform metrics (Spotify, YouTube, Instagram) and bridges them with advanced marketing feature engineering, network mathematics, relational schemas, and visual BI frameworks. Explore the digital stages below to witness the unified story from start to finish.
              </p>
            </div>

            {/* Quick CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={() => handleScrollTo("journey")}
                className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-blue-400 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300 cursor-pointer"
              >
                Inspect Journey Map
              </button>
              <button 
                onClick={() => handleScrollTo("day1")}
                className="px-8 py-3 border border-white/20 text-white text-xs font-bold uppercase tracking-widest rounded-full backdrop-blur-md hover:bg-white/5 transition-colors duration-300 cursor-pointer"
              >
                Read Stage 1 Report
              </button>
            </div>

            {/* Analytics pipeline quick stats */}
            <div className="grid grid-cols-3 gap-4 max-w-md pt-8 border-t border-white/5">
              <div>
                <span className="text-2xl md:text-3xl font-bold text-white block">5</span>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Active Stages</span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-bold text-white block">400k+</span>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Records Evaluated</span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-bold text-white block">100%</span>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Digital Fidelity</span>
              </div>
            </div>

          </div>

          {/* Floating Vinyl Record */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <FloatingVinyl />
          </div>

        </div>
      </section>

      {/* SECTION 2: LEARNING JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-white/5" id="journey">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-mono text-blue-400 uppercase tracking-widest">
              <Calendar className="w-4 h-4 animate-pulse" /> Unified Timeline Map
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              The Analytical Journey
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Explore the chronological sprint sequence, capturing the progression from manual Excel auditing to database SQLite queries, Graph Theory relationships, and Looker Studio BI visual reports. Click on milestones to expand reflections.
            </p>
          </div>

          <div className="lg:col-span-8">
            <LearningJourney />
          </div>
        </div>

        {/* Skill network constellation embedded directly inside the journey section */}
        <div className="pt-16 border-t border-white/5">
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-2 text-[10px] font-mono text-blue-400 uppercase tracking-widest">
              <Compass className="w-4 h-4 animate-spin-slow" /> Conceptual Framework Connection Map
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Interactive Concept Galaxy
            </h3>
            <p className="text-xs text-white/50 max-w-xl">
              Interact with the active neural network below. Select individual stars to analyze specific mastery concepts, logical outcomes, and how mathematical branches bridge together.
            </p>
          </div>

          <SkillConstellation onSelectProject={(id) => handleScrollTo(id)} />
        </div>
      </section>

      {/* SECTION: DOCUMENT EXHIBITION GALLERY */}
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-white/5" id="gallery">
        <DocumentGallery 
          onHoverChange={(id) => setHoveredCardId(id)}
          onVisit={(id) => handleMarkVisited(id)}
        />
      </section>

      {/* SECTION 3: DAY 1 */}
      <section className="relative max-w-7xl mx-auto px-4 py-20 border-t border-white/5 overflow-hidden" id="day1">
        
        {/* Soft Concert Spotlight */}
        <ConcertSpotlight isActive={activeSection === "day1"} color="rgba(16,185,129,0.18)" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8 relative z-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/30 border border-emerald-900/30 text-[10px] font-mono text-emerald-400 uppercase">
              MILESTONE 01 // DATA AUDIT
            </div>
            <h2 className="text-3xl font-semibold text-white tracking-tight">
              Day 1: Advanced Excel Engineering
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Before programming, reliable spreadsheets are key. Day 1 transformed raw K-pop streaming rows from Spotify and YouTube into structured files. This stage engineered comprehensive auditing, outlier treatment, and pivot-table averages to validate integrity.
            </p>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block">Core Deliverables</span>
              <ul className="text-xs text-white/60 space-y-1.5">
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-emerald-400" /> XLSX Conversion & Panes Freeze</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-emerald-400" /> Meticulous DATA_AUDIT protocols</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-emerald-400" /> Outlier isolation & Pivot aggregations</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 flex justify-center lg:justify-start">
            <div className="w-full max-w-md">
              <div className="text-xs text-white/30 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" /> Premium Cover & Interactive Preview
              </div>
              {day1Report ? (
                <DocumentCard 
                  report={day1Report} 
                  onHoverChange={(hovered) => setHoveredCardId(hovered ? "day1" : null)}
                  onVisit={() => handleMarkVisited("day1")}
                />
              ) : (
                <div className="h-96 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-center text-white/40 font-mono text-xs">
                  LOADING PREVIEW...
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: DAY 2 */}
      <section className="relative max-w-7xl mx-auto px-4 py-20 border-t border-white/5 overflow-hidden" id="day2">
        
        {/* Soft Concert Spotlight */}
        <ConcertSpotlight isActive={activeSection === "day2"} color="rgba(59,130,246,0.18)" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8 relative z-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-950/30 border border-sky-900/30 text-[10px] font-mono text-sky-400 uppercase">
              MILESTONE 02 // WRANGLING
            </div>
            <h2 className="text-3xl font-semibold text-white tracking-tight">
              Day 2: Python Data Wrangling
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              We then migrated from sheets to Python. This stage recruited NumPy and Pandas, engineering data loaders, cleaning functions, and feature variables like the country 'Fandom Loyalty Score'.
            </p>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block">Core Deliverables</span>
              <ul className="text-xs text-white/60 space-y-1.5">
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-sky-400" /> Tabular pandas csv loader</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-sky-400" /> Country-level loyalty variables</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-sky-400" /> Matplotlib distribution scatter plots</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 flex justify-center lg:justify-start">
            <div className="w-full max-w-md">
              <div className="text-xs text-white/30 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-sky-400" /> Premium Cover & Interactive Preview
              </div>
              {day2Report ? (
                <DocumentCard 
                  report={day2Report} 
                  onHoverChange={(hovered) => setHoveredCardId(hovered ? "day2" : null)}
                  onVisit={() => handleMarkVisited("day2")}
                />
              ) : (
                <div className="h-96 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-center text-white/40 font-mono text-xs">
                  LOADING PREVIEW...
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: DAY 3 */}
      <section className="relative max-w-7xl mx-auto px-4 py-20 border-t border-white/5 overflow-hidden" id="day3">
        
        {/* Soft Concert Spotlight */}
        <ConcertSpotlight isActive={activeSection === "day3"} color="rgba(168,85,247,0.18)" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8 relative z-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/30 border border-purple-900/30 text-[10px] font-mono text-purple-400 uppercase">
              MILESTONE 03 // MATHEMATICS
            </div>
            <h2 className="text-3xl font-semibold text-white tracking-tight">
              Day 3: Graph Theory & Modeling
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Modeling complex corporate ecosystems requires graph systems. Day 3 deployed NetworkX to model multi-artist and brand ecosystems. We visualized degree connectivity with spring-directed force arrays.
            </p>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block">Core Deliverables</span>
              <ul className="text-xs text-white/60 space-y-1.5">
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-purple-400" /> Node & Edge network construction</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-purple-400" /> Spring layout spatial customization</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-purple-400" /> Topological connectivity analytics</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 flex justify-center lg:justify-start">
            <div className="w-full max-w-md">
              <div className="text-xs text-white/30 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400" /> Premium Cover & Interactive Preview
              </div>
              {day3Report ? (
                <DocumentCard 
                  report={day3Report} 
                  onHoverChange={(hovered) => setHoveredCardId(hovered ? "day3" : null)}
                  onVisit={() => handleMarkVisited("day3")}
                />
              ) : (
                <div className="h-96 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-center text-white/40 font-mono text-xs">
                  LOADING PREVIEW...
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DAY 4 */}
      <section className="relative max-w-7xl mx-auto px-4 py-20 border-t border-white/5 overflow-hidden" id="day4">
        
        {/* Soft Concert Spotlight */}
        <ConcertSpotlight isActive={activeSection === "day4"} color="rgba(217,70,239,0.18)" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8 relative z-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-fuchsia-950/30 border border-fuchsia-900/30 text-[10px] font-mono text-fuchsia-400 uppercase">
              MILESTONE 04 // DATABASE
            </div>
            <h2 className="text-3xl font-semibold text-white tracking-tight">
              Day 4: SQLite Database Querying
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Aggregating deep structural logs is best handled with SQL. This stage queried K-pop Instagram datasets using SQLite Online, ranking top idols and calculating corporate audience reach across agencies.
            </p>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block">Core Deliverables</span>
              <ul className="text-xs text-white/60 space-y-1.5">
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-fuchsia-400" /> SQLite table schema loading</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-fuchsia-400" /> SELECT / GROUP BY corporate counts</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-fuchsia-400" /> Demographic sorting & filters</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 flex justify-center lg:justify-start">
            <div className="w-full max-w-md">
              <div className="text-xs text-white/30 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-fuchsia-400" /> Premium Cover & Interactive Preview
              </div>
              {day4Report ? (
                <DocumentCard 
                  report={day4Report} 
                  onHoverChange={(hovered) => setHoveredCardId(hovered ? "day4" : null)}
                  onVisit={() => handleMarkVisited("day4")}
                />
              ) : (
                <div className="h-96 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-center text-white/40 font-mono text-xs">
                  LOADING PREVIEW...
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: DASHBOARD */}
      <section className="relative max-w-7xl mx-auto px-4 py-20 border-t border-white/5 overflow-hidden" id="dashboard">
        
        {/* Soft Concert Spotlight */}
        <ConcertSpotlight isActive={activeSection === "dashboard"} color="rgba(244,63,94,0.18)" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8 relative z-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-950/30 border border-rose-900/30 text-[10px] font-mono text-rose-400 uppercase">
              MILESTONE 05 // VISUAL BI
            </div>
            <h2 className="text-3xl font-semibold text-white tracking-tight">
              Dashboard: Looker Studio BI
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Visual storytelling bridges mathematical findings with stakeholders. Day 5 synthesized results from previous steps into a dark Looker Studio BI panel with live dynamic filters.
            </p>
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block">Core Deliverables</span>
              <ul className="text-xs text-white/60 space-y-1.5">
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-rose-400" /> Dynamic Looker Dashboard UI</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-rose-400" /> Cross-Platform KPI tracking charts</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-rose-400" /> Real-time filter toggles</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 flex justify-center lg:justify-start">
            <div className="w-full max-w-md">
              <div className="text-xs text-white/30 uppercase tracking-widest font-mono mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-rose-400" /> Premium Cover & Interactive Preview
              </div>
              {dashboardReport ? (
                <DocumentCard 
                  report={dashboardReport} 
                  onHoverChange={(hovered) => setHoveredCardId(hovered ? "dashboard" : null)}
                  onVisit={() => handleMarkVisited("dashboard")}
                />
              ) : (
                <div className="h-96 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-center text-white/40 font-mono text-xs">
                  LOADING PREVIEW...
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: PROJECT OBJECTIVE */}
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-white/5" id="objective">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-[10px] font-mono text-purple-400 uppercase tracking-widest">
            <Target className="w-4 h-4" /> Core Mission Blueprint
          </div>
          <h2 className="text-3xl font-semibold text-white tracking-tight">
            Project Objective
          </h2>
          <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.01] relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-44 h-44 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 opacity-[0.03] blur-3xl pointer-events-none" />
            <p className="text-base text-white/70 leading-relaxed max-w-4xl relative z-10">
              k-pop core was created to transform first-year Data Analytics concepts into practical, real-world analytical projects. Instead of treating each subject as a separate academic exercise, this project connects Advanced Excel, Python, Graph Theory, SQL, and Dashboard Design into one cohesive learning journey. The objective is to demonstrate how foundational concepts can be applied to solve real-world problems through structured analysis, visualization, and data storytelling while documenting the complete process through detailed case studies.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Branded purely on Beyond the Classroom */}
      <footer className="border-t border-white/5 bg-black/60 backdrop-blur-md px-6 py-12 text-center md:text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xs text-white italic">
                KC
              </div>
              <span className="text-xs font-bold tracking-widest text-white uppercase">k-pop core</span>
            </div>
            <p className="text-xs text-white/40 max-w-sm leading-relaxed mx-auto md:mx-0">
              An interactive digital case study and research exhibition documenting the transformation of first-year Data Analytics concepts into high-fidelity pipelines.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col md:items-end justify-center text-xs font-mono text-white/40 gap-1.5">
            <div>EXHIBITION PARADIGM // DIGITAL RESEARCH</div>
            <div>React 19 Core // Tailwind Styling // Motion Engine Deployed</div>
            <div className="text-[10px] text-white/20 mt-2">© 2026 BEYOND THE CLASSROOM. ALL REPRODUCTION RIGHTS PERSISTED.</div>
          </div>

        </div>
      </footer>

      {/* Global K-pop Music Player & Interactive Lightstick Progress */}
      <MusicExperience 
        activeSection={activeSection} 
        hoveredCardId={hoveredCardId} 
        visitedProjects={visitedProjects}
        onMarkVisited={handleMarkVisited}
      />

    </div>
  );
}

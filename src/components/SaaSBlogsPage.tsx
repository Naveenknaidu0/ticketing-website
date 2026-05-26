import React, { useState, useEffect } from "react";
import { 
  BookOpen, Sparkles, Search, FileText, Cpu, Sliders, BarChart3, 
  Zap, Mail, Shield, Check, Clock, Activity, ArrowRight, ArrowLeft,
  ChevronRight, Users, Eye, HelpCircle, Code, Server, Heart, RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SaaSBlogsPageProps {
  navigateTo?: (path: string) => void;
  onOpenUpgradeModal?: () => void;
}

export const SaaSBlogsPage: React.FC<SaaSBlogsPageProps> = ({ 
  navigateTo = (p) => console.log("Navigate to", p),
  onOpenUpgradeModal 
}) => {
  // Live Simulator States on the premium dashboard right panel
  const [simQuery, setSimQuery] = useState<string>("SLA escalation rules");
  const [simStatus, setSimStatus] = useState<"idle" | "searching" | "found">("idle");
  const [simProgress, setSimProgress] = useState<number>(0);

  // Search & Category States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState<boolean>(false);
  const [newsletterLoading, setNewsletterLoading] = useState<boolean>(false);

  // Active Reading modal article
  const [activeReadArticle, setActiveReadArticle] = useState<any | null>(null);

  // Interactive Live comparison mode for Featured Post
  const [featuredViewMode, setFeaturedViewMode] = useState<"standard" | "ai">("ai");

  // Live Simulator triggers
  const runLiveSimulator = () => {
    if (simStatus === "searching") return;
    setSimStatus("searching");
    setSimProgress(0);
  };

  useEffect(() => {
    if (simStatus !== "searching") return;
    const interval = setInterval(() => {
      setSimProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setSimStatus("found");
          return 100;
        }
        return prev + 20;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [simStatus]);

  const resetSimulator = () => {
    setSimStatus("idle");
    setSimProgress(0);
  };

  // Newsletter handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) return;

    setNewsletterLoading(true);
    setTimeout(() => {
      setNewsletterLoading(false);
      setNewsletterSubmitted(true);
    }, 1000);
  };

  // Content Array for Latest Articles
  const blogArticles = [
    {
      id: "art-1",
      title: "Reducing Resolution Time Through Automation",
      category: "Automation",
      readTime: "5 min",
      date: "May 22, 2026",
      summary: "Understand how routing tickets directly to tech specialists clears backlog overhead and keeps operations lean.",
      content: `#### The Bottleneck of General Queues
Support resolution speeds are often throttled not by the skill of standard operators, but by the latency of manual dispatch cycles. Putting a ticket through three layers of evaluation wastes valuable response budgets of key customers.

#### Streamline via Automated Triggers
By employing declarative triggers, REALTIX automatically parses customer diagnostic payloads. If a ticket mentions database lock warnings, our engine immediately pushes it to regional Database Specialists, bypassing standard customer-care inboxes completely.

##### Key Results:
* **85% reduction** in triage time.
* Total first-response times down from hours to **11 minutes**.
* Predictable incident handovers with zero manual confusion.`,
      visualType: "automation"
    },
    {
      id: "art-2",
      title: "L1 vs L2 vs L3 Priority Guide",
      category: "Incident Reporting",
      readTime: "7 min",
      date: "May 18, 2026",
      summary: "Define operational bounds across support tiers. Prevent engineering fatigue by properly indexing priorities on entry.",
      content: `#### Unpacking Support Severities
Not all incidents are created equal. Yet, without high-fidelity metrics, teams tend to treat every secondary glitch as an existential emergency.

#### Defining the 3 Tiers of Escalation
* **Level 1 (L1) - Transaction Blockers:** Total service downtime or fatal data corruptions. These require active focus.
* **Level 2 (L2) - Degraded Experience:** Persistent latency surges, API warning thresholds, or regional sync failures. 
* **Level 3 (L3) - Minor Glitches:** Local styling adjustments, account config inquiries, or standard documentation requests.

REALTIX implements real-time visual priority tags on entry, ensuring Level 1 items receive immediate attention while preventing junior teams from feeling overwhelmed.`,
      visualType: "priority"
    },
    {
      id: "art-3",
      title: "Building Better Knowledge Centers",
      category: "Knowledge Base",
      readTime: "4 min",
      date: "May 15, 2026",
      summary: "Equip your customers with searchable, SOC2-compliant engineering guides. Transform repetitive issues into searchable documentation.",
      content: `#### The Self-Service Revolution
Why should a support engineer spend twenty minutes typing out standard password reset instructions or API integration guidelines? A searchable, high-contrast Knowledge Center deflects simple queries.

#### Best Practices for Synced Documentation
* **Markdown-First Layouts:** Developers prefer clean, readable typography with code snippets.
* **Smart Search Index Filters:** Ensure users find the correct document in under 3 seconds using keywords.
* **Continuous Updates:** When an incident is solved, export the solution to the public wiki automatically.`,
      visualType: "kb"
    },
    {
      id: "art-4",
      title: "Improving Agent Productivity",
      category: "Productivity",
      readTime: "6 min",
      date: "May 10, 2026",
      summary: "Discover how auto-drafted response engines protect your agent’s focus and reduce screen fatigue.",
      content: `#### Preventing Support Burnout
Writing hundreds of repetitive ticket drafts takes a serious toll. High agent turnover is a major cost center for modern SaaS businesses.

#### The Power of Context-Aware Auto-Drafting
REALTIX leverages existing incident archives to suggest draft replies on arrival.
The operator is presented with a fully structured solution template including correct server codes and error definitions. They simply click "Verify & Send", turning a 15-minute write-up into a 5-second review task.`,
      visualType: "productivity"
    },
    {
      id: "art-5",
      title: "Creating Better SLA Policies",
      category: "SLA",
      readTime: "5 min",
      date: "May 06, 2026",
      summary: "Draft contractual service agreements that protect your bottom line while keeping customers satisfied.",
      content: `#### The Science of SLA Management
Service Level Agreements (SLAs) are the benchmark of trust. Failing to hit guaranteed response timelines results in client frustration and monetary penalties.

#### Implementing Real-Time Timers
REALTIX integrates direct countdown overlays on active tickets.
If an L1 ticket has an active 30-minute SLA commitment, our engine warns active operators when 15 minutes have passed, escalating it automatically to ensure no SLA breaches occur.`,
      visualType: "sla"
    },
    {
      id: "art-6",
      title: "Support Metrics Every Team Should Track",
      category: "Analytics",
      readTime: "7 min",
      date: "May 02, 2026",
      summary: "Ditch outdated metrics. Focus on Customer Satisfaction trends, agent exhaustion indexes, and true resolution speeds.",
      content: `#### Moving Beyond Ticket Volumes
Simply tracking "how many tickets we closed" is a misleading metric that often hides deep support bottlenecks and customer friction.

#### The Metrics That Truly Matter
1. **Time-to-Initial-Value (TTIV):** The exact duration before the client receives an actionable, technical reply.
2. **First-Contact Resolution Rate (FCR):** The portion of incidents solved without needing secondary follow-ups.
3. **Escalation Index:** How often a standard ticket requires database engineer intervention.`,
      visualType: "analytics"
    }
  ];

  // Featured Post Details
  const featuredArticle = {
    title: "How AI Is Transforming Ticket Management",
    category: "Artificial Intelligence",
    readTime: "8 min read",
    date: "May 25, 2026",
    summary: "Discover how AI-powered workflows reduce manual effort, analyze incoming sentiment instantly, and suggest high-fidelity response templates on arrival.",
    content: `#### Redefining the Helpdesk
Support teams have historically operated inside passive, chronological inboxes. Tickets arriving from emails queue up, waiting for an operator to manually classify their priority, triage their topic, and eventually execute standard boilerplate solutions.

#### Enter REALTIX Neural Dispatch
REALTIX introduces automated triage buffers that constantly parse inbound support payloads.
By compiling past incident resolutions and technical whitepapers into real-time context models, our system categorizes ticket severities, suggests optimal operator assignments, and writes high-confidence draft solutions in seconds.

##### Outcomes:
* **35% deflection rate** via intelligent self-service guidelines.
* Over **45% manual hours saved** across representative seats.
* Consistent, unified tech guides sent directly without operator hesitation.`,
    visualType: "ai"
  };

  // Filter logic
  const filteredArticles = blogArticles.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "AI", "Ticket Management", "Incident Reporting", "Knowledge Base", "Analytics", "Automation", "Productivity", "SLA"];

  return (
    <div className="space-y-16 animate-fade-in text-[#0D3133] pb-16 font-sans">
      
      {/* LOCAL STICKY NAVIGATION FOR BLOGS */}
      <div className="sticky top-4 z-40 max-w-[1240px] mx-auto px-2 select-none">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-white/95 backdrop-blur-md border border-[#E2E0DC] rounded-2xl p-3 shadow-[0_8px_30px_rgb(13,49,51,0.05)] flex items-center justify-between gap-4 transition-all"
        >
          <div className="flex items-center gap-2 pl-2">
            <div className="w-7 h-7 rounded-lg bg-[#0D3133] flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 text-[#E69F50]" />
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0D3133]">REALTIX</span>
              <span className="text-[10px] text-[#73847B] block leading-none font-medium">Resources Hub</span>
            </div>
          </div>

          <div className="flex gap-1.5 md:gap-2">
            <button
              onClick={() => {
                const el = document.getElementById("featured-section");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-2.5 py-1.5 text-xs text-stone-600 font-bold hover:text-[#0D3133] hover:bg-[#FAFAF9] rounded-lg transition-all cursor-pointer"
            >
              Featured
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("articles-grid-parent");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-2.5 py-1.5 text-xs text-stone-600 font-bold hover:text-[#0D3133] hover:bg-[#FAFAF9] rounded-lg transition-all cursor-pointer"
            >
              Catalog
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("newsletter-section");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-2.5 py-1.5 text-xs text-stone-600 font-bold hover:text-[#0D3133] hover:bg-[#FAFAF9] rounded-lg transition-all cursor-pointer"
            >
              Newsletter
            </button>
          </div>

          <button 
            onClick={() => navigateTo("/signup")}
            className="px-4 py-1.5 text-[10px] font-bold font-mono tracking-wider uppercase bg-[#0D3133] hover:bg-[#164347] text-white rounded-lg transition-all cursor-pointer shadow-sm"
          >
            Access Guides Free ➔
          </button>
        </motion.div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-[40px] border border-[#E2E0DC]/60 bg-gradient-to-br from-white via-white to-[#FAFAF9] p-6 sm:p-8 md:p-14 shadow-sm text-left">
        <div className="absolute inset-0 bg-[radial-gradient(#e69f50_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.03] select-none pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Content Left */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest leading-none select-none">
              <Sparkles className="w-3 h-3 text-[#E69F50]" />
              <span>RESOURCES & INSIGHTS</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0D3133] leading-[1.1] font-sans">
              Learn, Improve, And Scale Support Operations
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg text-[#73847B] font-sans leading-relaxed">
              Explore professional guides, engineering best practices, AI insights, and ticketing strategies for modern support teams.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-6 pt-2">
              <div className="flex flex-col items-center sm:items-start gap-1">
                <button 
                  onClick={() => {
                    const el = document.getElementById("articles-grid-parent");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="px-6 py-3.5 bg-[#0D3133] text-white hover:bg-[#164347] font-semibold text-sm rounded-xl transition-all cursor-pointer text-center"
                >
                  Read More
                </button>
                <span className="text-[#73847B] text-[10px] font-mono tracking-wide mt-1">No signup required to browse</span>
              </div>
              <div className="flex flex-col items-center sm:items-start gap-1">
                <button 
                  onClick={() => {
                    const el = document.getElementById("articles-grid-parent");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="px-6 py-3.5 bg-white border border-[#E2E0DC] text-[#0D3133] hover:bg-[#FAFAF9] font-semibold text-sm rounded-xl transition-all cursor-pointer text-center"
                >
                  Explore Resources
                </button>
                <span className="text-[#73847B] text-[10px] font-mono tracking-wide mt-1">Operations & engineering playbooks</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Premium Illustration Dashboard containing exact user requirements */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 bg-[#0D3133] border border-[#0D3133]/20 rounded-3xl p-6 shadow-xl text-white flex flex-col justify-between min-h-[440px] relative overflow-hidden"
          >
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none select-none" />
            
            {/* Header Telemetry of Knowledge Hub Dashboard */}
            <div className="flex justify-between items-center border-b border-white/10 pb-3 relative z-10 select-none">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E69F50] animate-pulse" />
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-stone-300">KNOWLEDGE DISPATCH CO-PILOT</span>
              </div>
              <span className="text-[9px] font-mono bg-[#E69F50]/10 text-[#E69F50] px-2.5 py-0.5 rounded border border-[#E69F50]/20 font-bold">NODE ID: R-9280</span>
            </div>

            {/* Simulated Live Searching Component */}
            <div className="flex-1 py-4 flex flex-col justify-center space-y-4 relative z-10 text-left">
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">SEARCH CARD GATEWAY</span>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-3 hover:border-white/20 transition-colors">
                  <Search className="w-3.5 h-3.5 text-[#E69F50]" />
                  <input
                    type="text"
                    value={simQuery}
                    onChange={(e) => {
                      setSimQuery(e.target.value);
                      if (simStatus === "found") setSimStatus("idle");
                    }}
                    placeholder="Search standard blueprints..."
                    className="bg-transparent border-none text-[11px] text-white focus:outline-none flex-1 font-mono"
                  />
                  {simStatus === "found" && (
                    <button 
                      onClick={resetSimulator}
                      className="text-[9px] font-mono text-[#E69F50] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Line / Simulator outcome */}
              <div className="space-y-2 min-h-[110px] flex flex-col justify-center">
                {simStatus === "idle" && (
                  <div className="py-4 text-center select-none text-stone-400 space-y-3">
                    <p className="text-[11px] leading-relaxed">Simulate a live neural search of technical articles.</p>
                    <button
                      onClick={runLiveSimulator}
                      className="px-4 py-1.5 bg-[#E69F50] hover:bg-[#f0ab59] text-[#0D3133] hover:text-black text-[10px] font-bold font-mono rounded-lg transition-all cursor-pointer uppercase tracking-wider"
                    >
                      Run Matching Scan ➔
                    </button>
                  </div>
                )}

                {simStatus === "searching" && (
                  <div className="space-y-3 py-2 text-left animate-fade-in">
                    <div className="flex justify-between items-center text-[10px] font-mono text-stone-300">
                      <span>Analyzing diagnostics index...</span>
                      <span>{simProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <div className="h-full bg-[#E69F50] transition-all duration-150" style={{ width: `${simProgress}%` }} />
                    </div>
                    <span className="text-[8px] font-mono text-[#E69F50] block animate-pulse">✦ Reading incident templates & priority mappings...</span>
                  </div>
                )}

                {simStatus === "found" && (
                  <div className="space-y-2 py-1 text-left animate-fade-in">
                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 mb-1 select-none">
                      <span>✓ 1 AUTONOMOUS PLAYBOOK RETRIEVED</span>
                      <span className="text-emerald-400 font-bold">MATCH CONFIDENCE 99.8%</span>
                    </div>
                    <div className="p-3.5 bg-white/5 border border-emerald-500/25 rounded-xl space-y-1 relative">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-white font-mono">
                        <FileText className="w-3.5 h-3.5 text-[#E69F50]" />
                        <span>SLA Escalation Blueprint v2.md</span>
                      </div>
                      <p className="text-[10px] text-zinc-300 leading-normal font-sans">
                        Configures target alerts, automated prioritization routing, and on-call handler warnings. Realized latency reductions of 85%.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Analytics widgets and Mini Floating Previews */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-[9px] font-mono text-stone-400 relative z-10 select-none">
              <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[#E69F50] font-bold block text-xs">22ms</span>
                <span>Lookup-latency</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[#E69F50] font-bold block text-xs">98.4%</span>
                <span>Deflection rate</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[#E69F50] font-bold block text-xs">SOC2</span>
                <span>Security Enforced</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. FEATURED ARTICLE SECTION */}
      <section id="featured-section" className="space-y-6 text-left scroll-mt-24">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end border-b border-[#E2E0DC] pb-4 gap-4 select-none">
          <div className="space-y-1">
            <span className="text-[11px] font-mono font-bold text-[#E69F50] uppercase tracking-wider block">MUST READ PLATFORM INSIGHT</span>
            <h2 className="text-2xl font-bold font-sans tracking-tight text-[#0D3133]">Featured Article</h2>
          </div>
          
          {/* Live comparison tab switcher to let users see the AI difference */}
          <div className="flex gap-1 p-1 bg-[#FAFAF9] border border-[#E2E0DC] rounded-xl shrink-0 self-start sm:self-auto">
            <button
              onClick={() => setFeaturedViewMode("standard")}
              className={`text-[10px] px-3 py-1.5 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                featuredViewMode === "standard" 
                  ? "bg-stone-500 text-white shadow-sm" 
                  : "text-zinc-500 hover:text-[#0D3133]"
              }`}
            >
              Classic Manual Support
            </button>
            <button
              onClick={() => setFeaturedViewMode("ai")}
              className={`text-[10px] px-3 py-1.5 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                featuredViewMode === "ai" 
                  ? "bg-[#0D3133] text-white shadow-sm" 
                  : "text-zinc-500 hover:text-[#0D3133]"
              }`}
            >
              REALTIX AI Engine
            </button>
          </div>
        </div>

        {/* Large Featured Card Layout */}
        <div className="bg-white border border-[#E2E0DC] rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm relative group hover:shadow-md hover:border-[#0D3133]/40 transition-all duration-300">
          
          {/* Article presentation text */}
          <div className="p-6 sm:p-8 md:p-10 lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 font-mono text-[10px] text-[#73847B] select-none">
                <span className="px-2.5 py-0.5 rounded bg-[#E69F50]/12 text-[#E69F50] font-bold uppercase tracking-wider">{featuredArticle.category}</span>
                <span>•</span>
                <span>{featuredArticle.readTime}</span>
                <span>•</span>
                <span>{featuredArticle.date}</span>
              </div>

              <h3 
                onClick={() => setActiveReadArticle(featuredArticle)}
                className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-[#0D3133] leading-tight hover:text-[#E69F50] cursor-pointer transition-colors"
              >
                {featuredArticle.title}
              </h3>
              
              <p className="text-sm text-[#73847B] leading-relaxed">
                {featuredArticle.summary}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E2E0DC]/60 flex items-center justify-between select-none">
              <button 
                onClick={() => setActiveReadArticle(featuredArticle)}
                className="inline-flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-widest text-[#0D3133] hover:text-[#E69F50] transition-colors cursor-pointer"
              >
                Read Article ➔
              </button>
              
              <span className="text-[9px] font-mono text-stone-400 uppercase font-bold tracking-wider">NEURAL CO-PILOT ASSIST READY</span>
            </div>
          </div>

          {/* Visualization Area */}
          <div className="lg:col-span-5 bg-[#FAFAF9] border-t lg:border-t-0 lg:border-l border-[#E2E0DC] p-8 flex flex-col justify-center space-y-4 relative overflow-hidden min-h-[280px]">
            <div className="absolute inset-0 bg-[radial-gradient(#0d3133_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.02] select-none pointer-events-none" />
            
            <span className="text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest text-left">
              {featuredViewMode === "standard" ? "Traditional Routing Blueprint" : "REALTIX AI Automated Routing Pipeline"}
            </span>

            <AnimatePresence mode="wait">
              {featuredViewMode === "standard" ? (
                <motion.div 
                  key="standard-mode"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3 text-left text-xs font-mono select-none"
                >
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E2E0DC]">
                    <span className="w-5 h-5 rounded bg-zinc-200 text-zinc-700 font-bold text-[10px] flex items-center justify-center">1</span>
                    <div>
                      <span className="font-bold text-[#0D3133] block">Arrival Queue</span>
                      <span className="text-[10px] text-zinc-500">Unclassified email/api inbox</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E2E0DC]">
                    <span className="w-5 h-5 rounded bg-zinc-200 text-zinc-700 font-bold text-[10px] flex items-center justify-center">2</span>
                    <div>
                      <span className="font-bold text-[#0D3133] block">Manual Triage</span>
                      <span className="text-[10px] text-zinc-500">Subjective classification (~3.5 hours)</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-red-50 p-3 rounded-xl border border-red-200">
                    <span className="w-5 h-5 rounded bg-red-200 text-red-800 font-bold text-[10px] flex items-center justify-center">!</span>
                    <div>
                      <span className="font-bold text-red-900 block">SLA Breaches</span>
                      <span className="text-[10px] text-red-700 font-semibold">Priority lost on dispatch delay</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="ai-mode"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3 text-left text-xs font-mono select-none"
                >
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E2E0DC]">
                    <span className="w-5 h-5 rounded-full bg-[#E69F50]/20 text-[#E69F50] font-bold text-[10px] flex items-center justify-center">✦</span>
                    <div>
                      <span className="font-bold text-[#0D3133] block">Ingest Buffer Scanner</span>
                      <span className="text-[10px] text-zinc-500">Neural signature analyzed in 20ms</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E2E0DC]">
                    <span className="w-5 h-5 rounded-full bg-[#0D3133]/15 text-[#0D3133] font-bold text-[10px] flex items-center justify-center">✓</span>
                    <div>
                      <span className="font-bold text-[#0D3133] block">Model-driven Auto Triage</span>
                      <span className="text-[10px] text-zinc-500">Tag routing context instantly synced</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                    <span className="w-5 h-5 rounded-full bg-emerald-200 text-emerald-800 font-bold text-[10px] flex items-center justify-center">✓</span>
                    <div>
                      <span className="font-bold text-emerald-900 block">Agent Auto-Draft suggest</span>
                      <span className="text-[10px] text-emerald-700 font-semibold">Action template suggested (12s overhead)</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 3. SEARCH + FILTERS */}
      <section id="articles-grid-parent" className="space-y-8 text-left scroll-mt-24">
        
        {/* Header with quick search */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end border-b border-[#E2E0DC]/60 pb-4">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block">CATALOG DIRECTORY</span>
            <h2 className="text-3xl font-bold font-sans tracking-tight text-[#0D3133]">Latest Articles & Handbooks</h2>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#73847B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, resolutions, incident frameworks..."
              className="w-full text-xs p-3.5 pl-10 rounded-xl border border-[#E2E0DC] bg-white focus:outline-none focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133]"
            />
          </div>
        </div>

        {/* Dynamic Category Pill selections with custom active/pill animation */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none select-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono font-bold rounded-full whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isActive 
                    ? "bg-[#E69F50] text-[#0D3133] font-semibold" 
                    : "bg-white border border-[#E2E0DC] hover:border-[#0D3133] text-[#73847B] hover:text-[#0D3133]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 4. LATEST ARTICLES GRID: 3 COLUMNS, GAP 24px */}
        {filteredArticles.length === 0 ? (
          <div className="p-16 border border-dashed border-[#E2E0DC] rounded-3xl text-center space-y-4 bg-[#FAFAF9] select-none">
            <Search className="w-8 h-8 text-stone-300 mx-auto" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#0D3133]">No Matches Located</h4>
              <p className="text-xs text-[#73847B]">Try resetting your filters or modifying your lookup criteria.</p>
            </div>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-4 py-2 bg-[#0D3133] text-white text-[10px] font-mono font-bold rounded-lg uppercase cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredArticles.map((art, idx) => (
              <motion.div 
                layout
                key={art.id} 
                onClick={() => setActiveReadArticle(art)}
                className="group p-6 bg-white border border-[#E2E0DC] rounded-3xl flex flex-col justify-between h-full space-y-5 shadow-sm hover:border-[#0D3133] hover:-translate-y-1.5 hover:scale-[1.02] transition-all duration-300 cursor-pointer text-left"
              >
                {/* Advanced Visual thumbnails representing exact designs requested */}
                <div className="h-40 rounded-2xl bg-[#FAFAF9] border border-[#E2E0DC]/60 overflow-hidden flex items-center justify-center p-4 relative group-hover:bg-[#0D3133]/5 transition-colors">
                  
                  {/* Visual Layout: Automation representation */}
                  {art.visualType === "automation" && (
                    <div className="space-y-2 w-full text-center select-none">
                      <div className="w-8 h-8 rounded-lg bg-teal-800/10 flex items-center justify-center mx-auto text-[#0D3133]">
                        <Cpu className="w-5 h-5 text-[#E69F50]" />
                      </div>
                      <div className="text-[10px] font-mono font-bold text-[#0D3133]">AUTOMATED DISPATCHER</div>
                      <span className="text-[8px] font-mono text-[#73847B] block uppercase tracking-wide">Direct routing logic</span>
                    </div>
                  )}

                  {/* Visual Layout: Incident tier priorities */}
                  {art.visualType === "priority" && (
                    <div className="space-y-1.5 w-full text-left font-mono text-[9px] select-none">
                      <div className="p-1 px-2.5 rounded bg-red-50 text-red-800 font-bold border border-red-200 flex justify-between">
                        <span>L1 • SERVICE FAILURE</span>
                        <span>CRITICAL</span>
                      </div>
                      <div className="p-1 px-2.5 rounded bg-amber-50 text-amber-800 font-bold border border-amber-200 flex justify-between">
                        <span>L2 • PERFORMANCE LAG</span>
                        <span>WARNING</span>
                      </div>
                      <div className="p-1 px-2.5 rounded bg-slate-50 text-stone-600 font-bold border border-[#E2E0DC] flex justify-between">
                        <span>L3 • ROUTINE ACCOUNT</span>
                        <span>MINOR</span>
                      </div>
                    </div>
                  )}

                  {/* Visual Layout: Search/KB deflection layout */}
                  {art.visualType === "kb" && (
                    <div className="space-y-2 w-full text-center select-none text-xs">
                      <div className="flex items-center gap-1.5 justify-center font-mono font-bold text-[#0D3133]">
                        <BookOpen className="w-4 h-4 text-[#E69F50]" />
                        <span>KNOWLEDGE ATLAS</span>
                      </div>
                      <div className="h-1 w-20 bg-stone-200 rounded-full mx-auto" />
                      <span className="text-[9px] font-mono text-stone-400 block uppercase">82% deflected deflection rate</span>
                    </div>
                  )}

                  {/* Visual Layout: Productivity queues suggest drafts */}
                  {art.visualType === "productivity" && (
                    <div className="space-y-1.5 w-full select-none text-left">
                      <div className="flex justify-between text-[9px] font-mono font-bold text-stone-500">
                        <span>SUGGESTED RESPONSE SPEED</span>
                        <span>14x faster</span>
                      </div>
                      <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-stone-800 rounded-full w-[90%]" />
                      </div>
                      <span className="text-[8px] font-mono text-[#73847B] block uppercase text-center mt-1">Context suggestion algorithm</span>
                    </div>
                  )}

                  {/* Visual Layout: SLA countdown timeline */}
                  {art.visualType === "sla" && (
                    <div className="flex items-center gap-2.5 w-full justify-center select-none text-left">
                      <Clock className="w-6 h-6 text-amber-500 animate-pulse" />
                      <div className="font-mono leading-none">
                        <span className="text-sm font-bold text-[#0D3133] block">00:11:59</span>
                        <span className="text-[8px] text-zinc-400 block uppercase tracking-widest mt-1">SLA Commit Alert</span>
                      </div>
                    </div>
                  )}

                  {/* Visual Layout: Dashboard indicator analytics metrics */}
                  {art.visualType === "analytics" && (
                    <div className="space-y-2 w-full text-center select-none">
                      <Activity className="w-6 h-6 text-teal-800 mx-auto" />
                      <div className="flex justify-center gap-0.5 items-end h-6">
                        <div className="w-1 h-2 bg-[#0D3133]/20" />
                        <div className="w-1 h-3 bg-[#0D3133]/40" />
                        <div className="w-1 h-4 bg-[#E69F50]" />
                        <div className="w-1 h-6 bg-[#0D3133]" />
                      </div>
                      <span className="text-[9px] font-mono text-stone-500 block uppercase">FCR Trend</span>
                    </div>
                  )}

                </div>

                <div className="space-y-2 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-[#E69F50] block">{art.category}</span>
                    <h3 className="text-base font-bold font-sans text-[#0D3133] leading-snug group-hover:text-[#E69F50] transition-colors">{art.title}</h3>
                    <p className="text-xs text-[#73847B] leading-relaxed line-clamp-2">{art.summary}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E0DC]/60 flex items-center justify-between text-[10px] font-mono text-[#73847B] select-none">
                  <span>{art.readTime}</span>
                  <span className="text-[#0D3133] font-bold group-hover:text-[#E69F50] transition-colors inline-flex items-center gap-1">
                    Read More ➔
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* 5. POPULAR TOPICS */}
      <section className="p-8 md:p-12 rounded-[40px] border border-[#E2E0DC]/60 bg-[#FAFAF9] text-left space-y-8 select-none">
        <div className="max-w-[700px] space-y-2">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block">KNOWLEDGE INDEX FILTER</span>
          <h2 className="text-2xl md:text-3xl font-bold font-sans text-[#0D3133]">Popular Topics</h2>
          <p className="text-xs text-[#73847B] leading-relaxed">
            Quickly isolate articles related to specialized organizational targets. Click on any topic pill to filter the dynamic catalog grid instantly.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { tag: "Artificial Intelligence", filter: "AI", icon: <Cpu className="w-4 h-4" /> },
            { tag: "Ticket Management", filter: "Ticket Management", icon: <Sliders className="w-4 h-4" /> },
            { tag: "Incident Reporting", filter: "Incident Reporting", icon: <FileText className="w-4 h-4" /> },
            { tag: "Knowledge Base", filter: "Knowledge Base", icon: <BookOpen className="w-4 h-4" /> },
            { tag: "Analytics", filter: "Analytics", icon: <BarChart3 className="w-4 h-4" /> },
            { tag: "Automation", filter: "Automation", icon: <Zap className="w-4 h-4" /> }
          ].map((item) => (
            <div
              key={item.tag}
              onClick={() => {
                setSelectedCategory(item.filter);
                const el = document.getElementById("articles-grid-parent");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="p-4 bg-white border border-[#E2E0DC] hover:border-[#0D3133] rounded-2xl flex flex-col justify-between h-28 cursor-pointer hover:shadow-sm transition-all"
            >
              <div className="text-[#E69F50]">
                {item.icon}
              </div>
              <div>
                <span className="text-xs font-bold text-[#0D3133] block leading-snug">{item.tag}</span>
                <span className="text-[9px] font-mono text-[#73847B] block mt-1 uppercase">Filter Catalog ➔</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. NEWSLETTER SUBSCRIPTION */}
      <section id="newsletter-section" className="p-8 md:p-14 bg-gradient-to-r from-[#0D3133] to-[#071E1F] rounded-[40px] text-left text-white overflow-hidden relative scroll-mt-24">
        {/* Grid dots decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none select-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#E69F50] text-[10px] font-mono uppercase tracking-widest font-bold">
              <Mail className="w-3.5 h-3.5" />
              <span>Bi-Weekly Broadcast</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold font-sans tracking-tight">
              Stay Updated With Support Insights
            </h2>
            <p className="text-xs text-stone-300 leading-relaxed max-w-lg">
              Get product updates, expert troubleshooting advice, and proven escalation models delivered straight to your inbox twice a month. No spam, ever.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!newsletterSubmitted ? (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your work email address..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#E69F50] focus:border-[#E69F50]"
                  />
                  <button
                    type="submit"
                    disabled={newsletterLoading}
                    className="px-6 py-3.5 bg-[#E69F50] hover:bg-[#eeaf61] text-[#0D3133] hover:text-black font-semibold font-mono tracking-wider text-xs uppercase rounded-xl transition-all h-full shrink-0 cursor-pointer disabled:opacity-50 text-center"
                  >
                    {newsletterLoading ? "Enrolling..." : "Subscribe"}
                  </button>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono select-none">
                  <Shield className="w-3.5 h-3.5 text-[#E69F50]" />
                  <span>Secure connection enforced with SOC2 grade practices.</span>
                </div>
              </form>
            ) : (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-6 bg-white/5 border border-emerald-500/30 rounded-3xl space-y-4 text-left"
              >
                <div className="flex gap-3 leading-relaxed items-start">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0 select-none">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Enrollment Confirmed!</h4>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      We sent your operational toolkit download link to <strong className="text-white">{newsletterEmail}</strong>. Look for sender "REALTIX Operations".
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="bg-gradient-to-br from-white via-white to-[#FAFAF9] border border-[#E2E0DC] p-8 md:p-14 rounded-[40px] text-center space-y-6 select-none relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-850 via-[#E69F50] to-teal-850" />
        
        <div className="max-w-2xl mx-auto space-y-5 relative z-10 text-center">
          <span className="text-[11px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">ACHIEVE EXCELLENCE</span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-[#0D3133]">
            Explore Smarter Support Strategies
          </h2>
          <p className="text-sm md:text-base text-[#73847B] max-w-md mx-auto leading-relaxed font-sans">
            Configure dynamic triggers, prioritize server alerts securely, and unlock immediate support productivity gains with REALTIX.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 pt-2">
            <button
              onClick={() => navigateTo("/signup")}
              className="px-6 py-3.5 bg-[#0D3133] hover:bg-[#164347] font-bold font-mono text-xs tracking-wider uppercase text-white rounded-xl cursor-pointer transition-colors"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => navigateTo("/contact")}
              className="px-6 py-3.5 border border-[#E2E0DC] hover:border-zinc-400 bg-white font-bold font-mono text-xs tracking-wider uppercase text-[#0D3133] rounded-xl cursor-pointer transition-colors"
            >
              Book Demo
            </button>
          </div>
        </div>
      </section>

      {/* ARTICLE READER SLIDE-OVER OVERLAY DRAWER MODAL - EXACT NOTION / STRIPE RESOURCES DESIGN */}
      <AnimatePresence>
        {activeReadArticle && (
          <div className="fixed inset-0 z-50 flex justify-end p-0 sm:p-4 font-sans">
            
            {/* Gray Backdrop overlay with framer-motion */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveReadArticle(null)}
              className="absolute inset-0 bg-[#071E1F]/60 backdrop-blur-sm"
            />

            {/* Drawer Panel Body with framer-motion slide */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-white h-full border-l border-[#E2E0DC] sm:rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden z-10"
            >
              {/* Header block inside drawer */}
              <div className="p-6 border-b border-[#E2E0DC]/60 flex items-center justify-between bg-[#FAFAF9] select-none">
                <div className="flex items-center gap-2 text-stone-500 font-mono text-[10px]">
                  <span className="px-2.5 py-0.5 rounded bg-[#E69F50]/15 text-[#E69F50] font-bold uppercase tracking-wider">{activeReadArticle.category}</span>
                  <span>•</span>
                  <span>{activeReadArticle.readTime}</span>
                </div>
                <button
                  onClick={() => setActiveReadArticle(null)}
                  className="p-1 px-3 border border-[#E2E0DC] hover:border-[#0D3133] rounded-lg bg-white font-mono text-[10px] font-bold uppercase text-stone-500 hover:text-black transition-colors cursor-pointer"
                >
                  Close ✕
                </button>
              </div>

              {/* Scrollable Reader Content */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-10 text-left space-y-6">
                
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D3133] leading-snug font-sans">
                  {activeReadArticle.title}
                </h3>

                <div className="flex gap-4 items-center text-[11px] text-[#73847B] font-mono py-1 select-none border-b border-[#E2E0DC]/40 pb-4">
                  <span>PUBLISHED: <strong>{activeReadArticle.date}</strong></span>
                  <span>•</span>
                  <span>AUTHOR: <strong>REALTIX Operations Team</strong></span>
                </div>

                {/* Sub paragraph summary box */}
                <div className="p-4 bg-stone-50 border border-[#E2E0DC] rounded-xl">
                  <p className="text-xs text-stone-600 font-sans italic leading-relaxed">
                    "{activeReadArticle.summary}"
                  </p>
                </div>

                {/* Core Document Markdown details */}
                <div className="prose prose-stone text-xs leading-relaxed space-y-4 text-stone-700">
                  {activeReadArticle.content ? (
                    activeReadArticle.content.split("\n\n").map((chunk: string, index: number) => {
                      if (chunk.trim().startsWith("#### ")) {
                        return <h4 key={index} className="text-base font-bold text-[#0D3133] pt-4 leading-snug">{chunk.replace("#### ", "")}</h4>;
                      }
                      if (chunk.trim().startsWith("##### ")) {
                        return <h5 key={index} className="text-xs font-bold text-[#E69F50] uppercase tracking-wider font-mono pt-2">{chunk.replace("##### ", "")}</h5>;
                      }
                      if (chunk.trim().startsWith("* ")) {
                        return (
                          <ul key={index} className="list-disc pl-5 space-y-1.5 pt-1 text-[11px] text-stone-600">
                            {chunk.split("\n").map((li, liIndex) => (
                              <li key={liIndex}>{li.replace("* ", "").replace("**", "").replace("**", "")}</li>
                            ))}
                          </ul>
                        );
                      }
                      return <p key={index} className="whitespace-pre-line text-[11px] font-medium text-stone-600 leading-relaxed">{chunk}</p>;
                    })
                  ) : (
                    <p>Detailed incident document matches dynamic active systems data.</p>
                  )}
                </div>

                {/* Gated Offer Banner */}
                <div className="mt-8 p-6 bg-gradient-to-r from-[#0D3133] to-[#071E1F] rounded-2xl text-white space-y-4 select-none">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-[#E69F50] font-bold uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
                    <span>PREMIUM ACCESS SPECIFICATION</span>
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="text-sm font-bold">Deploy Live Blueprints Instantly</h4>
                    <p className="text-[10px] text-stone-300 leading-relaxed font-sans">
                      Establish automated classification boundaries, infinite triage parameters, database tunnels, and cryptographically signed SLAs inside your sandboxed console.
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-white/15">
                    <span className="text-[9px] font-mono text-zinc-400">Exclusive Premium Outpost Tier</span>
                    <button 
                      onClick={() => {
                        setActiveReadArticle(null);
                        onOpenUpgradeModal && onOpenUpgradeModal();
                      }}
                      className="px-3 py-1.5 bg-[#E69F50] hover:bg-[#efb062] text-[#0D3133] hover:text-black font-mono text-[9px] font-bold uppercase tracking-wider rounded transition-colors cursor-pointer"
                    >
                      Unlock Sandbox ➔
                    </button>
                  </div>
                </div>

              </div>

              {/* Bottom drawer navigation actions */}
              <div className="p-6 border-t border-[#E2E0DC]/60 select-none flex justify-between bg-[#FAFAF9]">
                <button
                  onClick={() => setActiveReadArticle(null)}
                  className="px-4 py-2 border border-[#E2E0DC] hover:border-stone-400 text-xs text-stone-600 hover:text-black bg-white rounded-xl transition-all cursor-pointer font-sans font-bold"
                >
                  Close Handbook
                </button>
                <button
                  onClick={() => {
                    setActiveReadArticle(null);
                    navigateTo("/signup");
                  }}
                  className="px-5 py-2 bg-[#0D3133] hover:bg-[#164347] text-white text-xs font-bold rounded-xl transition-all cursor-pointer font-sans"
                >
                  Start Demo Sandbox
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

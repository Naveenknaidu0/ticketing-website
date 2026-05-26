import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldAlert, Clock, ArrowRight, CheckCircle2, AlertTriangle, 
  Activity, TrendingUp, BarChart3, Zap, Sparkles, RefreshCw, 
  Play, Plus, Search, MessageSquare, Users, Check, ChevronDown, 
  ChevronUp, Bell, Shield, Info, Workflow, FileText, Terminal, 
  User, Send, CheckCircle, Flame, ArrowUpRight
} from "lucide-react";

interface Incident {
  id: string;
  category: string;
  subject: string;
  priority: "L1" | "L2" | "L3";
  status: "CRITICAL" | "INVESTIGATING" | "MITIGATED" | "RESOLVED";
  assignedTo: string;
  avatar: string;
  createdAt: string;
  description: string;
  elapsedTime: string;
  impactScope: string;
}

export const IncidentReportingDetail: React.FC<{ navigateTo: (path: string) => void }> = ({ navigateTo }) => {
  // --- STATE FOR INTERACTIVE SIMULATOR ---
  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: "INC-819",
      category: "Authentication",
      subject: "SAML SSO token cryptographic signature mismatch",
      priority: "L1",
      status: "CRITICAL",
      assignedTo: "Sarah Johnson",
      avatar: "SJ",
      createdAt: "5 mins ago",
      description: "Okta metadata signature checking triggered a certificates validation check barrier during user auto-provisioning workflows, causing 403 Forbidden gateway redirects on client browsers.",
      elapsedTime: "12m",
      impactScope: "All Auth Operations (Enterprise Segment)"
    },
    {
      id: "INC-742",
      category: "Database",
      subject: "Kafka telemetry broker buffer capacity warning",
      priority: "L2",
      status: "INVESTIGATING",
      assignedTo: "Michael Lee",
      avatar: "ML",
      createdAt: "18 mins ago",
      description: "Message broker logs report local cluster consumer lags exceeding 185,000 read offsets. Partition redistribution cycles are slowing down queue updates.",
      elapsedTime: "34m",
      impactScope: "Real-time Telemetry Dashboard Stream"
    },
    {
      id: "INC-604",
      category: "CDN Gateway",
      subject: "CSS branding assets stale on Edge Caches",
      priority: "L3",
      status: "MITIGATED",
      assignedTo: "Priya Kumar",
      avatar: "PK",
      createdAt: "2 hours ago",
      description: "Asset distribution caches on AWS Cloudfront fail to auto-invalidate during manual CMS static syncs. Forcing regional manual cache invalidation.",
      elapsedTime: "1h 45m",
      impactScope: "Public Facing CSS / Marketing Landing Page Styles"
    },
    {
      id: "INC-511",
      category: "Finance Invoicing",
      subject: "Duplicate Stripe callback webhook transaction handles",
      priority: "L3",
      status: "RESOLVED",
      assignedTo: "Self-Autopilot Node",
      avatar: "AI",
      createdAt: "4 hours ago",
      description: "Payment gateway pipelines triggered simultaneous retry tokens on credit renewals. Secondary handles were intercepted and auto-discarded cleanly.",
      elapsedTime: "2h 10m",
      impactScope: "Billing Inbound Webhook Callbacks"
    }
  ]);

  // Metric states reflecting simulated actions
  const [activeTab, setActiveTab] = useState<"volume" | "mttr">("volume");
  const [resolvedCount, setResolvedCount] = useState<number>(38);
  const [escalatedCount, setEscalatedCount] = useState<number>(12);
  const [avgResolutionTime, setAvgResolutionTime] = useState<number>(4.2);
  const [slaBreaches, setSlaBreaches] = useState<number>(7);
  const [bellAlert, setBellAlert] = useState<boolean>(false);
  const [filterPriority, setFilterPriority] = useState<"ALL" | "L1" | "L2" | "L3">("ALL");

  // Interaction: Custom log additions
  const [customLogText, setCustomLogText] = useState<string>("");
  const [selectedIncidentId, setSelectedIncidentId] = useState<string>("INC-819");
  const [timelineLogs, setTimelineLogs] = useState<Record<string, Array<{ time: string; author: string; avatar: string; text: string }>>>({
    "INC-819": [
      { time: "16:20 UTC", author: "System Guard", avatar: "SYS", text: "Flagged high rate of 403 authorization failures on SAML callback entry nodes." },
      { time: "16:22 UTC", author: "Sarah Johnson", text: "Inspected identity key rotation certificate arrays. Initiated metadata reload sequence." }
    ],
    "INC-742": [
      { time: "16:02 UTC", author: "System Monitor", avatar: "SYS", text: "Kafka broker queue partitioning warning dispatched to on-call Slack channel group." },
      { time: "16:15 UTC", author: "Michael Lee", text: "Analyzing queue lag offsets. Spinning up temporary VM broker cluster nodes to load balance partitions." }
    ],
    "INC-604": [
      { time: "14:15 UTC", author: "Priya Kumar", text: "Flagged static build caching issue. Initiated Edge proxy manifest invalidation procedures." },
      { time: "14:38 UTC", author: "System Guard", avatar: "SYS", text: "Edge CDN cache validation checks reported 100% successful bypass. Closed." }
    ],
    "INC-511": [
      { time: "12:10 UTC", author: "Stripe Autopilot Node", avatar: "AI", text: "Duplicate charge token warning payload flagged. Safe deduplication loop succeeded. Thread auto-closed." }
    ]
  });

  // UI States
  const [isSimulatingCreate, setIsSimulatingCreate] = useState<boolean>(false);
  const [selectedWeek, setSelectedWeek] = useState<number>(5);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);
  const [hoveredPriorityCard, setHoveredPriorityCard] = useState<string | null>(null);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(2); // Default 'Escalated' active in loop

  // Live cycle to flash active pipeline steps or trigger occasional simulated spikes
  useEffect(() => {
    const interval = setInterval(() => {
      // Rotate active step on escalation flow to show interactive motion
      setActiveWorkflowStep((prev) => (prev >= 4 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // --- ACTIONS ---
  const triggerSimulation = () => {
    if (isSimulatingCreate) return;
    setIsSimulatingCreate(true);
    setBellAlert(true);

    const categories = ["Database", "Third-Party API", "Compute Instance", "Cloud Storage"];
    const subjects = [
      "Region-West replica connection sequence cycle lag warning",
      "SendGrid transactional email buffer connection limit exhausted",
      "Compute node memory usage exceeded threshold limits on Kubernetes node 4",
      "Outbound webhook pipeline socket timeout exceptions"
    ];
    const details = [
      "The master CockroachDB server cluster reported replica lag values exceeding 4100 sequence index cycles behind write logs. Read nodes temporarily returning historic snapshots.",
      "Webhook mail pipelines returned intermittent connection reset errors due to downstream rate throttling alerts on shared SMTP channels.",
      "V8 JavaScript compute workloads initialized memory leak loops inside processing endpoints, exhausting shared resources across VM containers.",
      "External webhook endpoints registered 504 Gateway Timeouts under high transactional queues, postponing automatic dispatch events."
    ];

    const idx = Math.floor(Math.random() * subjects.length);
    const newIncidentId = `INC-${Math.floor(820 + Math.random() * 150)}`;

    setTimeout(() => {
      const newInc: Incident = {
        id: newIncidentId,
        category: categories[idx],
        subject: subjects[idx],
        priority: Math.random() > 0.4 ? "L1" : "L2",
        status: "CRITICAL",
        assignedTo: "On-Call Engineering Queue",
        avatar: "OC",
        createdAt: "Just now",
        description: details[idx],
        elapsedTime: "1m",
        impactScope: "Shared Platform Tenants Segment"
      };

      setIncidents((prev) => [newInc, ...prev]);
      setTimelineLogs((prev) => ({
        ...prev,
        [newInc.id]: [
          { time: "Just Now", author: "System Telemetry Ingest", avatar: "SYS", text: "Automatic incident register completed. SLA monitoring node started." }
        ]
      }));
      setSelectedIncidentId(newInc.id);
      setIsSimulatingCreate(false);
      setSlaBreaches((prev) => prev + 1);
    }, 1200);
  };

  const resolveIncident = (incId: string) => {
    setIncidents((prev) => 
      prev.map((inc) => 
        inc.id === incId ? { ...inc, status: "RESOLVED", elapsedTime: `${inc.elapsedTime} (Resolved)` } : inc
      )
    );
    setResolvedCount((prev) => prev + 1);
    // Log resolution event
    setTimelineLogs((prev) => ({
      ...prev,
      [incId]: [
        ...(prev[incId] || []),
        { time: "Just Now", author: "Team Operator", avatar: "ME", text: "Manually completed operational investigation. Declared incident closed." }
      ]
    }));
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLogText.trim()) return;

    setTimelineLogs((prev) => ({
      ...prev,
      [selectedIncidentId]: [
        ...(prev[selectedIncidentId] || []),
        {
          time: "Just Now",
          author: "Operator Console",
          avatar: "ME",
          text: customLogText.trim()
        }
      ]
    }));
    setCustomLogText("");
  };

  // Filtered Incidents
  const filteredIncidents = incidents.filter((inc) => {
    if (filterPriority === "ALL") return true;
    return inc.priority === filterPriority;
  });

  // Trend Data Matrix
  const weeklyTrends = [
    { label: "Wk 01", count: 14, mttr: 5.8, breaches: 2, resolved: 12 },
    { label: "Wk 02", count: 19, mttr: 5.4, breaches: 1, resolved: 18 },
    { label: "Wk 03", count: 22, mttr: 4.9, breaches: 4, resolved: 18 },
    { label: "Wk 04", count: 18, mttr: 4.5, breaches: 0, resolved: 18 },
    { label: "Wk 05", count: 26, mttr: 4.3, breaches: 3, resolved: 23 },
    { label: "Wk 06", count: incidents.length + 20, mttr: avgResolutionTime, breaches: slaBreaches, resolved: resolvedCount }
  ];

  const categoryHeatMap = [
    { category: "SSO Validation", mon: "low", tue: "none", wed: "high", thu: "med", fri: "low" },
    { category: "Kafka Consuming", mon: "med", tue: "med", wed: "low", thu: "high", fri: "none" },
    { category: "Stripe Webhooks", mon: "none", tue: "low", wed: "none", thu: "low", fri: "med" },
    { category: "Database Replica", mon: "high", tue: "none", wed: "med", thu: "none", fri: "low" },
    { category: "CDN Cache Purge", mon: "low", tue: "high", wed: "low", thu: "med", fri: "none" }
  ];

  const getHeatMapColor = (density: string) => {
    switch (density) {
      case "high": return "bg-red-500/80 border border-red-500";
      case "med": return "bg-[#E69F50]/80 border border-[#E69F50]";
      case "low": return "bg-emerald-500/40 border border-emerald-500/60";
      default: return "bg-[#0D3133]/5 border border-[#E2E0DC]/30";
    }
  };

  return (
    <div className="realtix-bg-system-polished min-h-screen text-[#0D3133]">
      
      {/* ==========================================
          HERO SECTION with Premium Living Dashboard
          ========================================== */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-28 border-b border-[#E2E0DC]/50">
        <div className="absolute inset-0 realtix-grid-texture opacity-30 pointer-events-none" />
        
        {/* Soft atmospheric gradient blur orbs */}
        <div className="absolute top-1/4 left-1/3 w-[320px] h-[320px] rounded-full bg-[#E69F50]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#0D3133]/5 blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left: Strategic Positioning & Mission copy */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full bg-orange-50 border border-[#E69F50]/20 text-[#E69F50] text-[11px] font-mono tracking-wider uppercase font-semibold">
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>INCIDENT REPORTING & VISIBILITY</span>
            </div>

            <div className="space-y-4">
              <h1 className="realtix-hero-heading text-[#0D3133] font-bold">
                Track Critical Incidents With Complete Visibility
              </h1>
              <p className="realtix-body text-base max-w-[480px]">
                Monitor critical support issues, identify operational patterns, and track tier escalations through a centralized reporting experience built for high-scale teams.
              </p>
            </div>

            {/* Practical sandbox operations selectors */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button 
                onClick={triggerSimulation}
                disabled={isSimulatingCreate}
                className="realtix-btn-primary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                {isSimulatingCreate ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>Deploying Incident Node...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-white fill-white" />
                    <span>Simulate Critical Outage</span>
                  </>
                )}
              </button>
              <button 
                onClick={() => navigateTo("/contact")}
                className="realtix-btn-secondary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                <span>Book Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 pt-2 text-[11px] font-mono text-[#73847B]">
              <Info className="w-4 h-4 text-[#E69F50]" />
              <span>Simulate real-time P1 events to verify database metrics routing.</span>
            </div>
          </div>

          {/* Hero Right: High Fidelity Glass Dashboard (Stripe / HubSpot dashboard benchmark) */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 backdrop-blur-xl rounded-[24px] border border-[#E2E0DC]/80 shadow-[0_20px_50px_rgba(13,49,51,0.06)] p-6 md:p-8 space-y-6 relative overflow-hidden">
              
              {/* Background ambient shine reflection */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-tr from-transparent to-[#E69F50]/5 rounded-bl-full pointer-events-none" />
              
              {/* Telemetry Header bar */}
              <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500 animate-pulse" />
                  <div className="text-left">
                    <span className="text-[10px] uppercase tracking-wider text-[#73847B] font-mono font-bold block">REALTIX ANALYTICS GATEWAY</span>
                    <h3 className="text-sm font-bold text-[#0D3133] leading-none">Global Incident Desk</h3>
                  </div>
                </div>

                {/* Simulated notification status */}
                <div className="flex items-center gap-2 bg-[#FAFAF9] px-3.5 py-1.5 rounded-xl border border-[#E2E0DC]/60 relative">
                  <Bell 
                    onClick={() => { setBellAlert(false); }}
                    className={`w-4 h-4 text-[#0D3133] cursor-pointer hover:text-[#E69F50] transition-colors ${bellAlert ? "animate-bounce text-[#E69F50]" : ""}`} 
                  />
                  <span className="text-[11px] font-mono font-bold text-[#0D3133]">
                    {incidents.filter(i => i.status === "CRITICAL").length} Active
                  </span>
                  {bellAlert && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                  )}
                </div>
              </div>

              {/* Interactive Core Indicators Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                
                {/* Metric 1 */}
                <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl p-4 text-left hover:border-[#E69F50]/40 transition-colors">
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">P1 Critical</span>
                  <div className="flex items-center gap-2.5 pt-1">
                    <span className="text-2xl font-bold font-mono text-[#0D3133]">
                      {incidents.filter(i => i.priority === "L1").length}
                    </span>
                    <span className="text-[10px] font-mono text-red-500 bg-red-50 px-1.5 py-0.5 rounded border border-red-100 font-bold uppercase">L1</span>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl p-4 text-left hover:border-teal-500/20 transition-colors">
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">High / Med</span>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-2xl font-bold font-mono text-[#0D3133]">
                      {incidents.filter(i => i.priority !== "L1").length}
                    </span>
                    <span className="text-[9px] text-[#0D3133] font-mono bg-[#0D3133]/5 px-1 py-0.5 rounded font-bold uppercase">L2/L3</span>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl p-4 text-left hover:border-emerald-500/20 transition-colors">
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">SLA Target</span>
                  <div className="pt-1 select-none">
                    <span className="text-xl font-bold font-mono text-[#0D3133]">99.85%</span>
                    <div className="w-full h-1 bg-[#E2E0DC] rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: "99%" }} />
                    </div>
                  </div>
                </div>

                {/* Metric 4 */}
                <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl p-4 text-left">
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">Closed Today</span>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="text-2xl font-bold font-mono text-emerald-600">{resolvedCount}</span>
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  </div>
                </div>
              </div>

              {/* Split Interactive Panel: Active Outages & Sparkline Telemetry */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-1">
                
                {/* Outage list panel */}
                <div className="md:col-span-7 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl p-4 text-left flex flex-col justify-between">
                  <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-2.5 mb-2.5">
                    <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase">Live Active Incidents Feed</span>
                    <span className="text-[9px] text-zinc-400 font-mono tracking-tighter">Click list row to focus logs</span>
                  </div>
                  
                  <div className="space-y-2 max-h-[165px] overflow-y-auto no-scrollbar">
                    {incidents.slice(0, 3).map((inc) => (
                      <div 
                        key={inc.id}
                        onClick={() => setSelectedIncidentId(inc.id)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 text-xs ${
                          selectedIncidentId === inc.id 
                            ? "bg-white border-[#E69F50] shadow-sm font-semibold" 
                            : "bg-white/50 hover:bg-white border-[#E2E0DC]/40"
                        }`}
                      >
                        <div className="truncate text-left space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[9px] text-[#73847B] font-bold">{inc.id}</span>
                            <span className={`text-[8px] px-1 py-0.2 rounded font-bold font-mono ${
                              inc.priority === "L1" ? "bg-red-50 text-red-600 border border-red-100" :
                              inc.priority === "L2" ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            }`}>
                              {inc.priority}
                            </span>
                          </div>
                          <p className="font-sans text-[11px] text-[#0D3133] truncate max-w-[170px]">{inc.subject}</p>
                        </div>
                        <span className={`text-[8px] font-bold uppercase font-mono px-1.5 py-0.5 rounded ${
                          inc.status === "CRITICAL" ? "text-red-600 bg-red-50" :
                          inc.status === "INVESTIGATING" ? "text-amber-600 bg-amber-50" : "text-emerald-600 bg-emerald-50"
                        }`}>
                          {inc.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dashboard Ring indicator + Mini chart */}
                <div className="md:col-span-5 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl p-4 flex flex-col justify-between text-left relative overflow-hidden">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">Escalations Rate</span>
                    <span className="text-xl font-bold font-mono text-[#0D3133] block pt-1">
                      {((escalatedCount / weeklyTrends[5].count) * 100).toFixed(0)}% <span className="text-[10px] text-zinc-400 font-sans font-normal">of Volume</span>
                    </span>
                  </div>

                  {/* SVG mini spline spark chart */}
                  <div className="h-14 w-full pt-2">
                    <svg viewBox="0 0 100 35" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#E69F50" stopOpacity="0.3"></stop>
                          <stop offset="100%" stopColor="#E69F50" stopOpacity="0.0"></stop>
                        </linearGradient>
                      </defs>
                      <path 
                        d="M 5,28 Q 24,14 43,26 T 81,8 T 95,12" 
                        fill="none" 
                        stroke="#E69F50" 
                        strokeWidth="2" 
                        className="stroke-pulse"
                      />
                      <path 
                        d="M 5,28 Q 24,14 43,26 T 81,8 T 95,12 L 95,35 L 5,35 Z" 
                        fill="url(#sparkGradient)" 
                      />
                      <circle cx="81" cy="8" r="3" fill="#E69F50" className="animate-ping" />
                      <circle cx="81" cy="8" r="2" fill="#E69F50" />
                    </svg>
                  </div>

                  <div className="flex justify-between items-center text-[9px] font-mono text-[#73847B] border-t border-[#E2E0DC]/40 pt-1.5">
                    <span>MTTR 4.2 Hours</span>
                    <span className="text-[#E69F50] font-bold">Stable Trend</span>
                  </div>
                </div>

              </div>
              
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 1: PRIORITY LEVEL TRACKING CARDS
          ========================================== */}
      <section className="py-20 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">SUPPORT RESPONSIVENESS</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Monitor Priority Levels Clearly</h2>
          <p className="realtix-body">Track incident severity metrics and allocate engineering response resources with strict SLA accuracy buffers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* CARD L1 - Critical (Orange / Red Variant) */}
          <div 
            onMouseEnter={() => setHoveredPriorityCard("L1")}
            onMouseLeave={() => setHoveredPriorityCard(null)}
            className={`realtix-card border-[#E2E0DC]/80 flex flex-col justify-between h-72 transition-all relative overflow-hidden bg-white cursor-pointer ${
              hoveredPriorityCard === "L1" ? "border-red-500 shadow-[0_15px_30px_rgba(230,159,80,0.12)] -translate-y-1.5" : ""
            }`}
          >
            {/* Top row */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="px-3.5 py-1 text-[10px] font-mono font-bold uppercase rounded-full bg-red-50 text-red-500 border border-red-100">
                  L1 CRITICAL
                </span>
                <Flame className="w-5 h-5 text-red-500 animate-pulse" />
              </div>
              <div className="pt-2">
                <span className="text-[11px] font-mono text-[#73847B] uppercase block">ACTIVE LOAD OUTAGE</span>
                <h4 className="text-3xl font-mono font-bold text-[#0D3133]">
                  {incidents.filter(i => i.priority === "L1" && i.status !== "RESOLVED").length} Incidents
                </h4>
              </div>
            </div>

            {/* Bottom details */}
            <div className="pt-4 border-t border-[#E2E0DC]/40 grid grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[#73847B] uppercase block">Response Limit</span>
                <strong className="text-[#0D3133]">15 mins SLA</strong>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[#73847B] uppercase block">MTTR Target</span>
                <strong className="text-red-500">2.0 Hours Expected</strong>
              </div>
            </div>
          </div>

          {/* CARD L2 - High (Teal Theme Layout) */}
          <div 
            onMouseEnter={() => setHoveredPriorityCard("L2")}
            onMouseLeave={() => setHoveredPriorityCard(null)}
            className={`realtix-card border-[#E2E0DC]/80 flex flex-col justify-between h-72 transition-all relative overflow-hidden bg-white cursor-pointer ${
              hoveredPriorityCard === "L2" ? "border-[#0D3133] shadow-[0_15px_30px_rgba(13,49,51,0.08)] -translate-y-1.5" : ""
            }`}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="px-3.5 py-1 text-[10px] font-mono font-bold uppercase rounded-full bg-[#0D3133]/5 text-[#0D3133] border border-[#0D3133]/15">
                  L2 HIGH IMPEDE
                </span>
                <ShieldAlert className="w-5 h-5 text-[#0D3133]" />
              </div>
              <div className="pt-2">
                <span className="text-[11px] font-mono text-[#73847B] uppercase block">SYSTEM PERFORMANCE</span>
                <h4 className="text-3xl font-mono font-bold text-[#0D3133]">
                  {incidents.filter(i => i.priority === "L2" && i.status !== "RESOLVED").length} Engaged
                </h4>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E0DC]/40 grid grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[#73847B] uppercase block">Response Target</span>
                <strong className="text-[#0D3133]">60 mins limit</strong>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[#73847B] uppercase block">MTTR Target</span>
                <strong className="text-[#0D3133]">6.0 Hours Expected</strong>
              </div>
            </div>
          </div>

          {/* CARD L3 - Medium (Sage Theme Variant) */}
          <div 
            onMouseEnter={() => setHoveredPriorityCard("L3")}
            onMouseLeave={() => setHoveredPriorityCard(null)}
            className={`realtix-card border-[#E2E0DC]/80 flex flex-col justify-between h-72 transition-all relative overflow-hidden bg-white cursor-pointer ${
              hoveredPriorityCard === "L3" ? "border-zinc-400 shadow-[0_15px_30px_rgba(115,132,123,0.08)] -translate-y-1.5" : ""
            }`}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="px-3.5 py-1 text-[10px] font-mono font-bold uppercase rounded-full bg-stone-50 text-[#73847B] border border-[#E2E0DC]">
                  L3 DEGRADED
                </span>
                <Info className="w-5 h-5 text-[#73847B]" />
              </div>
              <div className="pt-2">
                <span className="text-[11px] font-mono text-[#73847B] uppercase block">MINOR NON-BLOCKING</span>
                <h4 className="text-3xl font-mono font-bold text-[#0D3133]">
                  {incidents.filter(i => i.priority === "L3" && i.status !== "RESOLVED").length} Tracked
                </h4>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E0DC]/40 grid grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[#73847B] uppercase block">Response Target</span>
                <strong className="text-[#0D3133]">24 hrs guideline</strong>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-[#73847B] uppercase block">MTTR Target</span>
                <strong className="text-[#73847B]">24.0 Hours Expected</strong>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 2: ESCALATION FLOW WORKFLOW
          ========================================== */}
      <section className="py-20 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">AUTOMATION ENGINE</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Stay Ahead Of Escalations</h2>
            <p className="realtix-body">Track inbound incident triage pipelines from automatic alert registrations down to secure code resolution protocols.</p>
          </div>

          {/* Workflow Interactive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            
            {/* Horizontal connect vectors */}
            <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-red-500/10 via-[#E69F50]/20 to-emerald-500/10 z-0">
              <div className="h-full bg-[#E69F50] animate-pulse" style={{ width: `${(activeWorkflowStep + 1) * 20}%` }} />
            </div>

            {[
              { step: 1, title: "Incident Created", desc: "Automated alert webhook parsed.", icon: Zap, bg: "bg-red-50", text: "text-red-500", border: "border-red-100" },
              { step: 2, title: "Assigned Queue", desc: "SRE node match verification.", icon: Info, bg: "bg-[#0D3133]/5", text: "text-[#0D3133]", border: "border-[#0D3133]/10" },
              { step: 3, title: "Escalated Loop", desc: "Automatic manager SLA notify.", icon: ShieldAlert, bg: "bg-amber-50", text: "text-[#E69F50]", border: "border-amber-100" },
              { step: 4, title: "Action Taken", desc: "Engineering debug and diagnostic.", icon: Terminal, bg: "bg-teal-50", text: "text-[#0D3133]", border: "border-teal-100" },
              { step: 5, title: "Resolved Clean", desc: "SLA compliance metric logged.", icon: CheckCircle2, bg: "bg-emerald-50", text: "text-emerald-500", border: "border-emerald-100" }
            ].map((node, index) => {
              const isCurrent = activeWorkflowStep === index;
              const IconComp = node.icon;
              return (
                <div 
                  key={node.step}
                  onClick={() => setActiveWorkflowStep(index)}
                  className={`bg-[#FAFAF9] border rounded-2xl p-6 relative z-10 text-left transition-all cursor-pointer ${
                    isCurrent 
                      ? "border-[#E69F50] bg-white shadow-md -translate-y-1" 
                      : "border-[#E2E0DC]/60 hover:border-zinc-300"
                  }`}
                >
                  {/* Visual pipeline ring */}
                  <div className="flex justify-between items-center mb-4">
                    <div className={`w-10 h-10 rounded-xl ${node.bg} ${node.text} ${node.border} border flex items-center justify-center`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-zinc-400">0{node.step}</span>
                  </div>

                  <h4 className="text-sm font-bold text-[#0D3133] font-sans">{node.title}</h4>
                  <p className="text-[11px] leading-relaxed text-[#73847B] pt-1">{node.desc}</p>
                  
                  {isCurrent && (
                    <div className="absolute -bottom-1 cursor-default left-1/2 -translate-x-1/2 w-3 h-3 bg-[#E69F50] rounded-full flex items-center justify-center">
                      <span className="h-2 w-2 bg-[#E69F50] animate-ping rounded-full" />
                    </div>
                  )}
                </div>
              );
            })}

          </div>

          {/* Secondary state information logs representing active state */}
          <div className="mt-8 p-5 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#E69F50] animate-ping" />
              <div className="text-left">
                <span className="text-[10px] font-mono text-[#73847B] block">ACTIVE REALTIX PIPELINE METRIC</span>
                <strong className="text-xs text-[#0D3133] leading-none">Automatic SLA Tiering Activated</strong>
              </div>
            </div>
            <p className="text-[11px] text-[#73847B] text-left md:col-span-2 leading-relaxed">
              When critical incidents bypass response goals, REALTIX automatically locks routing vectors and alerts on-call regional managers directly on mobile slack groups.
            </p>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 3: INCIDENT TREND ANALYTICS & GRID HEAT MAP
          ========================================== */}
      <section className="py-20 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-14 animate-fade-in">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">ANALYTIC TELEMETRY</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Identify Patterns Over Time</h2>
          <p className="realtix-body">Track, segment, and study core volume metrics with customized category matrices to prevent regression occurrences.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans text-xs text-zinc-800">
          
          {/* Left panel: Custom High Fidelity SVG Interactive Trend Chart */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#E2E0DC]/60 shadow-sm flex flex-col justify-between space-y-4">
            
            <div className="flex justify-between items-center border-b pb-3.5 border-[#E2E0DC]/40">
              <div className="text-left">
                <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">DISTRIBUTED VOLUME CHART</span>
                <strong className="text-sm font-bold text-[#0D3133]">Weighed Incident Entry Curves</strong>
              </div>

              {/* Chart tabs switcher */}
              <div className="bg-[#0D3133]/5 p-0.5 rounded-lg flex gap-1">
                <button 
                  onClick={() => setActiveTab("volume")}
                  className={`px-3 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                    activeTab === "volume" ? "bg-[#0D3133] text-white" : "text-[#0D3133]/80 hover:text-[#0D3133]"
                  }`}
                >
                  Count Volume
                </button>
                <button 
                  onClick={() => setActiveTab("mttr")}
                  className={`px-3 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                    activeTab === "mttr" ? "bg-[#0D3133] text-white" : "text-[#0D3133]/80 hover:text-[#0D3133]"
                  }`}
                >
                  MTTR (Hrs)
                </button>
              </div>
            </div>

            {/* Main Interactive Graph Arena */}
            <div className="h-64 relative w-full pt-4">
              
              {/* Background grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40 py-2">
                <div className="border-b border-[#E2E0DC] w-full text-right pr-2 text-[9px] text-[#73847B] font-mono">
                  {activeTab === "volume" ? "30 Total" : "6.0 Hours"}
                </div>
                <div className="border-b border-[#E2E0DC] w-full text-right pr-2 text-[9px] text-[#73847B] font-mono">
                  {activeTab === "volume" ? "20 Total" : "4.0 Hours"}
                </div>
                <div className="border-b border-[#E2E0DC] w-full text-right pr-2 text-[9px] text-[#73847B] font-mono">
                  {activeTab === "volume" ? "10 Total" : "2.0 Hours"}
                </div>
                <div className="text-right pr-2 text-[9px] text-[#73847B] font-mono">0 Target</div>
              </div>

              {/* Dynamic Coordinate Line Drawing using SVG */}
              <svg viewBox="0 0 450 180" className="w-full h-full overflow-visible z-10 relative">
                <defs>
                  <linearGradient id="gradientOverlay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D3133" stopOpacity="0.15"></stop>
                    <stop offset="100%" stopColor="#0D3133" stopOpacity="0.0"></stop>
                  </linearGradient>
                  <linearGradient id="sliderGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E69F50" stopOpacity="0.15"></stop>
                    <stop offset="100%" stopColor="#E69F50" stopOpacity="0.0"></stop>
                  </linearGradient>
                </defs>

                {activeTab === "volume" ? (
                  <>
                    {/* Plot coordinates: W1: 14, W2: 19, W3: 22, W4: 18, W5: 26, W6: dynamic */}
                    <path 
                      d={`M 15,116 L 95,91 L 175,76 L 255,96 L 335,56 L 415,${180 - (weeklyTrends[5].count * 5.2)}`} 
                      fill="none" 
                      stroke="#0D3133" 
                      strokeWidth="2.5" 
                      className="transition-all duration-500"
                    />
                    <path 
                      d={`M 15,116 L 95,91 L 175,76 L 255,96 L 335,56 L 415,${180 - (weeklyTrends[5].count * 5.2)} L 415,180 L 15,180 Z`} 
                      fill="url(#gradientOverlay)" 
                      className="transition-all duration-500"
                    />
                    {/* Glowing point items */}
                    {[
                      { cx: 15, cy: 116, val: "14 Items" },
                      { cx: 95, cy: 91, val: "19 Items" },
                      { cx: 175, cy: 76, val: "22 Items" },
                      { cx: 255, cy: 96, val: "18 Items" },
                      { cx: 335, cy: 56, val: "26 Items" },
                      { cx: 415, cy: 180 - (weeklyTrends[5].count * 5.2), val: `${weeklyTrends[5].count} Items` }
                    ].map((pt, i) => (
                      <g key={i} className="group cursor-pointer">
                        <circle cx={pt.cx} cy={pt.cy} r={i === 5 ? "5" : "4"} fill={i ===  5 ? "#E69F50" : "#0D3133"} />
                        <circle cx={pt.cx} cy={pt.cy} r="10" fill="transparent" className="hover:stroke-teal-800 hover:stroke-[1.5]" />
                      </g>
                    ))}
                  </>
                ) : (
                  <>
                    {/* MTTR Data coordinates: W1: 5.8, W2: 5.4, W3: 4.9, W4: 4.5, W5: 4.3, W6: 4.2 */}
                    <path 
                      d={`M 15,36 L 95,46 L 175,61 L 255,71 L 335,76 L 415,${180 - (avgResolutionTime * 25)}`} 
                      fill="none" 
                      stroke="#E69F50" 
                      strokeWidth="2.5" 
                      className="transition-all duration-500"
                    />
                    <path 
                      d={`M 15,36 L 95,46 L 175,61 L 255,71 L 335,76 L 415,${180 - (avgResolutionTime * 25)} L 415,180 L 15,180 Z`} 
                      fill="url(#sliderGradient)" 
                      className="transition-all duration-500"
                    />
                    {[
                      { cx: 15, cy: 36, val: "5.8 Hrs" },
                      { cx: 95, cy: 46, val: "5.4 Hrs" },
                      { cx: 175, cy: 61, val: "4.9 Hrs" },
                      { cx: 255, cy: 71, val: "4.5 Hrs" },
                      { cx: 335, cy: 76, val: "4.3 Hrs" },
                      { cx: 415, cy: 180 - (avgResolutionTime * 25), val: `${avgResolutionTime.toFixed(1)} Hrs` }
                    ].map((pt, i) => (
                      <g key={i}>
                        <circle cx={pt.cx} cy={pt.cy} r="4" fill="#E69F50" />
                        <circle cx={pt.cx} cy={pt.cy} r="8" fill="transparent" className="hover:stroke-amber-600 hover:stroke-[1.5]" />
                      </g>
                    ))}
                  </>
                )}
              </svg>

              {/* Bottom Week Names indicators */}
              <div className="flex justify-between items-center text-[10px] font-mono text-[#73847B] border-t border-[#E2E0DC]/40 pt-2 px-1">
                <span>Week 1 (W1)</span>
                <span>Week 2 (W2)</span>
                <span>Week 3 (W3)</span>
                <span>Week 4 (W4)</span>
                <span>Week 5 (W5)</span>
                <span className="text-[#E69F50] font-bold">Week 6 (W6)</span>
              </div>
            </div>

            <p className="text-[10px] tracking-wide font-mono text-center text-zinc-400 mt-2 border-t pt-2 max-w-sm mx-auto">
              ▲ Interactive Coordinates: Data tracks real-time outages created using simulation.
            </p>
          </div>

          {/* Right panel: Grid Heat Map showing incident density */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#E2E0DC]/60 shadow-sm flex flex-col justify-between space-y-6">
            
            <div className="border-b pb-3.5 border-[#E2E0DC]/40">
              <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">INCIDENTS FREQUENCY HEATGRID</span>
              <strong className="text-sm font-bold text-[#0D3133]">Categorized Weakpoint Breakdown</strong>
            </div>

            {/* Density Grid Cards map */}
            <div className="space-y-4">
              
              <div className="grid grid-cols-6 gap-2 text-center text-[10px] font-mono font-bold text-[#73847B] border-b pb-2">
                <span className="text-left col-span-2">Source Group</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
              </div>

              <div className="space-y-3">
                {categoryHeatMap.map((row) => (
                  <div key={row.category} className="grid grid-cols-6 gap-2 items-center text-left">
                    <span className="col-span-2 font-semibold text-[11px] text-[#0D3133] truncate pr-1">{row.category}</span>
                    <div className={`w-full h-7 rounded-lg ${getHeatMapColor(row.mon)} flex items-center justify-center`} />
                    <div className={`w-full h-7 rounded-lg ${getHeatMapColor(row.tue)} flex items-center justify-center`} />
                    <div className={`w-full h-7 rounded-lg ${getHeatMapColor(row.wed)} flex items-center justify-center`} />
                    <div className={`w-full h-7 rounded-lg ${getHeatMapColor(row.thu)} flex items-center justify-center`} />
                    <div className={`w-full h-7 rounded-lg ${getHeatMapColor(row.fri)} flex items-center justify-center`} />
                  </div>
                ))}
              </div>

            </div>

            {/* Color Legend indicators */}
            <div className="flex justify-between items-center bg-[#FAFAF9] px-4 py-2.5 rounded-xl border border-[#E2E0DC]/60 text-[10px] font-mono">
              <span className="text-[#73847B]">Density Scale:</span>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded bg-red-500/80 border border-red-500" />
                  <span>High (P1)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded bg-[#E69F50]/80 border border-[#E69F50]" />
                  <span>Medium</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded bg-emerald-500/40 border border-emerald-500/60" />
                  <span>Low</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 4: RESOLUTION METRICS
          ========================================== */}
      <section className="py-20 bg-[#FAFAF9] border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">PERFORMANCE TELEMETRY</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Measure Resolution Performance</h2>
            <p className="realtix-body">Inspect granular support key metrics. Watch totals adjust based on active customer support handling events.</p>
          </div>

          {/* Interactive Metric Widgets with counter toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Widget 1: Total Resolved */}
            <div 
              onClick={() => {
                setResolvedCount(prev => prev + 1);
                setAvgResolutionTime(prev => Math.max(2.1, prev - 0.1));
              }}
              className="bg-white border border-[#E2E0DC]/80 rounded-2xl p-6 hover:shadow-md hover:border-[#E69F50]/50 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start pb-4 border-b border-[#E2E0DC]/40 mb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase text-left">RESOLVED TODAY</span>
                  <p className="text-2xl font-mono font-bold text-emerald-600 pt-1">{resolvedCount} Incidents</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-[#73847B]">Click to simulate manual ticket resolution. Resolving tickets reduces MTTR speeds.</p>
            </div>

            {/* Widget 2: MTTR */}
            <div className="bg-white border border-[#E2E0DC]/80 rounded-2xl p-6 hover:shadow-md transition-all">
              <div className="flex justify-between items-start pb-4 border-b border-[#E2E0DC]/40 mb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase text-left">AVERAGE SPEED</span>
                  <p className="text-2xl font-mono font-bold text-[#0D3133] pt-1">{avgResolutionTime.toFixed(1)} Hours</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#0D3133]/5 border border-[#0D3133]/15 flex items-center justify-center text-[#0D3133]">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-[#73847B]">Average duration required across standard regional queues to trigger incident mitigation signatures.</p>
            </div>

            {/* Widget 3: Active Escalated */}
            <div 
              onClick={() => {
                setEscalatedCount(prev => prev + 1);
              }}
              className="bg-white border border-[#E2E0DC]/80 rounded-2xl p-6 hover:shadow-md hover:border-red-400/40 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start pb-4 border-b border-[#E2E0DC]/40 mb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase text-left">ESCALATED ISSUES</span>
                  <p className="text-2xl font-mono font-bold text-red-500 pt-1">{escalatedCount} Assigned</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                  <Workflow className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-[#73847B]">Click to escalate secondary indicators. High priority logs require specialized tier action handles.</p>
            </div>

            {/* Widget 4: SLA Targets */}
            <div className="bg-white border border-[#E2E0DC]/80 rounded-2xl p-6 hover:shadow-md transition-all">
              <div className="flex justify-between items-start pb-4 border-b border-[#E2E0DC]/40 mb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase text-left">SLA CRITICAL WARNINGS</span>
                  <p className="text-2xl font-mono font-bold text-[#E69F50] pt-1">{slaBreaches} Near Breaches</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-orange-50 border border-[#E69F50]/20 flex items-center justify-center text-[#E69F50]">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-[#73847B]">Total incident count nearing limit boundaries. Automations alert team monitors within 5 minutes bounds.</p>
            </div>

          </div>

          {/* Quick simulator stats logs */}
          <div className="mt-8 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0D3133]/5 text-[#0D3133] font-mono text-[10px] tracking-wide rounded-md border border-[#E2E0DC]/40">
              <Activity className="w-3.5 h-3.5 text-[#E69F50] animate-pulse" />
              <span>Telemetry Node status logging: 100% responsive, ready to accept custom trigger operations.</span>
            </span>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 5: DETAILED HISTORICAL TIMELINE & CUSTOM WORKLOG COMMENTS
          ========================================== */}
      <section className="py-20 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-14">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">TIMELINE DISPATCH</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Keep Full Incident History</h2>
          <p className="realtix-body">Study detailed workflow updates tracking engineering logs. Add audit custom log parameters in real-time beneath active incidents.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Timeline Feed selector: choosing an incident updates visual details */}
          <div className="lg:col-span-5 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl p-6 flex flex-col justify-between space-y-6">
            
            <div className="space-y-1.5 text-left border-b border-[#E2E0DC]/40 pb-3">
              <span className="text-[10px] font-mono font-bold text-[#73847B] block uppercase">SELECT INCIDENT TARGET</span>
              <strong className="text-sm font-bold text-[#0D3133]">Target Registry Files</strong>
            </div>

            <div className="space-y-3 max-h-[360px] overflow-y-auto no-scrollbar pt-1 pr-1">
              {incidents.map((inc) => {
                const isSelected = selectedIncidentId === inc.id;
                return (
                  <div 
                    key={inc.id}
                    onClick={() => setSelectedIncidentId(inc.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer text-left space-y-3 ${
                      isSelected 
                        ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md"
                        : "bg-white hover:bg-zinc-50 border-[#E2E0DC]/60 text-[#0D3133]"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-0.5">
                        <span className={`text-[9px] font-mono font-bold uppercase block ${isSelected ? "text-[#E69F50]" : "text-[#73847B]"}`}>{inc.id}</span>
                        <h4 className="text-xs font-bold leading-tight line-clamp-1">{inc.subject}</h4>
                      </div>
                      
                      <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${
                        isSelected 
                          ? "bg-white/10 text-white" 
                          : "bg-[#0D3133]/5 text-[#0D3133]"
                      }`}>
                        {inc.priority}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] pt-1">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          inc.status === "CRITICAL" ? "bg-red-500 animate-pulse" :
                          inc.status === "INVESTIGATING" ? "bg-amber-400" : "bg-emerald-500"
                        }`} />
                        <span className="capitalize">{inc.status.toLowerCase()}</span>
                      </div>

                      <span className="opacity-75">{inc.createdAt}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#0D3133]/5 p-3 rounded-xl border border-[#0D3133]/10 text-[11px] leading-relaxed text-[#73847B]">
              <strong>Security Protocol Warning:</strong> All operational timeline logs represent legally binding records verified by cryptography. Any modification dispatch incurs direct hash logging outputs.
            </div>

          </div>

          {/* Incident Activity panel: Shows actions, logs, allows comment injection */}
          <div className="lg:col-span-12 xl:col-span-7 bg-white border border-[#E2E0DC]/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6">
            
            <AnimatePresence mode="wait">
              {(() => {
                const inc = incidents.find(i => i.id === selectedIncidentId);
                if (!inc) return <div className="text-zinc-400">Select an active incident timeline log file.</div>;
                const logs = timelineLogs[inc.id] || [];

                return (
                  <motion.div 
                    key={inc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6 text-left"
                  >
                    
                    {/* Log block header */}
                    <div className="flex flex-wrap justify-between items-start gap-4 border-b border-[#E2E0DC]/40 pb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#E69F50] bg-orange-50 px-2 py-0.5 rounded border border-orange-100">{inc.id}</span>
                          <span className="text-xs font-mono font-medium text-[#73847B]">{inc.category} Category</span>
                        </div>
                        <h3 className="text-base font-bold text-[#0D3133] tracking-tight">{inc.subject}</h3>
                      </div>

                      {/* Action buttons on timeline log */}
                      {inc.status !== "RESOLVED" && (
                        <button 
                          onClick={() => resolveIncident(inc.id)}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-[10px] uppercase font-bold tracking-wider rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Resolve Node</span>
                        </button>
                      )}
                    </div>

                    {/* Metadata boxes */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-1.5 border-b border-[#E2E0DC]/20">
                      <div>
                        <span className="text-[9px] font-mono text-[#73847B] block uppercase">OPERATIONAL OWNER</span>
                        <div className="flex items-center gap-1.5 pt-0.5">
                          <span className="w-4 h-4 rounded-full bg-[#0D3133]/5 text-[#0D3133] text-[9px] font-mono font-bold flex items-center justify-center">{inc.avatar}</span>
                          <strong className="text-xs">{inc.assignedTo}</strong>
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-[#73847B] block uppercase">ELAPSED GAP</span>
                        <strong className="text-xs text-[#0D3133] block pt-0.5">{inc.elapsedTime}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-[#73847B] block uppercase">IMPACT BOUNDS</span>
                        <strong className="text-xs text-[#0D3133] block pt-0.5 truncate max-w-[150px]">{inc.impactScope}</strong>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-[#73847B] block uppercase">SUPPLEMENTARY LOG OVERVIEW</span>
                      <p className="text-xs leading-relaxed text-[#73847B]">{inc.description}</p>
                    </div>

                    {/* Sequential timeline trace visually rendered */}
                    <div className="space-y-4 pt-2">
                      <span className="text-[9px] font-mono text-[#73847B] block uppercase">CHRONOLOGICAL AUDIT CHAIN</span>
                      
                      <div className="space-y-3 max-h-[170px] overflow-y-auto no-scrollbar relative pl-3 border-l border-[#E2E0DC]">
                        {logs.map((log, index) => (
                          <div key={index} className="relative space-y-0.5">
                            {/* Dot indicator */}
                            <div className="absolute -left-[16.5px] top-[14px] w-2 h-2 rounded-full bg-[#0D3133] border-4 border-white" />
                            
                            <div className="bg-[#FAFAF9] p-2.5 rounded-xl border border-[#E2E0DC]/50 text-left space-y-1 text-xs">
                              <div className="flex justify-between items-center text-[10px] text-[#73847B]">
                                <span className="font-semibold">{log.author}</span>
                                <span className="font-mono">{log.time}</span>
                              </div>
                              <p className="text-[11px] leading-relaxed text-[#0D3133]">{log.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Log comment adder and Dispatch message */}
                    <form onSubmit={handlePostComment} className="pt-2 border-t border-[#E2E0DC]/40 space-y-2">
                      <span className="text-[9px] font-mono text-[#73847B] block uppercase">APPEND TO ACTION TIMELINE</span>
                      
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={customLogText}
                          onChange={(e) => setCustomLogText(e.target.value)}
                          placeholder="Draft update trace (e.g., 'Initiated secondary server rotation routines...')"
                          className="flex-1 text-xs px-3.5 py-2 rounded-lg border border-[#E2E0DC] focus:outline-none focus:border-[#0D3133]"
                        />
                        <button 
                          type="submit"
                          className="px-4 py-2 bg-[#0D3133] hover:bg-[#164347] text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5 text-[#E69F50]" />
                          <span>Dispatch Log</span>
                        </button>
                      </div>
                    </form>

                  </motion.div>
                );
              })()}
            </AnimatePresence>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 6: SPECIFIC VALUE BENEFITS
          ========================================== */}
      <section className="py-20 bg-white border-b border-[#E2E0DC]/50 md:py-24">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">BUSINESS ADVANTAGES</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Designed For Complete Operational Clarity</h2>
            <p className="realtix-body">Empower SRE teams to isolate issues, track performance anomalies, and sustain absolute SLA compliance benchmarks.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Benefit Component 1 */}
            <div className="realtix-card border-[#E2E0DC]/50 p-7 bg-[#FAFAF9] flex flex-col justify-between h-56 hover:shadow-md hover:border-[#E69F50]/40 transition-[transform,shadow,border]">
              <div className="w-10 h-10 rounded-xl bg-[#0D3133]/5 text-[#E69F50] flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 text-left">
                <h4 className="text-base font-bold text-[#0D3133]">Improve Visibility</h4>
                <p className="text-xs text-[#73847B] leading-relaxed">Centralize distributed database, application, and billing warnings into unified high-fidelity live feeds.</p>
              </div>
            </div>

            {/* Benefit Component 2 */}
            <div className="realtix-card border-[#E2E0DC]/50 p-7 bg-[#FAFAF9] flex flex-col justify-between h-56 hover:shadow-md hover:border-[#E69F50]/40 transition-[transform,shadow,border]">
              <div className="w-10 h-10 rounded-xl bg-[#0D3133]/5 text-[#0D3133] flex items-center justify-center">
                <Workflow className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 text-left">
                <h4 className="text-base font-bold text-[#0D3133]">Reduce Escalation Risks</h4>
                <p className="text-xs text-[#73847B] leading-relaxed">Auto-trigger priority routing loops and alert regional standby technical leads within seconds of SLA breaches.</p>
              </div>
            </div>

            {/* Benefit Component 3 */}
            <div className="realtix-card border-[#E2E0DC]/50 p-7 bg-[#FAFAF9] flex flex-col justify-between h-56 hover:shadow-md hover:border-[#E69F50]/40 transition-[transform,shadow,border]">
              <div className="w-10 h-10 rounded-xl bg-[#0D3133]/5 text-[#0D3133] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 text-left">
                <h4 className="text-base font-bold text-[#0D3133]">Faster Issue Resolution</h4>
                <p className="text-xs text-[#73847B] leading-relaxed">Reduce overall MTTR speeds by providing engineers with instant contextual logs, timelines, and auto-compiled diagnostics.</p>
              </div>
            </div>

            {/* Benefit Component 4 */}
            <div className="realtix-card border-[#E2E0DC]/50 p-7 bg-[#FAFAF9] flex flex-col justify-between h-56 hover:shadow-md hover:border-[#E69F50]/40 transition-[transform,shadow,border]">
              <div className="w-10 h-10 rounded-xl bg-[#0D3133]/5 text-[#0D3133] flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 text-left">
                <h4 className="text-base font-bold text-[#0D3133]">Better Operational Insights</h4>
                <p className="text-xs text-[#73847B] leading-relaxed">Examine categorized incident data distributions to discover core architecture vulnerabilities and prevent regression blocks.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 7: ACCORDION FAQ BLOCK
          ========================================== */}
      <section className="py-20 max-w-4xl mx-auto px-6 text-left">
        
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">REVERSES & COMPLIANCE RULES</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Frequently Answered Questions</h2>
          <p className="realtix-body max-w-xl mx-auto text-center">Uncover technical configuration queries resolving how REALTIX isolates SLA risks and automates critical reporting loops.</p>
        </div>

        <div className="space-y-4">
          
          {[
            {
              q: "How are incidents prioritized?",
              a: "REALTIX classifies incidents using three main priority levels: L1 (Critical structural block outages with direct global impact, requiring immediate 15-minute response bounds), L2 (High degrade barriers restricting key elements, with 60-minute bounds), and L3 (Medium/Low degradation warnings on minor system nodes, solved on operational standby schedules)."
            },
            {
              q: "Can escalation workflows be configured?",
              a: "Yes. Using customized JSON threshold rules, you can map automatic priority escalation workflows. For instance, if an L2 ticket remains unassigned for 15 minutes, REALTIX auto-escalates it to an active L1 queue, notifying standby managers and establishing an audit footprint concurrently."
            },
            {
              q: "Can incident trends be tracked over long horizons?",
              a: "Yes. REALTIX includes historical analytical modules tracking weekly and monthly incident frequencies. Users can segment failures by category (e.g., Auth, Database, Webhooks) and day, charting exact operational patterns over rolling multi-month intervals."
            },
            {
              q: "Are SLA response metrics automatically included in audits?",
              a: "Absolutely. SLA response goals, actual validation gap times, and final resolution intervals are permanently locked into the incident registry. SRE leads can compile and export detailed PDF weekly summaries reporting exact tier compliance ratings."
            }
          ].map((item, index) => {
            const isOpen = faqOpenIndex === index;
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl border border-[#E2E0DC]/80 overflow-hidden transition-colors hover:border-zinc-300"
              >
                <button 
                  onClick={() => setFaqOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left text-sm font-bold text-[#0D3133]"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#E69F50]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#73847B]" />
                  )}
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs leading-relaxed text-[#73847B] border-t border-zinc-100">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

        </div>

      </section>

      {/* ==========================================
          SECTION 8: CALL TO ACTION (CTA)
          ========================================== */}
      <section className="bg-[#0D3133] text-white py-16 md:py-20 relative overflow-hidden">
        {/* Subtle grid background overlay */}
        <div className="absolute inset-0 realtix-grid-texture opacity-10 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#E69F50]/5 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">GET STARTED NOW</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight font-sans max-w-2xl mx-auto leading-tight">
              Gain Better Visibility Into Critical Issues Today
            </h2>
            <p className="text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed">
              Equip your DevOps, SRE, and support teams with modern incident reporting systems to scale customer trust with absolute transparency.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button 
              onClick={() => navigateTo("/signup")}
              className="px-6 py-4 rounded-xl text-xs font-bold font-mono tracking-wider uppercase text-[#0D3133] bg-[#E69F50] hover:bg-[#E69F50]/90 hover:scale-103 transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
            >
              <span>Initialize Workspace</span>
              <span className="bg-[#0D3133]/15 text-[#0D3133] px-1.5 py-0.5 rounded text-[8px] font-mono font-bold">14-Days trial</span>
            </button>
            <button 
              onClick={() => navigateTo("/contact")}
              className="px-6 py-4 rounded-xl text-xs font-bold font-mono tracking-wider uppercase text-white bg-transparent border border-white hover:bg-white/10 hover:border-white transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Book Developer Demonstration</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E69F50]" />
            </button>
          </div>

          <p className="text-[11px] text-zinc-400">
            No credit card credentials collected. Setup automatic slack feeds in 5 minutes bounds.
          </p>
        </div>
      </section>

    </div>
  );
};

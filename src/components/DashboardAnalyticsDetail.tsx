import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, TrendingUp, Users, ThumbsUp, AlertCircle, Sparkles, 
  ArrowRight, ShieldCheck, Zap, Laptop, ArrowRightLeft, Clock, CheckCircle2, 
  FileText, Play, RefreshCw, Download, Filter, Eye, Award, 
  Flame, Inbox, ShieldAlert, Cpu, Bell, HelpCircle, ChevronRight, ChevronDown
} from "lucide-react";

// --- TYPES & INTERFACES ---
interface AgentWorkload {
  name: string;
  avatar: string;
  workload: number; // 0 to 100
  activeTickets: number;
  avgResponseTime: string;
  availability: "Available" | "On Call" | "Meeting" | "Busy";
  role: string;
}

interface LeaderboardAgent {
  rank: number;
  name: string;
  avatar: string;
  resolved: number;
  avgResponse: number; // in mins
  csat: number; // percentage
  region: string;
}

export const DashboardAnalyticsDetail: React.FC<{ navigateTo: (path: string) => void }> = ({ navigateTo }) => {
  
  // ==========================================
  // STATE MANAGEMENT & COUNTER STEP Tickers
  // ==========================================
  const [openTicketsValue, setOpenTicketsValue] = useState<number>(0);
  const [resolvedTodayValue, setResolvedTodayValue] = useState<number>(0);
  const [avgResolutionValue, setAvgResolutionValue] = useState<number>(0);
  const [csatValue, setCsatValue] = useState<number>(0);
  const [escalationsValue, setEscalationsValue] = useState<number>(0);

  // Trigger loading count-up simulations on mount
  useEffect(() => {
    let duration = 800; // ms
    let startTime = performance.now();

    const animateCounters = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad
      const easedProgress = progress * (2 - progress);

      setOpenTicketsValue(Math.floor(easedProgress * 482));
      setResolvedTodayValue(Math.floor(easedProgress * 126));
      setAvgResolutionValue(parseFloat((easedProgress * 3.2).toFixed(1)));
      setCsatValue(Math.floor(easedProgress * 92));
      setEscalationsValue(Math.floor(easedProgress * 14));

      if (progress < 1) {
        requestAnimationFrame(animateCounters);
      }
    };

    requestAnimationFrame(animateCounters);
  }, []);

  // ==========================================
  // FEEDBACKS / FLOATING NOTIFICATIONS SYSTEM
  // ==========================================
  const [activeAlerts, setActiveAlerts] = useState<string[]>([]);
  const [alertIndex, setAlertIndex] = useState<number>(0);

  const customAlertPool = [
    "📈 Operational Insight: CSAT increased by 1.8% in last weekly assessment.",
    "⚠️ Workload Alert: 2 agents are currently exceeding target SLA queue volumes.",
    "📋 Weekly Report Compiled: SRE incident resolution metrics output generated successfully.",
    "💡 Tip of the Day: Setting SLA automation triggers reduces customer waiting time by 42%!"
  ];

  const triggerMockAlert = () => {
    const nextAlert = customAlertPool[alertIndex];
    setActiveAlerts(prev => [nextAlert, ...prev.slice(0, 2)]);
    setAlertIndex(prev => (prev + 1) % customAlertPool.length);
  };

  const removeAlert = (idx: number) => {
    setActiveAlerts(prev => prev.filter((_, i) => i !== idx));
  };

  // ==========================================
  // CONTAINER METRICS SWITCHER (PREVIEW WORKSPACE)
  // ==========================================
  const [currentSelectedMetricView, setCurrentSelectedMetricView] = useState<"Workload" | "CSAT" | "Leaderboard" | "Spreadsheet">("Workload");

  // ==========================================
  // SECTION 2: WORKLOAD BALANCE MECHANICS
  // ==========================================
  const [agents, setAgents] = useState<AgentWorkload[]>([
    { name: "Sarah Connor", avatar: "SC", workload: 88, activeTickets: 28, avgResponseTime: "8 mins", availability: "On Call", role: "Database Engineer" },
    { name: "Priya Roy", avatar: "PR", workload: 92, activeTickets: 31, avgResponseTime: "6 mins", availability: "Busy", role: "SRE Consultant" },
    { name: "Michael Chang", avatar: "MC", workload: 62, activeTickets: 19, avgResponseTime: "11 mins", availability: "Meeting", role: "DevOps Architect" },
    { name: "John Davis", avatar: "JD", workload: 45, activeTickets: 12, avgResponseTime: "14 mins", availability: "Available", role: "Network Tech" },
    { name: "Alex Mercer", avatar: "AM", workload: 25, activeTickets: 6, avgResponseTime: "16 mins", availability: "Available", role: "Cloud Support" }
  ]);

  const [selectedAgentIndex, setSelectedAgentIndex] = useState<number>(0);

  // Dynamic Workload Balance simulation triggers
  const [isBalancing, setIsBalancing] = useState<boolean>(false);
  const [hasBalanced, setHasBalanced] = useState<boolean>(false);

  const triggerWorkloadBalanceSimulation = () => {
    if (isBalancing) return;
    setIsBalancing(true);

    // After 1.2s delay, shift tickets from Priya & Sarah to John & Alex
    setTimeout(() => {
      setAgents(prev => prev.map(agent => {
        if (agent.name === "Priya Roy") {
          return { ...agent, workload: 65, activeTickets: 20, availability: "Available" };
        }
        if (agent.name === "Sarah Connor") {
          return { ...agent, workload: 58, activeTickets: 18, availability: "Available" };
        }
        if (agent.name === "John Davis") {
          return { ...agent, workload: 55, activeTickets: 16 };
        }
        if (agent.name === "Alex Mercer") {
          return { ...agent, workload: 48, activeTickets: 14 };
        }
        return agent;
      }));
      setIsBalancing(false);
      setHasBalanced(true);

      // Trigger relevant floating alert
      setActiveAlerts(prev => ["⚡ Workload automatically rebalanced! Shifted 21 active high-prio queues to low-load team-members.", ...prev]);
    }, 1200);
  };

  const handleResetWorkloads = () => {
    setAgents([
      { name: "Sarah Connor", avatar: "SC", workload: 88, activeTickets: 28, avgResponseTime: "8 mins", availability: "On Call", role: "Database Engineer" },
      { name: "Priya Roy", avatar: "PR", workload: 92, activeTickets: 31, avgResponseTime: "6 mins", availability: "Busy", role: "SRE Consultant" },
      { name: "Michael Chang", avatar: "MC", workload: 62, activeTickets: 19, avgResponseTime: "11 mins", availability: "Meeting", role: "DevOps Architect" },
      { name: "John Davis", avatar: "JD", workload: 45, activeTickets: 12, avgResponseTime: "14 mins", availability: "Available", role: "Network Tech" },
      { name: "Alex Mercer", avatar: "AM", workload: 25, activeTickets: 6, avgResponseTime: "16 mins", availability: "Available", role: "Cloud Support" }
    ]);
    setHasBalanced(false);
  };

  const currentSelectedAgent = agents[selectedAgentIndex] || agents[0];

  // Helper function to return proper colors
  const getWorkloadStyle = (load: number) => {
    if (load <= 45) return { text: "Normal", color: "bg-emerald-500", textCl: "text-emerald-600 bg-emerald-50 border-emerald-150" };
    if (load <= 75) return { text: "High", color: "bg-[#E69F50]", textCl: "text-amber-600 bg-amber-50 border-amber-150" };
    return { text: "Overloaded", color: "bg-red-500 animate-pulse", textCl: "text-red-600 bg-red-50 border-red-150" };
  };

  // ==========================================
  // SECTION 3: CSAT GRAPHS METRIC INTERACTIVE
  // ==========================================
  const [csatTargetHoverMonth, setCsatTargetHoverMonth] = useState<string | null>(null);

  const csatChartData = [
    { month: "Jan", score: 88, tickets: 1140 },
    { month: "Feb", score: 89, tickets: 1180 },
    { month: "Mar", score: 91, tickets: 1250 },
    { month: "Apr", score: 89, tickets: 1090 },
    { month: "May", score: 92, tickets: 1320 }
  ];

  // ==========================================
  // SECTION 4: LEADERBOARD COLUMN SORT MANAGER
  // ==========================================
  const [leaderboardSortedBy, setLeaderboardSortedBy] = useState<"resolved" | "csat" | "response">("resolved");
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardAgent[]>([
    { rank: 1, name: "Sarah Connor", avatar: "SC", resolved: 148, avgResponse: 9, csat: 98, region: "Europe Hub-West" },
    { rank: 2, name: "Michael Chang", avatar: "MC", resolved: 132, avgResponse: 12, csat: 96, region: "APAC Hub-East" },
    { rank: 3, name: "John Davis", avatar: "JD", resolved: 124, avgResponse: 15, csat: 94, region: "US Hub-North" }
  ]);

  const handleLeaderboardSort = (by: "resolved" | "csat" | "response") => {
    setLeaderboardSortedBy(by);
    let sortedList = [...leaderboardData];
    if (by === "resolved") {
      sortedList.sort((a, b) => b.resolved - a.resolved);
    } else if (by === "csat") {
      sortedList.sort((a, b) => b.csat - a.csat);
    } else {
      sortedList.sort((a, b) => a.avgResponse - b.avgResponse);
    }
    
    // Assing ranks based on sorting order
    const updatedWithRank = sortedList.map((item, id) => ({
      ...item,
      rank: id + 1
    }));
    setLeaderboardData(updatedWithRank);
  };

  // ==========================================
  // SECTION 5: REPORT GENERATOR WIZARD
  // ==========================================
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);
  const [generatedReportTimestamp, setGeneratedReportTimestamp] = useState<string | null>(null);

  const handleRunReportWizard = () => {
    if (isGeneratingReport) return;
    setIsGeneratingReport(true);
    setGeneratedReportTimestamp(null);
    setTimeout(() => {
      setIsGeneratingReport(false);
      const currentTime = new Date().toLocaleTimeString();
      setGeneratedReportTimestamp(currentTime);
      // Push alert
      setActiveAlerts(prev => [`📊 New SRE Performance report compiled at ${currentTime}`, ...prev]);
    }, 1800);
  };

  // ==========================================
  // SECTION 7: FAQ MANAGER
  // ==========================================
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const faqs = [
    {
      q: "Can support dashboards be customized for different user tiers?",
      a: "Yes. Role-based layouts allow admins to create tailored telemetry views. Assign different visibility structures for engineering specialists, support managers, and external partners easily."
    },
    {
      q: "How frequently do the workload and CSAT metrics update?",
      a: "Workload distribution updates instantaneously as tickets route through routers. Customer Satisfaction scores compute in real-time as users submit responses to post-resolution email hooks."
    },
    {
      q: "Can reports and operational dashboards be exported externally?",
      a: "Absolutely. Export raw metrics, incident logs, leaderboard standings, and SLA response summaries into compliant CSV, Excel, or JSON formats in a single click."
    },
    {
      q: "Is real-time traffic monitoring safe without manual configuration?",
      a: "Yes. System metrics monitor incoming traffic volume automatically. If ticket volume surpasses specified team capacity bounds, an instant Slack trigger alerts managers."
    }
  ];

  return (
    <div className="realtix-bg-system-polished text-[#0D3133]">
      
      {/* ==========================================
          HERO SECTION WITH HIGH END PORTALS MESH
          ========================================== */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-28 border-b border-[#E2E0DC]/50">
        <div className="absolute inset-0 realtix-grid-texture opacity-30 pointer-events-none" />
        
        {/* Soft elegant neon-like meshes */}
        <div className="absolute top-1/4 left-[10%] w-[350px] h-[350px] rounded-full bg-[#E69F50]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-[#0D3133]/5 blur-[160px] pointer-events-none" />

        {/* Dynamic active floating alert center inside page header container */}
        <div className="max-w-7xl mx-auto px-6 mb-8 relative z-20">
          <AnimatePresence>
            {activeAlerts.length > 0 ? (
              <div className="flex flex-col gap-2 max-w-xl">
                {activeAlerts.map((alert, idx) => (
                  <motion.div 
                    key={alert}
                    initial={{ opacity: 0, x: -30, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    exit={{ opacity: 0, x: 30, height: 0 }}
                    className="flex justify-between items-center gap-3 bg-[#0D3133] text-white px-4 py-2.5 rounded-xl border border-white/10 shadow-lg text-xs font-mono font-medium"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
                      <span>{alert}</span>
                    </div>
                    <button 
                      onClick={() => removeAlert(idx)}
                      className="text-white/40 hover:text-white font-bold ml-2 text-[10px]"
                    >
                      Dismiss
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="h-0" />
            )}
          </AnimatePresence>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 text-left">
          
          {/* Left Block detailing information context */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full bg-[#FAF5EE] border border-[#E69F50]/25 text-[#E69F50] text-[11px] font-mono tracking-wider uppercase font-semibold">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>SUPPORT TELEMETRY STATION</span>
            </div>

            <div className="space-y-4">
              <h1 className="realtix-hero-heading text-[#0D3133] font-bold">
                Get Real-Time Visibility Across Support Teams
              </h1>
              <p className="realtix-body text-base max-w-[480px]">
                Track operational workloads, ticket levels, customer satisfaction scores, and team response rankings inside one intelligent operations dashboard.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a 
                href="#operational-metrics-section"
                className="realtix-btn-primary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                <span>Explore Live Metrics</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </a>
              <button 
                onClick={triggerMockAlert}
                className="realtix-btn-secondary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                <Bell className="w-4 h-4 text-[#0D3133]" />
                <span>Simulate Load Event</span>
              </button>
            </div>

            <div className="flex items-center gap-3 pt-2 text-[11px] font-mono text-[#73847B]">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Syncs natively with your Slack domains and Zendesk platforms.</span>
            </div>
          </div>

          {/* Right Interface Mockup (Telemetry Portal Preview Card) */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 backdrop-blur-xl rounded-[24px] border border-[#E2E0DC] shadow-[0_22px_60px_rgba(13,49,51,0.06)] p-6 md:p-8 space-y-6 relative overflow-hidden">
              
              {/* Fake top app bar */}
              <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#E69F50] animate-ping" />
                  <span className="text-[10px] font-mono uppercase font-bold text-[#73847B]">SYSTEM MONITORS ACTIVE</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="text-[9px] font-mono bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-bold border border-emerald-100">ALL OUTPOSTS LIVE</span>
                </div>
              </div>

              {/* Header metrics values inside preview */}
              <div className="grid grid-cols-3 gap-3 border-b border-[#E2E0DC]/30 pb-4">
                <div className="text-left">
                  <span className="text-[9px] font-mono text-[#73847B] font-bold block uppercase">Open Incidents</span>
                  <strong className="text-xl font-bold font-mono text-[#0D3133]">482</strong>
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-[#73847B] font-bold block uppercase">CSAT Performance</span>
                  <strong className="text-xl font-bold font-mono text-[#E69F50]">92.4%</strong>
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-[#73847B] font-bold block uppercase">Average Res</span>
                  <strong className="text-xl font-bold font-mono text-emerald-600">3.2 Hrs</strong>
                </div>
              </div>

              {/* Navigation metric tabs inside preview mockup */}
              <div className="flex border-b border-stone-100 font-mono text-[10px] gap-2">
                <button 
                  onClick={() => setCurrentSelectedMetricView("Workload")}
                  className={`pb-2.5 font-bold border-b-2 ${currentSelectedMetricView === "Workload" ? "border-[#0D3133] text-[#0D3133]" : "border-transparent text-zinc-400"}`}
                >
                  Workloads
                </button>
                <button 
                  onClick={() => setCurrentSelectedMetricView("CSAT")}
                  className={`pb-2.5 font-bold border-b-2 ${currentSelectedMetricView === "CSAT" ? "border-[#0D3133] text-[#0D3133]" : "border-transparent text-zinc-400"}`}
                >
                  CSAT Trends
                </button>
                <button 
                  onClick={() => setCurrentSelectedMetricView("Leaderboard")}
                  className={`pb-2.5 font-bold border-b-2 ${currentSelectedMetricView === "Leaderboard" ? "border-[#0D3133] text-[#0D3133]" : "border-transparent text-zinc-400"}`}
                >
                  Leaderboards
                </button>
              </div>

              {/* Simulated Inner Pane of Telemetry Dashboard */}
              <div className="min-h-[140px] text-left">
                {currentSelectedMetricView === "Workload" && (
                  <div className="space-y-3 animate-fade-in text-xs font-sans">
                    <div className="flex justify-between items-center bg-[#FAFAF9] p-2 rounded-xl border border-[#E2E0DC]/50">
                      <span className="font-semibold text-[#0D3133]">Sarah Connor (SRE)</span>
                      <span className="font-mono text-[10px] text-red-600 bg-red-50 px-2 py-0.5 rounded-full font-bold border border-red-100">88% Load</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#FAFAF9] p-2 rounded-xl border border-[#E2E0DC]/50">
                      <span className="font-semibold text-[#0D3133]">Priya Roy (Database)</span>
                      <span className="font-mono text-[10px] text-red-600 bg-red-50 px-2 py-0.5 rounded-full font-bold border border-red-100">92% Load</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#FAFAF9] p-2 rounded-xl border border-[#E2E0DC]/50">
                      <span className="font-semibold text-[#0D3133]">John Davis (Network)</span>
                      <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold border border-emerald-100">45% Load</span>
                    </div>
                  </div>
                )}

                {currentSelectedMetricView === "CSAT" && (
                  <div className="space-y-2.5 animate-fade-in text-xs font-sans">
                    <div className="flex items-center justify-between">
                      <span className="text-[#0D3133] font-semibold">Active Client Poll Outcomes (May)</span>
                      <span className="font-mono text-emerald-600 font-bold">Excellent (+3.4%)</span>
                    </div>
                    <div className="flex items-center gap-1.5 w-full h-5 bg-stone-100 rounded overflow-hidden">
                      <div className="bg-emerald-500 h-full text-[9px] font-mono text-white text-center font-bold" style={{ width: "88%" }}>88% POS</div>
                      <div className="bg-[#E69F50] h-full text-[9px] font-mono text-white text-center font-bold" style={{ width: "9%" }}>9% NEU</div>
                      <div className="bg-red-500 h-full text-[9px] font-mono text-white text-center font-bold" style={{ width: "3%" }}>3% NEG</div>
                    </div>
                    <p className="text-[10px] text-[#73847B]">Computed from 1,320 transaction responses across standard SLA routes.</p>
                  </div>
                )}

                {currentSelectedMetricView === "Leaderboard" && (
                  <div className="space-y-2 animate-fade-in text-xs font-sans">
                    <div className="flex items-center justify-between p-2 bg-gradient-to-r from-[#FAF5EE] to-white border border-[#E2E0DC] rounded-xl">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 bg-[#E69F50] text-white text-[10px] font-mono font-bold flex items-center justify-center rounded-full">1</span>
                        <strong className="text-[#0D3133]">Sarah Connor</strong>
                      </div>
                      <span className="font-mono text-emerald-600 font-bold">148 Tickets Resolved</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white border border-[#E2E0DC] rounded-xl">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 bg-zinc-200 text-[#0D3133] text-[10px] font-mono font-bold flex items-center justify-center rounded-full">2</span>
                        <strong className="text-[#0D3133]">Michael Chang</strong>
                      </div>
                      <span className="font-mono text-emerald-600 font-bold">132 Tickets Resolved</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick workload simulation link inside mockup bar */}
              <div className="pt-2 border-t border-[#E2E0DC]/30 flex justify-between items-center text-[10px] font-mono text-[#73847B]">
                <span>Weekly Operational target Met: 99.1%</span>
                <span className="text-[#E69F50] font-bold">92% Overall Score</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 1: OPERATIONAL OVERVIEW
          ========================================== */}
      <section id="operational-metrics-section" className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50 scroll-mt-24">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">REALTIME STATISTICS</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Monitor Support Operations in Real Time</h2>
          <p className="realtix-body">Track, isolate, and evaluate core performance statistics of your distributed outposts instantly.</p>
        </div>

        {/* Big widgets grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">

          {/* Widget 1: Open Tickets */}
          <div className="p-6 bg-white border border-[#E2E0DC]/70 rounded-2xl shadow-xs hover:border-[#E69F50] transition-all relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#E69F50]" />
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider">Open Tickets</span>
              <Inbox className="w-4 h-4 text-zinc-400 group-hover:text-[#E69F50] transition-colors" />
            </div>
            <h3 className="text-4xl font-bold font-mono text-[#0D3133] tracking-tight">{openTicketsValue}</h3>
            <p className="text-[10px] text-[#73847B] mt-2 font-sans">Active active queues needing immediate attention.</p>
          </div>

          {/* Widget 2: Resolved Today */}
          <div className="p-6 bg-white border border-[#E2E0DC]/70 rounded-2xl shadow-xs hover:border-emerald-500 transition-all relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider">Resolved Today</span>
              <CheckCircle2 className="w-4 h-4 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
            </div>
            <h3 className="text-4xl font-bold font-mono text-emerald-600 tracking-tight">{resolvedTodayValue}</h3>
            <p className="text-[10px] text-[#73847B] mt-2 font-sans">Support queries successfully handled this period.</p>
          </div>

          {/* Widget 3: Average Resolution */}
          <div className="p-6 bg-white border border-[#E2E0DC]/70 rounded-2xl shadow-xs hover:border-indigo-500 transition-all relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider">Avg Resolution</span>
              <Clock className="w-4 h-4 text-zinc-400 group-hover:text-indigo-500 transition-colors" />
            </div>
            <h3 className="text-4xl font-bold font-mono text-indigo-600 tracking-tight">{avgResolutionValue} h</h3>
            <p className="text-[10px] text-[#73847B] mt-2 font-sans">Mean closure times for high compliance rules.</p>
          </div>

          {/* Widget 4: CSAT Rating */}
          <div className="p-6 bg-white border border-[#E2E0DC]/70 rounded-2xl shadow-xs hover:border-violet-500 transition-all relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-violet-500" />
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider">CSAT Score</span>
              <ThumbsUp className="w-4 h-4 text-zinc-400 group-hover:text-violet-500 transition-colors" />
            </div>
            <h3 className="text-4xl font-bold font-mono text-[#0D3133] tracking-tight">{csatValue}%</h3>
            <p className="text-[10px] text-[#73847B] mt-2 font-sans">User satisfaction level on verified returns.</p>
          </div>

          {/* Widget 5: Active Escalations */}
          <div className="p-6 bg-white border border-[#E2E0DC]/70 rounded-2xl shadow-xs hover:border-red-500 transition-all relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider">Escalations</span>
              <ShieldAlert className="w-4 h-4 text-zinc-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-4xl font-bold font-mono text-red-600 tracking-tight">{escalationsValue}</h3>
            <p className="text-[10px] text-[#73847B] mt-2 font-sans">SLA breaches and emergency L3 tier overrides.</p>
          </div>

        </div>

      </section>

      {/* ==========================================
          SECTION 2: AGENT WORKLOAD MONITORING & CONTROL
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">CAPACITY PLANNING</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Balance Team Workloads Efficiently</h2>
            <p className="realtix-body">Identify overloaded specialists instantly. Dynamically balance assignees before queue delays trigger contractual SLA warnings.</p>
          </div>

          {/* Interactive Workload Workbench layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left side list of operators */}
            <div className="lg:col-span-7 bg-[#FAFAF9] border border-[#E2E0DC]/80 p-6 md:p-8 rounded-3xl space-y-6 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="pb-3 border-b border-[#E2E0DC]/50 flex justify-between items-center">
                  <div>
                    <h3 className="text-base font-bold text-[#0D3133]">Workspace On-Duty Roster</h3>
                    <p className="text-[11px] text-[#73847B]">Click each individual agent card to inspect specific server queues.</p>
                  </div>
                  
                  {/* Balancing active trigger buttons */}
                  {!hasBalanced ? (
                    <button 
                      onClick={triggerWorkloadBalanceSimulation}
                      disabled={isBalancing}
                      className="px-4 py-2 bg-[#E69F50] hover:bg-[#E69F50]/90 text-[#0D3133] hover:text-[#0D3133] disabled:opacity-75 font-mono text-[10px] font-bold uppercase rounded-lg border border-[#E69F50]/30 flex items-center gap-2 cursor-pointer transition-all"
                    >
                      {isBalancing ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Balancing Queues...</span>
                        </>
                      ) : (
                        <>
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          <span>Simulate Auto-Balance</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button 
                      onClick={handleResetWorkloads}
                      className="px-4 py-2 bg-[#0D3133] hover:bg-[#0D3133]/90 text-white font-mono text-[10px] font-bold uppercase rounded-lg flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset Simulation</span>
                    </button>
                  )}
                </div>

                {/* Agents list elements */}
                <div className="space-y-3 font-sans text-xs">
                  {agents.map((agent, index) => {
                    const isSelected = selectedAgentIndex === index;
                    const meta = getWorkloadStyle(agent.workload);

                    return (
                      <div 
                        key={agent.name}
                        onClick={() => setSelectedAgentIndex(index)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                          isSelected 
                            ? "bg-white border-[#E69F50] shadow-md scale-[1.01]" 
                            : "bg-[#FAFAF9] hover:bg-zinc-50 border-[#E2E0DC]/65"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#0D3133] text-white flex items-center justify-center font-mono font-bold text-xs uppercase">
                            {agent.avatar}
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-[#0D3133]">{agent.name}</h4>
                            <span className="text-[10px] text-[#73847B]">{agent.role}</span>
                          </div>
                        </div>

                        {/* Workload Status Bar and text detail */}
                        <div className="w-full sm:w-64 space-y-1 text-left sm:text-right">
                          <div className="flex justify-between items-center text-[10px] font-mono">
                            <span className="text-zinc-400">Target Queue Capacity:</span>
                            <span className={`px-2 py-0.2 border rounded text-[9px] font-bold uppercase ${meta.textCl}`}>{meta.text} ({agent.workload}%)</span>
                          </div>
                          <div className="h-2 w-full bg-stone-200/50 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full transition-all duration-1000 ${meta.color}`} style={{ width: `${agent.workload}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#E2E0DC]/50 pt-4 text-center">
                <span className="text-[10px] font-mono text-[#73847B]">
                  💡 <strong>Tip</strong>: Sarah and Priya are overloaded. Click **Simulate Auto-Balance** above to witness our automated routing engine distribute tickets from overloaded agents to available agents.
                </span>
              </div>

            </div>

            {/* Right side Detail active console */}
            <div className="lg:col-span-5 bg-[#FAFAF9] border border-[#E2E0DC]/80 p-6 rounded-3xl space-y-6 text-left flex flex-col justify-between h-full">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase block">AGENT TELEMETRY DETAILS</span>
                  <h3 className="text-lg font-bold text-[#0D3133] font-sans">Active Focus Inspector</h3>
                </div>

                <div className="space-y-4">
                  
                  {/* Big Operator Avatar header */}
                  <div className="flex items-center gap-4 bg-white p-4 border border-[#E2E0DC]/60 rounded-2xl">
                    <div className="w-12 h-12 bg-[#0D3133] text-white text-base font-bold font-mono flex items-center justify-center rounded-2xl">
                      {currentSelectedAgent.avatar}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#0D3133]">{currentSelectedAgent.name}</h4>
                      <span className="text-xs text-zinc-400">{currentSelectedAgent.role}</span>
                    </div>
                  </div>

                  {/* Detail list rows */}
                  <div className="space-y-2.5 text-xs">
                    
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-[#73847B]">Status Availability</span>
                      <span className="font-bold text-[#0D3133] bg-[#E2E0DC]/50 px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase">
                        {currentSelectedAgent.availability}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-[#73847B]">Active Ticket Limit</span>
                      <strong className="font-mono text-sm text-[#0D3133]">{currentSelectedAgent.activeTickets} Incidents</strong>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-[#73847B]">Average SLA Response Speed</span>
                      <strong className="font-mono text-xs text-[#0D3133]">{currentSelectedAgent.avgResponseTime}</strong>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-[#73847B]">Assigned Outpost Node</span>
                      <span className="font-mono text-[10px] uppercase font-bold text-[#E69F50]">REALTIX-OUTPOST-EU-A</span>
                    </div>

                  </div>

                </div>
              </div>

              <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-2xl text-xs space-y-1 pb-4">
                <div className="flex items-center gap-1.5 text-[#E69F50] font-bold">
                  <Flame className="w-4 h-4 fill-[#E69F50]/20" />
                  <span className="text-[10px] font-mono uppercase font-bold">OVERLOAD CAPACITY FORECAST</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#73847B]">
                  System predicts Sarah Conner lacks capacity to absorb regional PostgreSQL migration outages. Balancing will protect overall ticket SLAs.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 3: CSAT RATINGS GAUGE & MONTH CHART
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">QUALITY COMPLIANCE</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Measure Customer Satisfaction</h2>
          <p className="realtix-body">Track human happiness and query ratings instantly. Evaluate positive sentiment cycles over robust week-to-week parameters.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: CSAT gauge visual */}
          <div className="lg:col-span-4 bg-white border border-[#E2E0DC]/80 p-6 md:p-8 rounded-3xl flex flex-col justify-between text-center relative overflow-hidden">
            
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase block text-center">OVERALL RATING INDEX</span>
              <h3 className="text-base font-bold text-[#0D3133]">Continuous Daily CSAT</h3>
            </div>

            {/* Circular SVG CSAT progress gauge */}
            <div className="w-40 h-40 relative mx-auto py-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="rgba(13,49,51,0.04)" strokeWidth="12" fill="transparent" />
                <circle 
                  cx="80" 
                  cy="80" 
                  r="70" 
                  stroke="#E69F50" 
                  strokeWidth="12" 
                  fill="transparent" 
                  strokeDasharray={439} 
                  strokeDashoffset={439 - (439 * 92) / 100}
                  strokeLinecap="round" 
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center font-sans">
                <span className="text-3xl font-bold font-mono text-[#0D3133]">92%</span>
                <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase">EXCELLENT</span>
              </div>
            </div>

            {/* Sub indices positive neutral negative parameters */}
            <div className="grid grid-cols-3 gap-2 text-xs pt-4 border-t">
              <div className="bg-emerald-50/50 p-2.5 border rounded-xl">
                <span className="text-[9px] text-[#73847B] font-mono block">POSITIVE</span>
                <span className="text-sm font-bold font-mono text-emerald-600">88%</span>
              </div>
              <div className="bg-amber-50/50 p-2.5 border rounded-xl">
                <span className="text-[9px] text-[#73847B] font-mono block">NEUTRAL</span>
                <span className="text-sm font-bold font-mono text-[#E69F50]">9%</span>
              </div>
              <div className="bg-red-50/50 p-2.5 border rounded-xl">
                <span className="text-[9px] text-[#73847B] font-mono block">NEGATIVE</span>
                <span className="text-sm font-bold font-mono text-red-650">3%</span>
              </div>
            </div>

          </div>

          {/* Right panel: Monthly Trend SVG graph */}
          <div className="lg:col-span-8 bg-[#FAFAF9] border border-[#E2E0DC]/80 p-6 md:p-8 rounded-3xl flex flex-col justify-between">
            
            <div>
              <div className="pb-3 border-b flex justify-between items-center flex-wrap gap-2 mb-6">
                <div>
                  <h3 className="text-base font-bold text-[#0D3133]">Monthly Satisfaction Score Trend</h3>
                  <p className="text-[11px] text-[#73847B]">Hover points to inspect exact parameters of resolved schedules.</p>
                </div>
                <span className="text-[10px] font-mono text-zinc-400">Total Surveys Parsed: 5,980</span>
              </div>

              {/* Handcoded elegant SVG line/bar chart representing scores */}
              <div className="h-44 w-full relative pt-2">
                
                {/* Simulated Grid Background Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                  <div className="border-b" />
                  <div className="border-b" />
                  <div className="border-b" />
                  <div className="border-b" />
                </div>

                {/* Main dynamic SVG container */}
                <svg className="w-full h-full overflow-visible" viewBox="0 0 500 120" preserveAspectRatio="none">
                  {/* Area fill under trend lines */}
                  <path 
                    d="M 50 80 L 150 75 L 250 50 L 350 70 L 450 40 L 450 120 L 50 120 Z" 
                    fill="url(#trendGrad)"
                    opacity="0.1"
                  />

                  {/* Main Line path */}
                  <path 
                    d="M 50 80 L 150 75 L 250 50 L 350 70 L 450 40" 
                    fill="none" 
                    stroke="#0D3133" 
                    strokeWidth="3.5" 
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Dot anchors inside SVG */}
                  {csatChartData.map((d, id) => {
                    const coordX = 50 + id * 100;
                    // Score range 88 to 92 translates to y coordinates
                    const coordsY = [80, 75, 50, 70, 40];
                    const coordY = coordsY[id];
                    const isHovered = csatTargetHoverMonth === d.month;

                    return (
                      <g key={d.month}>
                        <circle 
                          cx={coordX} 
                          cy={coordY} 
                          r={isHovered ? 7 : 4.5} 
                          fill="#E69F50" 
                          stroke="#0D3133" 
                          strokeWidth={isHovered ? 2.5 : 1.5}
                          className="cursor-pointer transition-all duration-150"
                          onMouseEnter={() => setCsatTargetHoverMonth(d.month)}
                          onMouseLeave={() => setCsatTargetHoverMonth(null)}
                        />
                      </g>
                    );
                  })}

                  {/* Gradients declaration */}
                  <defs>
                    <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E69F50" />
                      <stop offset="100%" stopColor="#FAFAF9" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* X Axis month details */}
                <div className="flex justify-between px-6 pt-3 mt-1 font-mono text-[10px] text-[#73847B]">
                  {csatChartData.map((d) => (
                    <span key={d.month}>{d.month} ({d.score}%)</span>
                  ))}
                </div>

              </div>
            </div>

            {/* Hover details display console details */}
            <div className="mt-8 pt-4 border-t border-[#E2E0DC]/50 min-h-[42px] flex justify-between items-center text-xs">
              {csatTargetHoverMonth ? (
                (() => {
                  const data = csatChartData.find(d => d.month === csatTargetHoverMonth);
                  return (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      className="flex items-center gap-4 text-xs font-sans text-[#0D3133]"
                    >
                      <span className="font-mono text-[#E69F50] font-bold uppercase">{csatTargetHoverMonth} SUMMARY:</span>
                      <span>CSAT Average Rating: <strong className="font-mono text-[#0D3133]">{data?.score}%</strong></span>
                      <span className="text-[#73847B]">• Total Surveys logged: <strong className="font-mono text-[#0D3133]">{data?.tickets}</strong></span>
                    </motion.div>
                  );
                })()
              ) : (
                <span className="text-[#73847B] text-[11px] font-sans">
                  ▲ Hover over metric coordinates points on line chart to inspect survey response values per month.
                </span>
              )}

              <span className="text-[10px] font-mono text-[#E69F50] font-bold">REALTIX ANALYTICS PRO</span>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 4: PERFORMANCE LEADERBOARDS
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">TOP PERFORMERS</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Recognize Top Performance</h2>
            <p className="realtix-body">Review operational accomplishments and response efficiency. Toggle metrics headers below to sort ranks dynamically.</p>
          </div>

          {/* Interactive Leaderboard layout */}
          <div className="bg-[#FAFAF9] border border-[#E2E0DC]/80 rounded-[24px] p-6 md:p-8 space-y-6">
            
            <div className="flex justify-between items-center pb-4 border-b border-[#E2E0DC]/60 flex-wrap gap-4 font-sans text-xs">
              <div>
                <h3 className="text-base font-bold text-[#0D3133]">Quarterly Support leaderboard</h3>
                <p className="text-[11px] text-[#73847B]">Select metrics header columns below to change hierarchy ranking sorting instantly.</p>
              </div>

              {/* Quick info tag */}
              <div className="flex items-center gap-2 font-mono text-[10px] text-[#E69F50] bg-[#FAF5EE] border border-[#E69F50]/20 px-3 py-1 rounded-full font-bold">
                <Award className="w-4 h-4" />
                <span>Rewards: Sarah Connor leading this phase</span>
              </div>
            </div>

            {/* Responsive Table visual */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs text-[#0D3133] border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-[#E2E0DC]/50 text-zinc-400 font-mono text-[10px]">
                    <th className="py-3 px-4 uppercase tracking-wider">Rank</th>
                    <th className="py-3 px-4 uppercase tracking-wider">Agent Details</th>
                    <th 
                      onClick={() => handleLeaderboardSort("resolved")}
                      className={`py-3 px-4 uppercase tracking-wider cursor-pointer group ${leaderboardSortedBy === "resolved" ? "text-[#0D3133] font-bold" : "hover:text-[#0D3133]"}`}
                    >
                      <span className="flex items-center gap-1.5">
                        Resolved Tickets 
                        <Filter className="w-3 h-3 text-[#E69F50] opacity-80" />
                      </span>
                    </th>
                    <th 
                      onClick={() => handleLeaderboardSort("response")}
                      className={`py-3 px-4 uppercase tracking-wider cursor-pointer group ${leaderboardSortedBy === "response" ? "text-[#0D3133] font-bold" : "hover:text-[#0D3133]"}`}
                    >
                      <span className="flex items-center gap-1.5">
                        Avg Response Time
                        <Filter className="w-3 h-3 text-[#E69F50] opacity-80" />
                      </span>
                    </th>
                    <th 
                      onClick={() => handleLeaderboardSort("csat")}
                      className={`py-3 px-4 uppercase tracking-wider cursor-pointer group ${leaderboardSortedBy === "csat" ? "text-[#0D3133] font-bold" : "hover:text-[#0D3133]"}`}
                    >
                      <span className="flex items-center gap-1.5">
                        CSAT Percentage
                        <Filter className="w-3 h-3 text-[#E69F50] opacity-80" />
                      </span>
                    </th>
                    <th className="py-3 px-4 uppercase tracking-wider">Assigned Region</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboardData.map((item, idx) => (
                    <motion.tr 
                      key={item.name}
                      layout
                      transition={{ duration: 0.3 }}
                      className="border-b border-[#E2E0DC]/30 hover:bg-stone-50 transition-colors"
                    >
                      <td className="py-4 px-4 font-mono font-bold">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                          item.rank === 1 ? "bg-[#FAF5EE] text-[#E69F50] border border-[#E69F50]/25" : "bg-zinc-200/55 text-[#0D3133]"
                        }`}>
                          #{item.rank}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#0D3133] text-white flex items-center justify-center font-mono font-bold text-[10px]">
                            {item.avatar}
                          </div>
                          <div>
                            <strong className="text-[#0D3133] text-xs font-semibold block">{item.name}</strong>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono font-bold">{item.resolved} Incidents</td>
                      <td className="py-4 px-4 font-mono text-[#E69F50] font-semibold">{item.avgResponse} Mins</td>
                      <td className="py-4 px-4 font-mono font-bold text-emerald-600">{item.csat}% CSAT</td>
                      <td className="py-4 px-4 text-zinc-500 font-normal">{item.region}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-4 border-t flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-[#73847B]">
              <span>▲ Sorting rank indicators automatically updates as metrics parameters are targeted.</span>
              <button 
                onClick={() => handleResetWorkloads()}
                className="text-[#E69F50] hover:underline uppercase font-bold"
              >
                Reset sorting list matrices
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 5: REPORTS & BUSINESS INSIGHTS (REPORT RUN GENERATOR Sandbox)
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">BUSINESS INTELLIGENCE</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Generate Actionable Insights</h2>
          <p className="realtix-body">Convert customer logs, ticket queues, and resolution speed into legally compliant, auditable business spreadsheets.</p>
        </div>

        {/* Sandbox container with dark sleek background styling */}
        <div className="bg-[#0D3133] text-white/90 rounded-[32px] p-8 md:p-12 relative overflow-hidden shadow-lg border border-white/10">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#E69F50]/10 to-transparent rounded-bl-full pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-[#FAF5EE]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 font-sans text-xs">
            
            {/* Left Column information and button generator */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-[#E69F50] px-3.5 py-1 rounded-full text-[10px] font-mono font-semibold">
                <Cpu className="w-4 h-4" />
                <span>INTELLIGENT INSIGHTS SYSTEM</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-sans text-white">Automated Reports Builder</h3>
                <p className="text-[#73847B] max-w-lg leading-relaxed text-xs">
                  Compile comprehensive performance audits. The SRE compiler evaluates ticket logs and outlines bottlenecks, productivity scores, and client satisfaction summaries inside a ready-to-export document.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={handleRunReportWizard}
                  disabled={isGeneratingReport}
                  className="px-6 py-3.5 bg-[#E69F50] hover:bg-[#E69F50]/90 text-[#0D3133] disabled:opacity-75 font-mono text-xs font-bold uppercase rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isGeneratingReport ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Compiling Telemetry...</span>
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4" />
                      <span>Compile Operational Report</span>
                    </>
                  )}
                </button>
                
                {generatedReportTimestamp && (
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
                    ✔ Generated at {generatedReportTimestamp}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
                <span>Spreadsheet complies automatically with standard ISO-27001 auditing frameworks.</span>
              </div>
            </div>

            {/* Right Column visualization card of report dashboard assets */}
            <div className="lg:col-span-6 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="pb-3 border-b border-white/10 flex justify-between items-center text-[10px] font-mono">
                <span className="text-zinc-400">AVAILABLE EXPORT MODULES</span>
                <span className="text-[#E69F50] font-bold">ALL MODULES ACTIVE</span>
              </div>

              {/* Module cards blocks */}
              <div className="space-y-3 font-sans text-xs">
                
                {[
                  { title: "Weekly Incident Vol Trends", spec: "Resolution metrics by team node bounds", icon: TrendingUp },
                  { title: "Quarterly Workload Balance Sheets", spec: "Schedules and capacity parameters logs", icon: Users },
                  { title: "Monthly CSAT Client Feedbacks", spec: "Full transcript and sentiment outcomes", icon: ThumbsUp }
                ].map((item) => (
                  <div key={item.title} className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between hover:border-[#E69F50]/55 transition-all text-left">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white">
                        <item.icon className="w-4 h-4 text-[#E69F50]" />
                      </div>
                      <div>
                        <strong className="block text-white text-[11px] font-bold font-sans">{item.title}</strong>
                        <span className="text-[10px] text-zinc-400 block">{item.spec}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setActiveAlerts(prev => [`📥 Triggered direct export download for: ${item.title}`, ...prev]);
                      }}
                      className="p-1 px-2.5 bg-white/5 hover:bg-[#E69F50]/20 text-white font-mono text-[9px] font-bold rounded uppercase cursor-pointer"
                    >
                      Download
                    </button>
                  </div>
                ))}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 6: BENEFITS UNIT DETAILS
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">BUSINESS ADVANTAGE</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Smarter Operations for Support Teams</h2>
            <p className="realtix-body">Transform performance statistics into distinct financial and productivity advantages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Improve visibility", desc: "Gain total transparency into workload allocation schedules, pipeline bottlenecks, and daily ticket spikes.", label: "TELEMETRY" },
              { title: "Balance workloads", desc: "Protect operators against exhaustion cycles by shifting active tickets before SLA warnings trigger.", label: "OPERATIONS" },
              { title: "Increase productivity", desc: "Analyze resolved counts, speed, and client satisfaction levels to reward high-performing specialists.", label: "PERFORMANCE" },
              { title: "Make informed decisions", desc: "Back up resource requests and personnel expansion plans using raw, verifiable historical CSAT trends.", label: "INTELLIGENT" }
            ].map((node) => (
              <div 
                key={node.title}
                className="realtix-card border-[#E2E0DC]/70 p-6 flex flex-col justify-between h-64 hover:border-[#E69F50] hover:bg-[#FAFAF9]"
              >
                <div className="space-y-4">
                  <span className="text-[9px] font-mono bg-[#0D3133]/5 text-[#0D3133] border border-[#0D3133]/10 px-2 py-0.5 rounded font-bold uppercase">{node.label}</span>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-[#0D3133] font-sans">{node.title}</h4>
                    <p className="text-[11px] leading-relaxed text-[#73847B]">{node.desc}</p>
                  </div>
                </div>

                <div className="pt-3 border-t text-[10px] font-mono font-bold text-[#E69F50] flex justify-between items-center cursor-pointer">
                  <span>Learn parameters</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 7: FAQ ACCORDION COMPONENT
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">RESOURCES CENTER</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Frequently Asked Metrics Questions</h2>
          <p className="realtix-body">Answers to common queries regarding support telemetry integration layouts.</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4 font-sans text-xs">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;

            return (
              <div 
                key={faq.q}
                className="bg-white border border-[#E2E0DC]/80 rounded-2xl overflow-hidden transition-all duration-250 cursor-pointer text-left shadow-xs"
                onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
              >
                {/* Question Row header */}
                <div className="p-5 flex justify-between items-center hover:bg-stone-50/50">
                  <strong className="text-sm font-[600] text-[#0D3133] font-sans">{faq.q}</strong>
                  <div className="w-5 h-5 bg-stone-100 text-[#0D3133] rounded-full flex items-center justify-center">
                    {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </div>
                </div>

                {/* Explanation Answer body */}
                {isOpen && (
                  <div className="p-5 pt-0 border-t border-[#E2E0DC]/40 bg-[#FAFAF9]/40 text-[#73847B] leading-relaxed text-xs">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </section>

      {/* ==========================================
          SECTION 8: CTA FOOTER SECTION
          ========================================== */}
      <section className="py-24 text-center bg-white relative overflow-hidden">
        
        {/* Soft background vectors */}
        <div className="absolute inset-0 realtix-grid-texture opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#E69F50]/5 blur-[200px] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-6 relative z-10 space-y-8">
          <div className="space-y-4">
            <h2 className="realtix-hero-heading text-[#0D3133] font-bold">
              Make Smarter Decisions with Better Insights
            </h2>
            <p className="realtix-body text-base max-w-[550px] mx-auto">
              Ready to arm your organization with premium support telemetry, automated workload rebalancers, and real-time CSAT tracking? Lock in your outpost trial credentials today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch justify-center sm:items-center gap-4 pt-2">
            <button 
              onClick={() => navigateTo("/contact")}
              className="realtix-btn-primary flex items-center justify-center gap-2 font-semibold h-[52px] px-8"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
            <button 
              onClick={() => navigateTo("/contact")}
              className="realtix-btn-secondary flex items-center justify-center gap-2 font-semibold h-[52px] px-8"
            >
              <span>Book Live Demo</span>
            </button>
          </div>

          <div className="pt-4 text-[10px] font-mono text-[#73847B]">
            ▲ No technical lock-in boundaries. Cancel online or re-tier allocations at any interval.
          </div>
        </div>

      </section>

    </div>
  );
};

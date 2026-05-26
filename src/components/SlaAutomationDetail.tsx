import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sliders, Clock, AlertTriangle, ShieldCheck, CheckCircle2, 
  ChevronRight, ChevronDown, ChevronUp, Bell, RefreshCw, Zap, Calendar, 
  Play, Settings, Plus, Info, Award, Users, ArrowRightLeft, 
  Cpu, ArrowRight, BookOpen, Layers, UserCheck, Flame, Hourglass, 
  Sparkles, Check, Server, Workflow
} from "lucide-react";

// --- TYPES & INTERFACES ---
interface SlaPolicy {
  id: string;
  name: string;
  description: string;
  responseTime: string;
  resolutionTime: string;
  status: "Active" | "Draft" | "Suspended";
  targetScore: string;
  color: string;
}

interface PriorityRule {
  level: "Low" | "Medium" | "High" | "Critical";
  responseTime: string;
  resolutionTime: string;
  workflow: string;
  description: string;
  badgeColor: string;
  icon: React.ReactNode;
}

export const SlaAutomationDetail: React.FC<{ navigateTo: (path: string) => void }> = ({ navigateTo }) => {
  // ==========================================
  // STATE MANAGEMENT
  // ==========================================

  // For Priority selection interactive block
  const [selectedPriority, setSelectedPriority] = useState<"Low" | "Medium" | "High" | "Critical">("Critical");

  // Real-time ticking Countdown state for the Premium Preview Board
  const [timeLeftSec, setTimeLeftSec] = useState<number>(719); // 11 mins 59 secs
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeftSec(prev => (prev > 0 ? prev - 1 : 719));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdownStr = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Interaction: Actionable Notification Alerts Flow
  const [alerts, setAlerts] = useState<Array<{ id: string; text: string; type: "warning" | "success" | "info" }>>([
    { id: "1", text: "⚡ SLA Warning: Ticket #TKT-402 on-call threshold breached.", type: "warning" },
    { id: "2", text: "✅ Resolution Goal Met: #SAML-SSO resolved within 14 minutes.", type: "success" }
  ]);

  const addSimulatedAlert = () => {
    const alertPool = [
      { text: "🚨 Escalation Activated: Critical incident rerouted to Dev Group B.", type: "warning" as const },
      { text: "📊 SLA Goal Adjusted: Enterprise client queue targets tightened.", type: "info" as const },
      { text: "🚀 Workflow Completed: SRE failover routine resolved successfully.", type: "success" as const },
      { text: "🕒 Target Alert: Priority high ticket approaching 30m warning line.", type: "warning" as const }
    ];
    const item = alertPool[Math.floor(Math.random() * alertPool.length)];
    const newAlert = { id: Date.now().toString(), text: item.text, type: item.type };
    setAlerts(prev => [newAlert, ...prev.slice(0, 3)]);
  };

  const removeAlert = (id: string) => {
    setAlerts(prev => prev.filter(x => x.id !== id));
  };

  const [hoveredSlaIndex, setHoveredSlaIndex] = useState<string | null>(null);

  // SLA policies list
  const policies: SlaPolicy[] = [
    {
      id: "sla-crit",
      name: "Critical Incident SLA",
      description: "Applies to system outages, server failures, and key merchant blocking bugs.",
      responseTime: "15 minutes",
      resolutionTime: "2 hours",
      status: "Active",
      targetScore: "99.8%",
      color: "border-red-500 bg-red-50/50"
    },
    {
      id: "sla-high",
      name: "High Priority SLA",
      description: "Secures performance issues, database lags, and security warnings.",
      responseTime: "30 minutes",
      resolutionTime: "4 hours",
      status: "Active",
      targetScore: "98.5%",
      color: "border-amber-500 bg-amber-50/50"
    },
    {
      id: "sla-gen",
      name: "General Support SLA",
      description: "Directs regular customer queries, configuration help, and product queries.",
      responseTime: "2 hours",
      resolutionTime: "24 hours",
      status: "Active",
      targetScore: "95.0%",
      color: "border-emerald-500 bg-emerald-50/50"
    },
    {
      id: "sla-req",
      name: "Service Request SLA",
      description: "Guides feature additions, manual credit limits, and credentials changes.",
      responseTime: "4 hours",
      resolutionTime: "48 hours",
      status: "Active",
      targetScore: "92.0%",
      color: "border-sky-500 bg-teal-50/30"
    }
  ];

  // Priority configuration rules
  const priorities: PriorityRule[] = [
    {
      level: "Low",
      responseTime: "4 Hours",
      resolutionTime: "72 Hours",
      workflow: "Route standard inquiries to regional help desks.",
      description: "Non-disruptive support, cosmetic bugs, standard questions.",
      badgeColor: "bg-stone-100 text-stone-700 border-stone-200",
      icon: <Check className="w-4 h-4 text-stone-600" />
    },
    {
      level: "Medium",
      responseTime: "2 Hours",
      resolutionTime: "24 Hours",
      workflow: "Route product bugs to Level-2 specialist pool.",
      description: "Partial degradation, minor operational bypasses, feature failures.",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: <Info className="w-4 h-4 text-blue-600" />
    },
    {
      level: "High",
      responseTime: "30 Minutes",
      resolutionTime: "4 Hours",
      workflow: "Notify active support leads. Ring secondary Slack warning channel.",
      description: "Severe degradation, critical features inaccessible, major capacity leak.",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      icon: <AlertTriangle className="w-4 h-4 text-amber-600" />
    },
    {
      level: "Critical",
      responseTime: "15 Minutes",
      resolutionTime: "2 Hours",
      workflow: "Paging systems sirens active. Auto-create Slack response warzooms.",
      description: "Production out, total customer isolation, critical financial flow blockage.",
      badgeColor: "bg-red-50 text-red-700 border-red-200",
      icon: <Flame className="w-3.5 h-3.5 text-red-600 animate-pulse" />
    }
  ];

  // FAQ Expanders state
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  // Workflow Automation Simulator States
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const workflowEngineSteps = [
    { title: "Ticket Ingested", desc: "Customer submits critical API outage report via web portal.", icon: <Plus className="w-4 h-4" /> },
    { title: "Classify Priority", desc: "AI examines logs & flags severity: Level Critical", icon: <Sliders className="w-4 h-4" /> },
    { title: "Target SLA Injected", desc: "Critical SLA policy attached. Response timer starts at 15m count.", icon: <Clock className="w-4 h-4" /> },
    { title: "Specialist Assignment", desc: "SRE On-Duty lead is assigned within 30 seconds.", icon: <Users className="w-4 h-4" /> },
    { title: "Outpost Alarm Run", desc: "If system remains unassigned after 10m, warning triggered.", icon: <Bell className="w-4 h-4 text-red-500 animate-bounce" /> },
    { title: "Automatic Resolve", desc: "Database backup node mounted. Close ticket, update records.", icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" /> }
  ];

  const handleSimulateEngineStep = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(0);
    
    const interval = setInterval(() => {
      setSimStep(prev => {
        if (prev < workflowEngineSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setIsSimulating(false);
          // Highlight success alert
          const item = { id: Date.now().toString(), text: "🎉 Simulated Workflow Run completed flawlessly!", type: "success" as const };
          setAlerts(prevAlerts => [item, ...prevAlerts]);
          return prev;
        }
      });
    }, 1500);
  };

  return (
    <div className="realtix-bg-system-polished text-[#0D3133]">
      
      {/* ==========================================
          HERO SECTION WITH SOFT MESH GRADIENTS & SUBTLE BLURS
          ========================================== */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-28 border-b border-[#E2E0DC]/50 bg-[#FAFAF9]/40">
        <div className="absolute inset-0 realtix-grid-texture opacity-25 pointer-events-none" />
        
        {/* Soft elegant neon-like mesh blur background circles */}
        <div className="absolute top-10 left-10 w-[400px] h-[400px] rounded-full bg-[#E69F50]/5 blur-[100px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full bg-[#0D3133]/5 blur-[150px] pointer-events-none" />
        
        {/* Subtle grid line overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#FAFAF9_80%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 text-left">
          
          {/* LEFT COLUMN: HERO INFORMATION */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full bg-[#FAF5EE] border border-[#E69F50]/25 text-[#E69F50] text-[11px] font-mono tracking-wider uppercase font-semibold">
              <Workflow className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span>INTELLIGENT ROUTING & SLA ENGINE</span>
            </div>

            <div className="space-y-4">
              <h1 className="realtix-hero-heading text-[#0D3133] font-bold">
                Never Miss Deadlines With Intelligent SLA Automation
              </h1>
              <p className="realtix-body text-base max-w-[480px]">
                Automatically prioritize tickets, trigger escalations, monitor business hours, and ensure service commitments stay on track with zero manual overhead.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a 
                href="#policy-management-section"
                className="realtix-btn-primary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                <span>Define SLA Policies</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </a>
              <button 
                onClick={addSimulatedAlert}
                className="realtix-btn-secondary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                <Zap className="w-4 h-4 text-[#0D3133]" />
                <span>Simulate Warning Event</span>
              </button>
            </div>

            <div className="flex items-center gap-3 pt-2 text-[11px] font-mono text-[#73847B]">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Complies with ISO 27001, SOC2 Type II SLA parameters.</span>
            </div>
          </div>

          {/* RIGHT COLUMN: PREMIUM WORKFLOW DASHBOARD VIEW (GLASS) */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 backdrop-blur-xl rounded-[24px] border border-[#E2E0DC] shadow-[0_22px_60px_rgba(13,49,51,0.06)] p-6 md:p-8 space-y-6 relative overflow-hidden">
              
              {/* app bar mockup */}
              <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[10px] font-mono uppercase font-bold text-[#73847B]">ACTIVE TIMELINE RUNNING</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-[9px] font-mono bg-red-50 text-red-600 px-2 py-0.5 rounded font-bold border border-red-100">1 BREACH WARNING</span>
                  <span className="text-[9px] font-mono bg-[#FAF5EE] text-[#E69F50] px-2 py-0.5 rounded font-bold border border-[#E69F50]/20">SLA SECURE</span>
                </div>
              </div>

              {/* Central components preview columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Active SLA states */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">ACTIVE SERVICE POLICIES</span>
                  
                  <div className="p-3 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-xl space-y-2 text-left">
                    <div className="flex justify-between items-center">
                      <strong className="text-xs text-[#0D3133]">Critical Incidence (A1)</strong>
                      <span className="text-[9px] font-mono bg-red-50 text-red-600 px-1.5 rounded font-bold">15m Limit</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-[#73847B]">Status</span>
                      <span className="text-emerald-600 font-bold font-mono">Running</span>
                    </div>
                    <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-red-500 h-full rounded-full" style={{ width: "84%" }} />
                    </div>
                  </div>

                  <div className="p-3 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-xl space-y-2 text-left">
                    <div className="flex justify-between items-center">
                      <strong className="text-xs text-[#0D3133]">High Priority (A2)</strong>
                      <span className="text-[9px] font-mono bg-amber-50 text-amber-600 px-1.5 rounded font-bold">30m Limit</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-[#73847B]">Status</span>
                      <span className="text-emerald-600 font-bold font-mono">Running</span>
                    </div>
                    <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#E69F50] h-full rounded-full" style={{ width: "42%" }} />
                    </div>
                  </div>
                </div>

                {/* Live simulation active indicators */}
                <div className="flex flex-col justify-between p-4 bg-[#0D3133] text-white rounded-2xl border border-white/5 space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono text-zinc-400">ACTIVE COUNTDOWN TIMER</span>
                    <Hourglass className="w-4 h-4 text-[#E69F50] animate-spin" style={{ animationDuration: '4s' }} />
                  </div>
                  <div className="text-left space-y-1">
                    <h3 className="text-2xl font-bold font-mono tracking-wider text-[#E69F50]">
                      {formatCountdownStr(timeLeftSec)}
                    </h3>
                    <p className="text-[9px] font-mono text-zinc-400 block tracking-tight uppercase">
                      REMAINING TO MEET SLA TIER CRITICAL
                    </p>
                  </div>
                  <div className="pt-2 border-t border-white/10 text-[9px] font-mono flex items-center justify-between text-zinc-400">
                    <span>Target Target: 2h max</span>
                    <span className="text-emerald-400 font-bold">OKAY</span>
                  </div>
                </div>

              </div>

              {/* Interactive simulated SLA notification warning alerts inside right hero view */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">TRIGGERED SYSTEM EVENTS</span>
                  <button onClick={() => setAlerts([])} className="text-[9px] font-mono text-zinc-400 hover:text-[#0D3133]">Clear All</button>
                </div>
                <div className="space-y-2 max-h-36 overflow-y-auto no-scrollbar font-sans text-xs">
                  <AnimatePresence>
                    {alerts.map((alert) => (
                      <motion.div 
                        key={alert.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 text-left ${
                          alert.type === "warning" 
                            ? "bg-red-50 text-red-700 border-red-100" 
                            : alert.type === "success" 
                            ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                            : "bg-blue-50 text-blue-700 border-blue-100"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${alert.type === "warning" ? "bg-red-500 animate-pulse" : alert.type === "success" ? "bg-emerald-500" : "bg-blue-500"}`} />
                          <span className="font-medium text-[11px] leading-snug">{alert.text}</span>
                        </div>
                        <button onClick={() => removeAlert(alert.id)} className="text-zinc-400 hover:text-black font-bold font-mono text-[10px] px-1 cursor-pointer">×</button>
                      </motion.div>
                    ))}
                    {alerts.length === 0 && (
                      <div className="p-4 text-center border border-dashed rounded-xl text-[11px] text-zinc-400 font-mono">
                        No active workspace alarms logged at this time. Click "Simulate Warning Event" to populate.
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 1: SLA POLICY MANAGEMENT
          ========================================== */}
      <section id="policy-management-section" className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50 scroll-mt-24">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">BUSINESS INTEGRITY</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Configure Multiple SLA Policies</h2>
          <p className="realtix-body">Define service expectations for different ticket types, priorities, and clients without complex hardcoded configurations.</p>
        </div>

        {/* Policy Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {policies.map((p) => {
            const isHovered = hoveredSlaIndex === p.id;
            return (
              <div 
                key={p.id}
                onMouseEnter={() => setHoveredSlaIndex(p.id)}
                onMouseLeave={() => setHoveredSlaIndex(null)}
                className={`p-6 bg-white border rounded-[22px] shadow-sm transition-all duration-300 flex flex-col justify-between h-72 relative overflow-hidden ${
                  isHovered ? "border-[#E69F50] -translate-y-1.5 shadow-md" : "border-[#E2E0DC]/85"
                }`}
              >
                {/* Visual accent top */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${
                  p.id === "sla-crit" ? "bg-red-500" : p.id === "sla-high" ? "bg-amber-400" : p.id === "sla-gen" ? "bg-emerald-500" : "bg-sky-400"
                }`} />

                <div className="space-y-3 text-left pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider">REALTIX POLICY</span>
                    <span className="text-[9px] font-mono px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded font-bold uppercase">{p.status}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0D3133]">{p.name}</h3>
                  <p className="text-stone-500 text-[11px] leading-relaxed line-clamp-3">{p.description}</p>
                </div>

                <div className="border-t border-[#E2E0DC]/50 pt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#73847B] flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> First Response Target</span>
                    <strong className="font-mono text-[#0D3133]">{p.responseTime}</strong>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#73847B] flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> Resolution Budget</span>
                    <strong className="font-mono text-[#0D3133]">{p.resolutionTime}</strong>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#73847B]">Compliance Goal</span>
                    <strong className="font-mono text-[#E69F50]">{p.targetScore}</strong>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* ==========================================
          SECTION 2: PRIORITY-BASED RULES WITH DETAILS ACCORDION
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">INTELLIGENT ROUTING</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Adapt To Ticket Priority Automatically</h2>
            <p className="realtix-body">Define automatic action triggers and compliance ranges per urgency tier effortlessly. Click priority levels below to view active workflow details.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left side options */}
            <div className="lg:col-span-6 space-y-4">
              {priorities.map((item) => {
                const isSelected = selectedPriority === item.level;
                return (
                  <div 
                    key={item.level}
                    onClick={() => setSelectedPriority(item.level)}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                      isSelected 
                        ? "bg-white border-[#E69F50] shadow-md scale-[1.01]" 
                        : "bg-[#FAFAF9] hover:bg-stone-50 border-[#E2E0DC]/70"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#0D3133]/5 text-[#0D3133] flex items-center justify-center">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#0D3133]">{item.level} Severity Level</h3>
                        <p className="text-[10px] text-[#73847B] max-w-[280px]">{item.description}</p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right font-mono text-[10px]">
                      <span className="text-zinc-400 block uppercase">Response Goal</span>
                      <strong className="text-xs text-[#0D3133]">{item.responseTime}</strong>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right side interactive console card showing workflow rule detail */}
            <div className="lg:col-span-6 bg-[#FAFAF9] border border-[#E2E0DC]/80 p-6 md:p-8 rounded-[24px] space-y-6 flex flex-col justify-between text-left">
              
              <div className="space-y-6">
                <div className="pb-4 border-b border-stone-200 flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-[#E69F50] font-bold block">TRIGGER LOGIC ACTIONS</span>
                    <h3 className="text-base font-bold text-[#0D3133] font-sans">Adaptive Rule Inspector</h3>
                  </div>
                  <span className="font-mono text-[10px] bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded font-bold uppercase border border-emerald-100">LEVEL ACTIVE</span>
                </div>

                {(() => {
                  const currentObj = priorities.find(x => x.level === selectedPriority) || priorities[3];
                  return (
                    <motion.div 
                      key={selectedPriority} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-5 text-xs font-sans text-stone-700"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-stone-400 font-mono text-[10px] uppercase">Active Category Target:</span>
                        <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase border ${currentObj.badgeColor}`}>
                          {selectedPriority}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 bg-white p-4 border border-[#E2E0DC]/50 rounded-2xl">
                        <div>
                          <span className="text-[10px] text-[#73847B] font-mono block uppercase">FIRST REPLY TIME</span>
                          <strong className="text-lg text-emerald-600 font-mono font-bold block mt-1">{currentObj.responseTime}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#73847B] font-mono block uppercase">RESOLUTION TARGET</span>
                          <strong className="text-lg text-[#0D3133] font-mono font-bold block mt-1">{currentObj.resolutionTime}</strong>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-stone-400 font-mono text-[10px] uppercase block">ASSIGNED DISPATCH ROUTER WORKFLOW</span>
                        <div className="p-4 bg-zinc-800 text-white font-mono text-[11px] rounded-xl relative overflow-hidden space-y-1">
                          <code className="text-amber-300 block">if (ticket.priority === "{selectedPriority.toUpperCase()}") &#123;</code>
                          <code className="text-white/80 block pl-4">// {currentObj.workflow}</code>
                          <code className="text-[#FAF5EE] block pl-4">triggerSystemEscalationChain(policyId: "{selectedPriority.toLowerCase()}");</code>
                          <code className="text-[#E69F50] block pl-4">setComplianceTimer(range: "{currentObj.responseTime}");</code>
                          <code className="text-amber-300 block">&#125;</code>
                        </div>
                      </div>
                    </motion.div>
                  );
                })()}
              </div>

              <div className="p-4 bg-[#FAF5EE]/60 border border-[#E69F50]/20 rounded-2xl text-[11px] text-[#73847B] leading-relaxed">
                ℹ️ <strong>System Assurance Mode</strong>: Urgent incidents automatically scale priority when incoming client logs mention downtime keywords (e.g., 500 server error, SAML breach, card charge loop).
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 3: ESCALATION AUTOMATION NODE MAP WITH COMPLIANCE
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">ESCALATION NETWORKS</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Trigger Escalations Automatically</h2>
          <p className="realtix-body">Avoid client breach outages. Automatically re-assign dormant tickets upwards to senior engineer tiers before timers expire.</p>
        </div>

        {/* Visual Workflow Flowchart Node representation */}
        <div className="relative bg-white border border-[#E2E0DC]/80 rounded-[28px] p-8 md:p-12 overflow-hidden shadow-sm">
          
          {/* Subtle animated SVG Flow Lines behind nodes */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#0D3133" strokeWidth="2" strokeDasharray="6,4" />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
            {[
              {
                step: "01",
                title: "Ticket Created",
                desc: "Inbound ticket ingested. SRE team on stand-by.",
                icon: <Plus className="w-5 h-5 text-indigo-600" />,
                badge: "0h elapsed",
                badgeCl: "bg-indigo-50 text-indigo-700"
              },
              {
                step: "02",
                title: "Waiting Stage",
                desc: "Unassigned ticket stays in queue limits.",
                icon: <Hourglass className="w-5 h-5 text-blue-500" />,
                badge: "5 mins",
                badgeCl: "bg-blue-50 text-blue-700"
              },
              {
                step: "03",
                title: "SLA Warning",
                desc: "10m warning triggers email/Slack notes.",
                icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
                badge: "10 mins",
                badgeCl: "bg-amber-50 text-amber-700 font-bold"
              },
              {
                step: "04",
                title: "Escalation Run",
                desc: "Policy shifts target assigned group.",
                icon: <Zap className="w-5 h-5 text-red-500 animate-bounce" />,
                badge: "15 mins",
                badgeCl: "bg-red-50 text-red-700 font-bold animate-pulse"
              },
              {
                step: "05",
                title: "Team Updated",
                desc: "Senior SRE pager triggers alerts immediately.",
                icon: <Users className="w-5 h-5 text-emerald-600" />,
                badge: "16 mins",
                badgeCl: "bg-emerald-50 text-emerald-700"
              },
              {
                step: "06",
                title: "Resolved State",
                desc: "Compliance safe. Logs captured.",
                icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
                badge: "Resolved",
                badgeCl: "bg-emerald-100 text-emerald-800"
              }
            ].map((node, id) => (
              <div 
                key={node.step}
                className="bg-[#FAFAF9] border border-[#E2E0DC]/60 p-5 rounded-2xl flex flex-col justify-between h-56 space-y-4 hover:border-[#E69F50] transition-colors relative"
              >
                {/* Arrow visual helper for layout */}
                {id < 5 && (
                  <div className="hidden lg:block absolute top-[50%] -right-3.5 transform -translate-y-1/2 z-20">
                    <ChevronRight className="w-5 h-5 text-zinc-300" />
                  </div>
                )}

                <div className="space-y-2 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono bg-[#0D3133] text-white w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {node.step}
                    </span>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase ${node.badgeCl}`}>
                      {node.badge}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold font-sans text-[#0D3133]">{node.title}</h3>
                  <p className="text-stone-500 text-[10px] leading-relaxed font-sans">{node.desc}</p>
                </div>

                <div className="w-8 h-8 rounded-full bg-white border border-[#E2E0DC]/60 flex items-center justify-center">
                  {node.icon}
                </div>

              </div>
            ))}
          </div>

        </div>

      </section>

      {/* ==========================================
          SECTION 4: BUSINESS HOURS & RESOLUTION TRACKING
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">CALENDAR SYNCHRONIZATION</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Track Work Within Business Hours</h2>
            <p className="realtix-body">Respect localized support times. Configure holiday overrides and regional time schedules to pause compliance clocks accurately outside of on-duty times.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left side: Business Schedule Detail widget */}
            <div className="lg:col-span-5 bg-[#FAFAF9] border border-[#E2E0DC]/85 p-6 rounded-3xl space-y-6 flex flex-col justify-between text-left">
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#E69F50] font-bold block">COVERAGE METRICS</span>
                <h3 className="text-base font-bold text-[#0D3133] font-sans">Business Hours Calendar Block</h3>
                
                <div className="space-y-3 font-sans text-xs">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-[#73847B]">Europe Support Base</span>
                    <strong className="font-mono text-[#0D3133]">08:00 - 18:00 GMT</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-[#73847B]">APAC SRE Team</span>
                    <strong className="font-mono text-[#0D3133]">00:00 - 09:00 UTC</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-[#73847B]">U.S. Enterprise Outpost</span>
                    <strong className="font-mono text-[#0D3133]">09:00 - 17:00 EST</strong>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-[#73847B]">National Holidays/Weekends</span>
                    <span className="text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded font-mono text-[9px] font-bold uppercase border border-amber-100">CLOCK PAUSED</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white border rounded-2xl relative overflow-hidden text-xs">
                <h4 className="font-bold text-[#0D3133] flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#E69F50]" /> Dynamic Scheduling Rule</h4>
                <p className="text-[#73847B] text-[11px] mt-1">If a client launches a critical ticket at Friday 17:45, the resolution timer automatically freezes over Saturday/Sunday schedules and resumes Monday morning.</p>
              </div>
            </div>

            {/* Right side: Countdown and active support widgets representation */}
            <div className="lg:col-span-7 bg-[#FAFAF9] border border-[#E2E0DC]/85 p-6 md:p-8 rounded-[24px] space-y-6 flex flex-col justify-between text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#E69F50]/5 rounded-bl-full pointer-events-none" />
              
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-[#73847B] font-bold block uppercase">REALTIME SCHEDULER MONITOR</span>
                <h3 className="text-base font-bold text-[#0D3133]">Compliance Countdown Widget</h3>
              </div>

              {/* Resolution Countdown timers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="p-4 bg-white border border-[#E2E0DC]/60 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#73847B]">
                    <span>INCIDENT #TKT-829</span>
                    <span className="text-red-500 font-bold uppercase">CRITICAL</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-mono text-[#0D3133]">01:42:04</h4>
                    <span className="text-[9px] font-mono uppercase text-zinc-400">UNTIL COMPLIANCE ALARM</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full rounded-full" style={{ width: "65%" }} />
                  </div>
                </div>

                <div className="p-4 bg-white border border-[#E2E0DC]/60 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#73847B]">
                    <span>INCIDENT #TKT-844</span>
                    <span className="text-[#E69F50] font-bold uppercase">HIGH</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-mono text-[#0D3133]">03:19:51</h4>
                    <span className="text-[9px] font-mono uppercase text-[#73847B]">UNTIL COMPLIANCE ALARM</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                    <div className="bg-[#E69F50] h-full rounded-full" style={{ width: "35%" }} />
                  </div>
                </div>

              </div>

              <p className="text-[11px] text-[#73847B] font-sans">
                💡 <strong>Availability status</strong>: 2 regional support operators are currently on standby for international coverage tasks during off-hour zones.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 5: ACTIONABLE WORKFLOW AUTOMATION ENGINE DEMO
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">AUTOMATION ENGINE</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Automate Repetitive Processes</h2>
          <p className="realtix-body">Convert support activity into structured system milestones. Click below to watch our live state machine evaluate tickets.</p>
        </div>

        {/* Live workflow engine sandbox representation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans text-xs text-zinc-800">
          
          {/* Controls column */}
          <div className="lg:col-span-4 bg-white border border-[#E2E0DC]/70 p-6 rounded-3xl flex flex-col justify-between text-left">
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase block">SIMULATOR ACTION LOGS</span>
              <h3 className="text-base font-bold text-[#0D3133] font-sans">State Engine Monitor</h3>
              <p className="text-stone-500 text-[11px] leading-relaxed">
                Click the execution trigger below to launch a dry-run test of the Ticket Ingestion and Priority Compliance automation pipeline inside the simulated sandboxes.
              </p>
            </div>

            <div className="pt-6 border-t border-stone-200 mt-6">
              <button 
                onClick={handleSimulateEngineStep}
                disabled={isSimulating}
                className="w-full inline-flex items-center justify-center gap-2 h-12 bg-[#0D3133] hover:bg-[#164347] transition-all text-white disabled:opacity-70 font-mono text-[10px] uppercase font-bold tracking-wider rounded-xl cursor-pointer"
              >
                {isSimulating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Executing Pipeline...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Run Automation Test</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Workflow Interactive Grid */}
          <div className="lg:col-span-8 bg-[#FAFAF9] border border-[#E2E0DC]/80 p-6 md:p-8 rounded-3xl">
            
            <div className="flex justify-between items-center border-b pb-4 mb-6">
              <strong className="text-xs text-[#0D3133]">Active Sandbox Core Path</strong>
              <span className="font-mono text-[9px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-bold uppercase border border-emerald-100">AUTOMATIC AGENT ONLINE</span>
            </div>

            {/* Stepper display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {workflowEngineSteps.map((step, idx) => {
                const isActive = simStep === idx && isSimulating;
                const hasPassed = simStep >= idx && isSimulating;
                return (
                  <div 
                    key={step.title}
                    className={`p-4 rounded-xl border transition-all text-left space-y-1.5 ${
                      isActive 
                        ? "bg-white border-[#E69F50] shadow-sm scale-[1.01]" 
                        : hasPassed 
                        ? "bg-[#FAF5EE] border-[#E69F50]/20" 
                        : "bg-white border-[#E2E0DC]/50 opacity-60"
                    }`}
                  >
                    <div className="flex justify-between items-center font-mono">
                      <span className="text-[10px] text-zinc-400">Step {idx + 1} of 6</span>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                        isActive ? "bg-[#E69F50] text-[#0D3133] border-[#E69F50]" : "bg-white text-zinc-400"
                      }`}>
                        {step.icon}
                      </div>
                    </div>
                    <h4 className="font-bold font-sans text-xs text-[#0D3133]">{step.title}</h4>
                    <p className="text-[10px] text-[#73847B] font-sans leading-snug">{step.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Simulated Active Floating Card indicators */}
            <div className="mt-6 pt-4 border-t border-[#E2E0DC]/50 flex gap-2 flex-wrap text-[9px] font-mono uppercase font-bold text-[#E69F50]">
              <span className="bg-orange-50 border border-orange-100 px-2.5 py-1 rounded">SLA Warning Alert Triggered</span>
              <span className="bg-red-50 border border-red-100 text-red-600 px-2.5 py-1 rounded">Escalation Activated</span>
              <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-2.5 py-1 rounded">Resolution Goal Met</span>
              <span className="bg-zinc-100 border px-2.5 py-1 rounded text-zinc-500">Workflow Completed</span>
            </div>

          </div>

        </div>

      </section>

      {/* ==========================================
          SECTION 6: BENEFITS
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">BUSINESS ADVANTAGES</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Why Support Leaders Choose REALTIX SLA Engine</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Meet Deadlines Consistently",
                desc: "Never slip through the cracks. Automated response alerts and priority overrides ensure your contracts remain protected in real time.",
                icon: <Clock className="w-5 h-5 text-[#E69F50]" />
              },
              {
                title: "Reduce Manual Monitoring",
                desc: "Eliminate constant human spreadsheet checking. The software tracks and evaluates resolution guidelines automatically.",
                icon: <Sliders className="w-5 h-5 text-indigo-600" />
              },
              {
                title: "Improve Service Quality",
                desc: "Deliver exceptional experiences consistently. Customers receive predictable answer budgets, increasing product satisfaction.",
                icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />
              },
              {
                title: "Increase Operational Efficiency",
                desc: "Streamline dispatch sequences. Shift incident levels seamlessly to available specialists based on load forecasts.",
                icon: <Cpu className="w-5 h-5 text-sky-500" />
              }
            ].map((benefit) => (
              <div 
                key={benefit.title}
                className="p-6 bg-[#FAFAF9] border border-[#E2E0DC]/65 rounded-2xl hover:border-[#E69F50] transition-colors hover:shadow-xs group space-y-4"
              >
                <div className="w-10 h-10 bg-white border border-[#E2E0DC]/60 flex items-center justify-center rounded-xl group-hover:bg-[#0D3133] group-hover:border-[#0D3133] transition-all">
                  <div className="group-hover:text-white transition-colors">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-sm font-bold text-[#0D3133] font-sans">{benefit.title}</h3>
                <p className="text-[#73847B] text-xs leading-relaxed font-sans">{benefit.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 7: FAQ
          ========================================== */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">SLA INTEL</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4 font-sans text-xs">
          {[
            {
              q: "Can multiple SLA policies be created?",
              a: "Absolutely. You can design infinite customized SLA configurations based on client contracts, account value, support regions, ticket category classifications, or localized business hours."
            },
            {
              q: "Can workflows be customized without coding?",
              a: "Yes. Use our intuitive logic engine rules to configure triggers, change priority ranges, apply automatic notifications flags, and change assignees easily."
            },
            {
              q: "Can escalation rules be automated fully?",
              a: "Definitely. Escalations trigger instantly if a ticket breaks response limits or stays unassigned. The SRE engine can shift ownership, raise priority, or send Slack reminders."
            },
            {
              q: "Can business hours and holidays be configured?",
              a: "Yes. Pause compliance clocks automatically over national holiday blocks, weekends, and regional out-of-office hours, allowing personnel to rest without penalty."
            }
          ].map((faq, index) => {
            const isOpen = faqOpenIndex === index;
            return (
              <div 
                key={index}
                className="bg-white border border-[#E2E0DC]/70 rounded-2xl overflow-hidden transition-all. "
              >
                <button 
                  onClick={() => setFaqOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 text-sm font-bold text-[#0D3133] hover:bg-stone-50 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-stone-500" /> : <ChevronDown className="w-4 h-4 text-stone-500" />}
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-[#E2E0DC]/50 bg-[#FAFAF9]"
                    >
                      <p className="p-5 text-[#73847B] leading-relaxed text-xs font-sans">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </section>

      {/* ==========================================
          SECTION 8: CTA
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <div className="bg-[#0D3133] text-white rounded-[32px] p-8 md:p-16 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 realtix-grid-texture opacity-5" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(230,159,80,0.1),transparent_70%)]" />

          <div className="max-w-2xl mx-auto space-y-8 relative z-10">
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-[#E69F50] uppercase font-bold">AUTOMATION MEETS INTELLIGENCE</span>
              <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight leading-tight">
                Automate Support Workflows with REALTIX
              </h2>
              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                Take complete operational command. Keep active workflows aligned, prevent SLA breaches, and balance team bandwidth flawlessly on autopilot.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button 
                onClick={() => navigateTo("/pricing")}
                className="w-full sm:w-auto h-12 px-8 bg-[#E69F50] hover:bg-[#E69F50]/90 text-[#0D3133] text-xs font-bold font-mono uppercase tracking-wider rounded-xl transition-all cursor-pointer"
              >
                Start Free Trial
              </button>
              <button 
                onClick={addSimulatedAlert}
                className="w-full sm:w-auto h-12 px-8 bg-white/10 hover:bg-white/15 text-white text-xs font-bold font-mono uppercase tracking-wider rounded-xl transition-all border border-white/10"
              >
                Book Workflows Demo
              </button>
            </div>
            
            <span className="text-[10px] font-mono text-zinc-400 block pb-2">
              Syncs cleanly. Setup is complete in 10 minutes. Cancel at any time.
            </span>
          </div>
        </div>
      </section>

    </div>
  );
};

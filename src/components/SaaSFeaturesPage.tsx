import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { IncidentReportingDetail } from "./IncidentReportingDetail";
import { KnowledgeCenterDetail } from "./KnowledgeCenterDetail";
import { DashboardAnalyticsDetail } from "./DashboardAnalyticsDetail";
import { SlaAutomationDetail } from "./SlaAutomationDetail";
import { 
  Layout, Brain, ShieldAlert, BookOpen, BarChart3, Sliders, 
  Sparkles, ArrowRight, CheckCircle2, Search, Info, Plus, 
  Paperclip, Clock, Trash2, ArrowUpRight, Check, AlertTriangle, 
  FileText, ChevronRight, User, Terminal, Send, Eye, ShieldCheck,
  ChevronDown, ChevronUp, GitFork, GitMerge, MessageSquare, Calendar, 
  Users, ArrowRightLeft, Layers, UserCheck, Shield
} from "lucide-react";

interface FeaturesPageProps {
  currentPath: string;
  navigateTo: (path: string) => void;
  // Ticket management states
  b1Subject: string;
  setB1Subject: (v: string) => void;
  b1Priority: string;
  setB1Priority: (v: string) => void;
  b1AssignedAgent: string;
  setB1AssignedAgent: (v: string) => void;
  b1TicketsList: any[];
  setB1TicketsList: (v: any[]) => void;
  b1SuccessMessage: string | null;
  handleSubmitTicket: (e?: React.FormEvent) => void;
  // AI states
  b2CustomSubject: string;
  setB2CustomSubject: (v: string) => void;
  b2Confidence: number;
  setB2Confidence: (v: number) => void;
  // Shared states
  faqSearchQuery: string;
  setFaqSearchQuery: (v: string) => void;
  csatScoreVal: number;
  agentWorkloadVal: number;
  averageResolutionVal: number;
}

// ============================================================================
// HIGH-FIDELITY INTERACTIVE TICKET MANAGEMENT WORKSPACE
// ============================================================================
export const TicketManagementDetail: React.FC<{ navigateTo: (path: string) => void }> = ({ navigateTo }) => {
  // --- REALISTIC DASHBOARD WIDGET STATES ---
  const [selectedDashboardTicketId, setSelectedDashboardTicketId] = useState<string>("TKT-102");
  const [dashboardTickets, setDashboardTickets] = useState([
    {
      id: "TKT-102",
      subject: "SAML SSO identity signature validation failure",
      priority: "CRITICAL",
      category: "Authentication",
      status: "In Progress",
      assignee: "Sarah Johnson",
      avatar: "SJ",
      date: "2 mins ago",
      desc: "Okta identity claims yield a cryptographic signature hash mismatch on certificate updates causing 403 access barriers.",
      activity: [
        { time: "10:12 AM", author: "System", text: "Inbound ticket ingested via Okta SAML Integration Node" },
        { time: "10:14 AM", author: "Sarah Johnson", text: "Initiated debug trace matching key rotation keys." }
      ]
    },
    {
      id: "TKT-105",
      subject: "Database replication lag warning across regions-west",
      priority: "HIGH",
      category: "Infrastructure",
      status: "Open",
      assignee: "Michael Lee",
      avatar: "ML",
      date: "12 mins ago",
      desc: "MariaDB secondary read-nodes are lagging by 3500+ database sequence cycles behind master server clusters.",
      activity: [
        { time: "10:02 AM", author: "AWS CloudWatch Trigger", text: "Replica sequence breach warning generated automatically." }
      ]
    },
    {
      id: "TKT-108",
      subject: "CSS asset cache invalidation failing on CDN Edge",
      priority: "MEDIUM",
      category: "Asset Delivery",
      status: "Pending",
      assignee: "Priya Kumar",
      avatar: "PK",
      date: "1 hour ago",
      desc: "V3.2 branding update style blocks fail to invalidate at AWS Cloudfront nodes during incremental builds.",
      activity: [
        { time: "09:12 AM", author: "Priya Kumar", text: "Contacted Cloudflare support to seek manual purge validation." }
      ]
    },
    {
      id: "TKT-111",
      subject: "Billing checkout fallback webhook mismatch",
      priority: "LOW",
      category: "Finance Gateway",
      status: "Resolved",
      assignee: "Self-Autopilot",
      avatar: "AI",
      date: "3 hours ago",
      desc: "Stripe webhook fallback handlers logged temporary token parsing warnings prior to self-healing retry operations.",
      activity: [
        { time: "07:14 AM", author: "REALTIX AI", text: "Resolved automatically by triggering fallback route verification." }
      ]
    }
  ]);

  // --- FORM STATES (TICKET CREATION DEMO) ---
  const [formSubject, setFormSubject] = useState("");
  const [formPriority, setFormPriority] = useState("HIGH");
  const [formCategory, setFormCategory] = useState("Infrastructure");
  const [formDesc, setFormDesc] = useState("");
  const [formAssignee, setFormAssignee] = useState("Sarah Johnson");
  const [formFileName, setFormFileName] = useState<string | null>(null);
  const [creationSuccessMessage, setCreationSuccessMessage] = useState<string | null>(null);
  const [formNotes, setFormNotes] = useState("");

  // Simulated live-updated sandbox list
  const [customTicketsList, setCustomTicketsList] = useState<any[]>([
    {
      id: "TKT-492",
      subject: "Kafka telemetry message broker buffers overflow under load",
      priority: "CRITICAL",
      category: "Infrastructure",
      status: "Open",
      assignee: "Sarah Johnson",
      avatar: "SJ",
      desc: "High volume messaging events from web client streams trigger local partition crashes on ingestion brokers."
    },
    {
      id: "TKT-312",
      subject: "Stripe merchant checkout webhook signature error",
      priority: "HIGH",
      category: "Finance",
      status: "In Progress",
      assignee: "Michael Lee",
      avatar: "ML",
      desc: "Secret payload hashes are failing validation inside production payment controllers during peak checkout bursts."
    }
  ]);

  const handleCreateDemoTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formSubject.trim()) return;

    const newTicket = {
      id: `TKT-${Math.floor(100 + Math.random() * 900)}`,
      subject: formSubject,
      priority: formPriority,
      category: formCategory,
      status: "Open",
      assignee: formAssignee,
      avatar: formAssignee === "Sarah Johnson" ? "SJ" : formAssignee === "Michael Lee" ? "ML" : "PK",
      desc: formDesc || "No supplementary logs provided by creator node."
    };

    setCustomTicketsList([newTicket, ...customTicketsList]);
    setFormSubject("");
    setFormDesc("");
    setFormNotes("");
    setFormFileName(null);
    setCreationSuccessMessage(`Successfully registered ${newTicket.id} in Operator Database!`);
    
    setTimeout(() => {
      setCreationSuccessMessage(null);
    }, 5000);
  };

  const handleSimulateDragOver = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const handleSimulateFileSelect = () => {
    const mockFiles = [
      "server_thread_dump.log",
      "oauth_handshake.json",
      "aws_ingress_denied.txt",
      "database_lag_diagnostics.csv"
    ];
    const randFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    setFormFileName(randFile);
  };

  // --- LIFECYCLE STATES ---
  const [activeLifecycleStage, setActiveLifecycleStage] = useState<string>("In Progress");
  const lifecycleDetails: Record<string, { desc: string; agent: string; time: string; logs: string[] }> = {
    "Open": {
      desc: "Ingressed ticket validated against active schema and logged in raw database cluster tables.",
      agent: "Inbound Autopilot Node",
      time: "0.2 mins",
      logs: [
        "10:12:05 - System Ingress initiated stream parsing",
        "10:12:11 - Checked anti-spam verification parameters: PASS",
        "10:12:14 - Registered ticket in MongoDB transaction sequence"
      ]
    },
    "Assigned": {
      desc: "Assigned dynamically using skill-based routing and load balancing matrix formulas.",
      agent: "SRE-On-Call Queue",
      time: "1.4 mins",
      logs: [
        "10:13:01 - Analyzed system component mappings",
        "10:13:12 - Identified lead identity expert Sarah Johnson with active slot availability",
        "10:13:15 - Updated assignee status record in operational logs"
      ]
    },
    "In Progress": {
      desc: "Active debugging diagnostic analysis under progress by assigned operator.",
      agent: "Sarah Johnson (Senior SRE)",
      time: "22 mins",
      logs: [
        "10:14:02 - Sarah Johnson modified assignment state to active IN_PROGRESS",
        "10:16:30 - Thread diagnostics dump matching TLS signature failure captured",
        "10:22:15 - Drafted initial response payload to consumer endpoint"
      ]
    },
    "Pending": {
      desc: "Temporarily bottlenecked or deferred awaiting client input or upstream cloud provider callbacks.",
      agent: "External Partner Upstream",
      time: "1.5 hours",
      logs: [
        "11:15:00 - Dispatched secure authorization refresh query to partner developer console",
        "11:15:30 - Set countdown SLA timer to wait-mode pause safely"
      ]
    },
    "Resolved": {
      desc: "Corrective engineering patch deployed and verified across diagnostic pipelines.",
      agent: "Sarah Johnson (Senior SRE)",
      time: "2.1 hours total",
      logs: [
        "12:30:12 - Deployed updated certificate package into client authentication routes",
        "12:31:00 - Simulated 50 consecutive login handshakes: 100% SUCCESS",
        "12:32:00 - Ticket signature resolved"
      ]
    },
    "Closed": {
      desc: "Final ticket archived with archived telemetry logs retained for SOC2 compliance parameters.",
      agent: "Archival System Autopilot",
      time: "Archived",
      logs: [
        "13:00:10 - Dispatched CSAT validation link automatically",
        "13:05:00 - Standard SOC2 diagnostic ledger signed securely via AES-256 cryptokey"
      ]
    }
  };

  // --- RELATIONSHIP TREE STATES ---
  const [selectedRelNode, setSelectedRelNode] = useState<string>("parent");

  // --- AUDIT TRAIL STATES ---
  const [auditFilter, setAuditFilter] = useState<string>("All");
  const auditLogs = [
    { time: "10:24:12 AM", type: "Security Log", actor: "System Core", hash: "SHA-9a2cf", text: "Authorized Okta secure handshake validation key against IAM-Outpost-SSL-v3." },
    { time: "10:14:02 AM", type: "Agent Action", actor: "Sarah Johnson", hash: "SHA-41ab2", text: "Initiated thread diagnostic log fetch from AWS replication instance target us-west-2b." },
    { time: "10:12:11 AM", type: "System Automated State Changes", actor: "Autopilot Bot", hash: "SHA-f24bc", text: "Matched incoming subject syntax rules and categorized issue as [Auth & Credentials]." },
    { time: "10:05:00 AM", type: "SLA Warning", actor: "SLA Timer", hash: "SHA-884ec", text: "High Severity warning: Open state response threshold under 15 minute timer breached on TKT-102." },
    { time: "09:44:11 AM", type: "System Automated State Changes", actor: "System Agent", hash: "SHA-ee142", text: "Auto-purged duplicate payload ingress from identical network client matching IP: 142.122.95.8." }
  ];

  // --- FAQ COLLAPSIBLE STATES ---
  const [activeFaqId, setActiveFaqId] = useState<number | null>(null);
  const toggleFaq = (id: number) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };
  const faqs = [
    {
      q: "How are tickets created inside the REALTIX ecosystem?",
      a: "Tickets can be registered via our client portal system interface, triggered automatically through our documented REST APIs, pulled from an IMAP/SMTP corporate support inbox (Email-to-Ticket), or created manually by support operators on site."
    },
    {
      q: "Can redundant or duplicate support requests be merged?",
      a: "Yes. Support operators can group similar or duplicate issues together dynamically. You can merge redundant tickets into an original parent query or split compound requests into isolated tasks with clean, relational dependencies."
    },
    {
      q: "What file attachments are supported in ticket portals?",
      a: "The platform supports complete file upload bounds including text diagnostics, JSON schemas, network trace PCAP captures, memory thread dumps, error screenshots, and spreadsheets up to 15MB securely."
    },
    {
      q: "Can operators customize the status stages and operational queues?",
      a: "Absolutely. Admin operators can customize workflows effortlessly using our visual stage engine. Map specific timers, team responsibilities, automated SRE alert triggers, and partner communication hooks based on custom incident criteria."
    }
  ];

  return (
    <div className="space-y-24 text-[#0D3133] py-8">

      {/* ==========================================
          HERO SECTION with Live Interactive Dashboard
          ========================================== */}
      <section className="relative overflow-hidden pt-12 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* HERO LEFT: Text and Core details */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E69F50]/8 border border-[#E69F50]/15 rounded-full text-[#E69F50] text-[10px] font-mono font-bold uppercase tracking-widest leading-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E69F50] animate-pulse" />
              <span>Smart Ticket Management Suite</span>
            </div>
            
            <h1 className="text-[38px] md:text-[50px] font-bold tracking-tight leading-[1.1] text-[#0D3133]">
              Manage Tickets Faster With <span className="text-[#E69F50]">Complete Visibility</span>
            </h1>
            
            <p className="text-base md:text-lg text-[#73847B] font-sans leading-relaxed">
              Create, assign, track, organize, and resolve support requests through centralized enterprise workflows. Build relationships, configure SLAs, and manage workloads in one unified frame.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-2">
              <div className="flex flex-col items-center sm:items-start gap-1">
                <button
                  onClick={() => navigateTo("/signup")}
                  className="h-[52px] bg-[#0D3133] hover:bg-[#164347] font-sans font-medium text-sm text-white px-8 rounded-xl shadow-lg transition-all transform hover:-translate-y-1 inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-4 h-4 text-[#E69F50]" />
                </button>
                <span className="text-[#73847B] text-[11px] font-mono tracking-wide mt-1">No credit card required</span>
              </div>
              <div className="flex flex-col items-center sm:items-start gap-1">
                <button
                  onClick={() => navigateTo("/pricing")}
                  className="h-[52px] bg-white border border-[#E2E0DC] hover:border-[#0D3133] font-sans font-medium text-sm text-[#0D3133] px-8 rounded-xl transition-all inline-flex items-center justify-center cursor-pointer active:scale-95"
                >
                  See Pricing
                </button>
                <span className="text-[#73847B] text-[11px] font-mono tracking-wide mt-1">14-day trial included</span>
              </div>
            </div>

            {/* Quick value indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E2E0DC]/60">
              <div>
                <span className="text-2xl font-bold block text-[#0D3133]">99.8%</span>
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#73847B]">SLA Compliance</span>
              </div>
              <div>
                <span className="text-2xl font-bold block text-[#0D3133]">1.2 Hours</span>
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#73847B]">Avg Resolution</span>
              </div>
              <div>
                <span className="text-2xl font-bold block text-[#0D3133]">SOC2</span>
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#73847B]">Verified Security</span>
              </div>
            </div>
          </div>

          {/* HERO RIGHT: Vector Realistic Live-Interactive Support Dashboard Mockup */}
          <div className="lg:col-span-7 bg-[#FAFAF9] p-4 md:p-6 rounded-[28px] border border-[#E2E0DC]/70 shadow-sm space-y-4 font-sans relative">
            <div className="absolute top-3 right-5 text-[10px] uppercase font-mono text-[#E69F50] font-bold bg-[#E69F50]/10 px-2.5 py-1 rounded-full border border-[#E69F50]/15">
              Live Mockup Workspace
            </div>
            
            {/* Top row indicators */}
            <div className="flex gap-2 items-center mb-1">
              <span className="w-3.5 h-3.5 rounded-full bg-red-400" />
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-400" />
              <span className="w-3.5 h-3.5 rounded-full bg-green-400" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#73847B] ml-2 block">
                REALTIX TICKET DESK (V2.4)
              </span>
            </div>

            {/* Interactive Workspace split layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-white border border-[#E2E0DC]/60 rounded-2xl overflow-hidden min-h-[420px] shadow-xs">
              
              {/* Inbox list section (5 cols) */}
              <div className="md:col-span-5 border-r border-[#E2E0DC]/50 flex flex-col bg-[#FAFAF9]/40">
                <div className="p-3 bg-white border-b border-[#E2E0DC]/40 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0D3133]">Open Tickets</span>
                  <span className="bg-[#0D3133] text-white text-[9px] font-mono px-2 py-0.5 rounded-full font-bold">
                    {dashboardTickets.length}
                  </span>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-[#E2E0DC]/40 max-h-[380px] no-scrollbar">
                  {dashboardTickets.map((t) => {
                    const isSelected = selectedDashboardTicketId === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setSelectedDashboardTicketId(t.id)}
                        className={`w-full text-left p-3 flex flex-col gap-1.5 transition-all text-xs cursor-pointer ${
                          isSelected ? "bg-[#0D3133]/5 border-l-4 border-l-[#E69F50] bg-white font-semibold" : "hover:bg-[#FAFAF9]"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono font-bold text-[#73847B]">{t.id}</span>
                          <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded ${
                            t.priority === "CRITICAL" ? "bg-red-50 text-red-600 border border-red-200" :
                            t.priority === "HIGH" ? "bg-amber-50 text-amber-600 border border-amber-200" :
                            "bg-slate-50 text-slate-500 border border-slate-200"
                          }`}>
                            {t.priority}
                          </span>
                        </div>
                        <p className="text-xs font-bold font-sans text-[#0D3133] line-clamp-2 leading-tight">
                          {t.subject}
                        </p>
                        <div className="flex justify-between items-center text-[10px] text-[#73847B]">
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            {t.assignee}
                          </span>
                          <span className="font-mono text-[9px]">{t.date}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inspect / Detailed pane (7 cols) */}
              <div className="md:col-span-7 p-4 flex flex-col justify-between overflow-y-auto max-h-[440px] bg-white">
                {(() => {
                  const t = dashboardTickets.find((tick) => tick.id === selectedDashboardTicketId);
                  if (!t) return <div className="text-xs text-[#73847B] p-4">Select ticket to inspect detailed payload</div>;
                  return (
                    <div className="flex flex-col h-full justify-between gap-4">
                      {/* Detailed Header */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-start border-b border-[#E2E0DC]/40 pb-2.5">
                          <div>
                            <span className="text-[10px] font-mono text-[#73847B] block">TICKET ID</span>
                            <span className="text-xs font-mono font-bold text-[#E69F50]">{t.id}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono text-[#73847B] block text-right">STAGE STATUS</span>
                            <span className="text-[10px] bg-[#0D3133] text-white px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider block mt-0.5">
                              {t.status}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-sm font-bold text-[#0D3133] leading-snug font-sans">
                          {t.subject}
                        </h3>

                        <div className="grid grid-cols-2 gap-3 text-[11px] bg-[#FAFAF9] p-2.5 rounded-xl border border-[#E2E0DC]/45">
                          <div>
                            <span className="text-stone-400 font-mono text-[9px] block">CATEGORY</span>
                            <span className="font-bold text-[#0D3133]">{t.category}</span>
                          </div>
                          <div>
                            <span className="text-stone-400 font-mono text-[9px] block">DELEGATED TO</span>
                            <span className="font-bold text-[#0D3133] flex items-center gap-1">
                              <span className="w-4 h-4 rounded-full bg-[#0D3133] text-white text-[8px] font-bold inline-flex items-center justify-center font-sans">
                                {t.avatar}
                              </span>
                              {t.assignee}
                            </span>
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono text-[#73847B] block font-bold">INGESTED INCIDENT DEBUMP SUMMARY</span>
                          <p className="text-xs text-[#73847B] leading-relaxed mt-1 border-l-2 border-l-[#E2E0DC] pl-2 font-sans font-medium">
                            {t.desc}
                          </p>
                        </div>
                      </div>

                      {/* Diagnostic Log flow */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-[#73847B] block font-bold uppercase tracking-wider uppercase">Active Dispatch History Log</span>
                        <div className="bg-[#0D3133]/5 p-3 rounded-xl space-y-2 text-[10px] font-mono border border-[#E2E0DC]/30">
                          {t.activity.map((act, i) => (
                            <div key={i} className="flex gap-2 items-start">
                              <span className="text-[#E69F50] shrink-0 font-bold">{act.time}</span>
                              <span className="text-zinc-400 font-bold shrink-0">[{act.author}]</span>
                              <span className="text-[#0D3133] font-medium leading-tight">{act.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Quick Interactive action simulation */}
                      <div className="pt-2 border-t border-[#E2E0DC]/40 flex gap-2">
                        <button 
                          onClick={() => {
                            const updated = dashboardTickets.map(item => {
                              if (item.id === t.id) {
                                return {
                                  ...item,
                                  status: "Resolved",
                                  activity: [
                                    ...item.activity,
                                    { time: "Just now", author: "Live Demo Check", text: "Operator triggered simulated patch resolution." }
                                  ]
                                };
                              }
                              return item;
                            });
                            setDashboardTickets(updated);
                          }}
                          className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-sans font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-95"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Simulate Resolve Patch
                        </button>
                        <button 
                          onClick={() => {
                            const updated = dashboardTickets.map(item => {
                              if (item.id === t.id) {
                                return {
                                  ...item,
                                  priority: "CRITICAL",
                                  activity: [
                                    ...item.activity,
                                    { time: "Just now", author: "Live Alert", text: "Priority elevated directly to CRITICAL status on database logs." }
                                  ]
                                };
                              }
                              return item;
                            });
                            setDashboardTickets(updated);
                          }}
                          className="py-2 px-3 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-lg text-[11px] font-sans font-bold flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                          title="Elevate Priority"
                        >
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Escalate
                        </button>
                      </div>

                    </div>
                  );
                })()}
              </div>

            </div>

            <div className="text-[11px] text-[#73847B] font-sans text-center flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E69F50] animate-ping" />
              <span>Interactive sandbox panel: Click left list items or action triggers to see reactive UI properties stream in live-time!</span>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 1: TICKET CREATION DEMO (Frictionless Ingress)
          ========================================== */}
      <section className="bg-white rounded-3xl border border-[#E2E0DC]/60 p-6 md:p-10 relative overflow-hidden">
        <div className="absolute inset-0 realtix-grid-texture opacity-5 pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Form Description left */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
              Inbound Pipeline Channels
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
              Create Tickets Instantly with Multi-Channel Ingress
            </h2>
            <p className="text-sm text-[#73847B] leading-relaxed">
              Define the perfect schema for client portals, parse custom configurations, trigger Webhook pipelines, or receive automated diagnostics directly from server telemetry nodes.
            </p>

            <ul className="space-y-3.5 text-xs font-semibold text-[#0D3133] font-sans">
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 inline-flex items-center justify-center text-emerald-600 font-bold font-sans">✓</span>
                <span>Manual operator creation with drag-and-drop dump attachments</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 inline-flex items-center justify-center text-emerald-600 font-bold font-sans">✓</span>
                <span>Portal forms synced natively with SSO identity parameters</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 inline-flex items-center justify-center text-emerald-600 font-bold font-sans">✓</span>
                <span>Instant email-to-ticket filters parsing attachments into structured logs</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 inline-flex items-center justify-center text-emerald-600 font-bold font-sans">✓</span>
                <span>Structured internal developer notes sidebar for instant collaboration</span>
              </li>
            </ul>

            <div className="p-4 bg-[#0D3133]/5 border border-[#E2E0DC]/50 rounded-xl flex items-start gap-4">
              <Info className="w-5 h-5 text-[#E69F50] shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs text-[#73847B]">
                <strong className="text-[#0D3133]">Active Queue Sync:</strong>
                <p>Registering a ticket via the form right-hand instantly updates our database sandbox, appending a data card below in real-time.</p>
              </div>
            </div>
          </div>

          {/* Real interactive form right */}
          <div className="lg:col-span-7 bg-[#FAFAF9] p-6 rounded-2xl border border-[#E2E0DC]/60 shadow-inner">
            
            <form onSubmit={handleCreateDemoTicket} className="space-y-4">
              <h3 className="text-base font-bold text-[#0D3133] pb-3 border-b border-[#E2E0DC]/50">
                Inbound Blueprint Creation Sandbox
              </h3>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Subject Line *</label>
                <input
                  required
                  type="text"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                  placeholder="e.g., Redis Cache TTL cache timeout causing token loops"
                  className="w-full text-xs p-3 bg-white border border-[#E2E0DC] rounded-xl text-[#0D3133] focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133] font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Priority</label>
                  <select
                    value={formPriority}
                    onChange={(e) => setFormPriority(e.target.value)}
                    className="w-full text-xs p-3 bg-white border border-[#E2E0DC] rounded-xl text-[#0D3133] font-sans cursor-pointer focus:ring-1 focus:ring-[#0D3133]"
                  >
                    <option value="CRITICAL">🔥 CRITICAL</option>
                    <option value="HIGH">🔼 HIGH</option>
                    <option value="MEDIUM">⚖️ MEDIUM</option>
                    <option value="LOW">💤 LOW</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Category Classification</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full text-xs p-3 bg-white border border-[#E2E0DC] rounded-xl text-[#0D3133] font-sans cursor-pointer focus:ring-1 focus:ring-[#0D3133]"
                  >
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Identity SSO">Identity & SSO</option>
                    <option value="Database Cluster">Database Cluster</option>
                    <option value="Payment Gateway">Payment Gateway</option>
                    <option value="Asset Delivery">CDNs & Cache</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Details & Error Payload logs</label>
                <textarea
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  rows={2}
                  placeholder="Describe thread dump error hashes, container logs, or reproduction pathways..."
                  className="w-full text-xs p-3 bg-white border border-[#E2E0DC] rounded-xl text-[#0D3133] font-sans focus:ring-1 focus:ring-[#0D3133]"
                />
              </div>

              {/* Upload section */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Crash Log Attachment</span>
                <div 
                  onClick={handleSimulateFileSelect}
                  onDragOver={(e: any) => handleSimulateDragOver(e)}
                  className="border-2 border-dashed border-[#E2E0DC] hover:border-[#0D3133] bg-white rounded-xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center"
                >
                  <Paperclip className="w-5 h-5 text-[#73847B] mb-1" />
                  {formFileName ? (
                    <span className="text-xs font-mono text-emerald-600 font-bold flex items-center gap-1 animate-pulse">
                      <Check className="w-3.5 h-3.5" />
                      {formFileName} (Attached successfully)
                    </span>
                  ) : (
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-[#0D3133]">Drag & drop logs, dumps, or schema files</p>
                      <p className="text-[10px] text-[#73847B]">or <span className="text-[#E69F50] underline">click here to simulate attaching log dump file</span> (Max 15MB)</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Assign Operator</label>
                  <select
                    value={formAssignee}
                    onChange={(e) => setFormAssignee(e.target.value)}
                    className="w-full text-xs p-3 bg-white border border-[#E2E0DC] rounded-xl text-[#0D3133] font-sans cursor-pointer focus:ring-1 focus:ring-[#0D3133]"
                  >
                    <option value="Sarah Johnson">Sarah Johnson (SSO Lead)</option>
                    <option value="Michael Lee">Michael Lee (Database Lead)</option>
                    <option value="Priya Kumar">Priya Kumar (Incident SRE)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Private Internal Notes</label>
                  <input
                    type="text"
                    value={formNotes}
                    onChange={(e) => setFormNotes(e.target.value)}
                    placeholder="Private notes (visible only to agents)"
                    className="w-full text-xs p-3 bg-white border border-[#E2E0DC] rounded-xl text-[#0D3133] focus:ring-1 focus:ring-[#0D3133] font-sans"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full h-12 bg-[#0D3133] hover:bg-[#164347] text-white text-xs font-mono font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer inline-flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <Plus className="w-4 h-4 text-[#E69F50]" />
                Submit and Index Sandbox Ticket
              </button>

              {creationSuccessMessage && (
                <div className="p-3 bg-emerald-550 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-sans text-center font-bold animate-pulse flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{creationSuccessMessage}</span>
                </div>
              )}
            </form>

            {/* Live sandbox registry queue list */}
            <div className="mt-6 pt-6 border-t border-[#E2E0DC]/50 space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">
                Active Sandbox Ticket Registry Queue ({customTicketsList.length})
              </span>
              
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 no-scrollbar">
                {customTicketsList.map((tick, index) => (
                  <div key={tick.id} className="p-3 bg-white border border-[#E2E0DC]/50 rounded-xl flex items-center justify-between gap-4 text-xs">
                    <div className="space-y-1 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#E69F50]">{tick.id}</span>
                        <span className={`text-[8px] font-mono font-bold px-1 rounded ${
                          tick.priority === "CRITICAL" ? "bg-red-50 text-red-650 text-red-600" :
                          tick.priority === "HIGH" ? "bg-amber-50 text-amber-650 text-amber-600" :
                          "bg-slate-50 text-slate-500"
                        }`}>
                          {tick.priority}
                        </span>
                        <span className="text-[9px] bg-sky-50 text-sky-700 font-bold px-1 rounded">
                          {tick.category}
                        </span>
                      </div>
                      <h4 className="font-bold text-[#0D3133] truncate font-sans">{tick.subject}</h4>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-[#73847B] block">Assignee</span>
                      <strong className="text-[#0D3133] block text-[10px] font-sans">{tick.assignee}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 2: TICKET LIFECYCLE (Track Every Stage)
          ========================================== */}
      <section className="space-y-12">
        <div className="text-center max-w-[800px] mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
            End-To-End State Flow
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
            Track Every Stage of Ticket Journey
          </h2>
          <p className="text-sm md:text-base text-[#73847B] max-w-[650px] mx-auto">
            From inbound ingress parsing up to cryptographic archival closed storage, follow detailed stages with live event streams, time calculators, and active triggers.
          </p>
        </div>

        {/* Stepper Pipeline control */}
        <div className="bg-[#FAFAF9] p-6 rounded-3xl border border-[#E2E0DC]/60 shadow-xs max-w-[1000px] mx-auto space-y-8">
          
          {/* Stepper nodes row */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 relative z-10">
            {["Open", "Assigned", "In Progress", "Pending", "Resolved", "Closed"].map((stage) => {
              const idx = ["Open", "Assigned", "In Progress", "Pending", "Resolved", "Closed"].indexOf(stage);
              const isActive = activeLifecycleStage === stage;
              return (
                <button
                  key={stage}
                  onClick={() => setActiveLifecycleStage(stage)}
                  className={`p-3 rounded-xl border transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer select-none group relative ${
                    isActive 
                      ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md" 
                      : "bg-white text-[#0D3133] border-[#E2E0DC]/60 hover:border-[#0D3133] hover:scale-102"
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full text-[9px] font-bold font-mono inline-flex items-center justify-center border transition-all ${
                    isActive ? "bg-[#E69F50] border-[#E69F50] text-[#0D3133]" : "bg-[#0D3133]/5 border-[#E2E0DC] text-[#0D3133]"
                  }`}>
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-bold font-sans tracking-tight">
                    {stage}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stepper active stage description card */}
          {(() => {
            const inf = lifecycleDetails[activeLifecycleStage];
            return (
              <div className="bg-white p-6 rounded-2xl border border-[#E2E0DC]/50 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 text-left items-stretch">
                
                {/* Meta block - 5 cols */}
                <div className="md:col-span-5 space-y-4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E2E0DC]/40 pb-6 md:pb-0 md:pr-6">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono tracking-widest text-[#E69F50] font-bold uppercase block">
                      Active State Analysis
                    </span>
                    <h3 className="text-xl font-bold text-[#0D3133] font-sans">
                      Stage {["Open", "Assigned", "In Progress", "Pending", "Resolved", "Closed"].indexOf(activeLifecycleStage) + 1}: {activeLifecycleStage}
                    </h3>
                    <p className="text-xs text-[#73847B] leading-relaxed font-sans font-medium">
                      {inf.desc}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between py-1 border-b my-2">
                      <span className="text-stone-400">Time Benchmark:</span>
                      <span className="font-mono font-bold text-[#0D3133]">{inf.time}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-stone-400">Assigned Actor:</span>
                      <span className="font-mono font-bold text-[#0D3133]">{inf.agent}</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Log Feed - 7 cols */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-4 text-xs">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-[#73847B] font-bold block uppercase tracking-wider">
                      Automated Pipeline Event Records
                    </span>
                    <div className="space-y-1.5 font-mono max-h-[140px] overflow-y-auto">
                      {inf.logs.map((log, i) => (
                        <div key={i} className="p-2 bg-[#FAFAF9] rounded border border-stone-100 flex items-start gap-1.5 leading-snug">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E69F50] text-[#E69F50] shrink-0 mt-1.5" />
                          <span>{log}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational simulation triggers */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E2E0DC]/30">
                    <button 
                      onClick={() => {
                        const states = ["Open", "Assigned", "In Progress", "Pending", "Resolved", "Closed"];
                        const nextIdx = (states.indexOf(activeLifecycleStage) + 1) % states.length;
                        setActiveLifecycleStage(states[nextIdx]);
                      }}
                      className="py-1.5 px-3 bg-[#0D3133] hover:bg-[#164347] text-white rounded-md text-[10px] font-mono font-bold uppercase transition-all cursor-pointer active:scale-95"
                    >
                      Next Step In Pipeline →
                    </button>
                    <span className="text-[10px] text-[#73847B] italic flex items-center justify-center">
                       Click are top buttons directly to hop stages, or trigger next pipeline sequence!
                    </span>
                  </div>
                </div>

              </div>
            );
          })()}

        </div>
      </section>

      {/* ==========================================
          SECTION 3: ADVANCED TICKET ORGANIZATION
          ========================================== */}
      <section className="bg-[#FAFAF9] rounded-[32px] border border-[#E2E0DC]/60 p-6 md:p-10 relative overflow-hidden">
        <div className="absolute top-[20%] left-[8%] w-[500px] h-[500px] rounded-full bg-[#E69F50]/4 blur-[130px] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Relational diagram left */}
          <div className="lg:col-span-7 bg-white p-4 md:p-6 rounded-2xl border border-[#E2E0DC]/60 relative shadow-xs flex flex-col justify-between min-h-[460px]">
            
            <div className="border-b pb-3 mb-6">
              <span className="text-[9px] font-mono uppercase text-[#73847B] tracking-widest font-bold">Relational Map Generator</span>
              <h4 className="text-sm font-bold text-[#0D3133] font-sans">Enterprise Cascading Issue Dependencies</h4>
            </div>

            {/* Simulated relational flow tree */}
            <div className="space-y-6 flex-1 flex flex-col justify-center relative">
              {/* Connector lines SVG overlay */}
              <div className="absolute inset-0 pointer-events-none z-0 hidden sm:block">
                <svg className="w-full h-full" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Parent to Child 1 */}
                  <path d="M 250 55 L 120 120" stroke="#E2E0DC" strokeWidth="2" strokeDasharray="4" />
                  {/* Parent to Child 2 */}
                  <path d="M 250 55 L 380 120" stroke="#E2E0DC" strokeWidth="2" strokeDasharray="4" />
                  {/* Duplicate trigger */}
                  <path d="M 120 155 L 120 180" stroke="#E69F50" strokeWidth="1.5" strokeDasharray="2" />
                </svg>
              </div>

              {/* Node 1: Master Parent */}
              <div className="flex justify-center relative z-10">
                <button
                  onClick={() => setSelectedRelNode("parent")}
                  className={`p-3 rounded-xl border text-left max-w-[280px] w-full transition-all cursor-pointer ${
                    selectedRelNode === "parent" 
                      ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md scale-105" 
                      : "bg-[#FAFAF9] text-[#0D3133] border-[#E2E0DC] hover:border-[#0D3133]"
                  }`}
                >
                  <div className="flex justify-between items-center text-[8px] font-mono tracking-wider font-bold">
                    <span className="text-[#E69F50]">PARENT BLOCKER</span>
                    <span>TKT-4412</span>
                  </div>
                  <strong className="text-xs block truncate mt-1">AWS Gateway Timeout Pipeline Exception</strong>
                  <span className="text-[9px] opacity-75 font-medium leading-none block mt-0.5">Critical Severity | SRE Active</span>
                </button>
              </div>

              {/* Children Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                
                {/* Child A */}
                <button
                  onClick={() => setSelectedRelNode("childA")}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedRelNode === "childA" 
                      ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md scale-102" 
                      : "bg-[#FAFAF9] text-[#0D3133] border-[#E2E0DC] hover:border-[#0D3133]"
                  }`}
                >
                  <div className="flex justify-between items-center text-[8px] font-mono tracking-wider font-bold">
                    <span className={selectedRelNode === "childA" ? "text-white" : "text-emerald-600"}>DEPENDENT CHILD 3A</span>
                    <span>TKT-4413</span>
                  </div>
                  <strong className="text-xs block truncate mt-1">Verification DNS loop signature lags</strong>
                  <span className="text-[9px] opacity-75 block mt-0.5">High Severity | Sarah Johnson</span>
                </button>

                {/* Child B */}
                <button
                  onClick={() => setSelectedRelNode("childB")}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedRelNode === "childB" 
                      ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md scale-102" 
                      : "bg-[#FAFAF9] text-[#0D3133] border-[#E2E0DC] hover:border-[#0D3133]"
                  }`}
                >
                  <div className="flex justify-between items-center text-[8px] font-mono tracking-wider font-bold">
                    <span className={selectedRelNode === "childB" ? "text-white" : "text-emerald-600"}>DEPENDENT CHILD 3B</span>
                    <span>TKT-4414</span>
                  </div>
                  <strong className="text-xs block truncate mt-1">Stripe payment callback retries timeout</strong>
                  <span className="text-[9px] opacity-75 block mt-0.5">Medium Severity | Priya Kumar</span>
                </button>

              </div>
            </div>

            {/* Relational details inspection block */}
            <div className="mt-6 p-4 bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/60 text-xs text-left text-[#0D3133] font-sans">
              <strong className="block text-[#0D3133] uppercase font-mono text-[9px] tracking-wider mb-1 text-[#E69F50]">
                {selectedRelNode === "parent" ? "Viewing Parent Cascading Contract" : 
                 selectedRelNode === "childA" ? "Viewing Child Node A Detail" : "Viewing Child Node B Detail"}
              </strong>
              {selectedRelNode === "parent" && (
                <p className="text-stone-500 font-medium leading-relaxed font-sans">
                  <strong>Automated Cascading Rules Active:</strong> Safely resolves multiple child nodes instantly. Resolving TKT-4412 will auto-dispatch resolving callbacks to TKT-4413 and TKT-4414, resolving subissues with zero manual intervention.
                </p>
              )}
              {selectedRelNode === "childA" && (
                <p className="text-stone-500 font-medium leading-relaxed font-sans">
                  <strong>DNS validation loop parameters:</strong> Labeled as dependent on TKT-4412. Upstream certificate handshakes are disabled until AWS replica endpoints receive a healthy ping code signature.
                </p>
              )}
              {selectedRelNode === "childB" && (
                <p className="text-stone-500 font-medium leading-relaxed font-sans">
                  <strong>Stripe webhook fallback exception:</strong> Under active test simulation. Blocked by parental DNS outage. Retry loops Scheduled for automatic trigger every 15 minutes.
                </p>
              )}
            </div>

          </div>

          {/* Relational details explanation right */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
              Advanced Organization
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
              Organize and Group Complex Cascades
            </h2>
            <p className="text-sm text-[#73847B] leading-relaxed">
              Don't manually address repetitive server warnings or isolated customer tickets. Group linked issues into relational parent-child cascading contracts to mass-update active incident responses securely.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex gap-4.5 items-start">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                  <GitMerge className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0D3133]">Smart Duplicate Merges</h4>
                  <p className="text-xs text-[#73847B] leading-relaxed font-sans">Spot identical incoming pings instantly and merge related queues to prevent ticket pileups.</p>
                </div>
              </div>

              <div className="flex gap-4.5 items-start">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                  <GitFork className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0D3133]">Parent-Child Splitting</h4>
                  <p className="text-xs text-[#73847B] leading-relaxed font-sans">Isolate complex, multi-variable issues into specific operational tasks assignable to specialized operators.</p>
                </div>
              </div>
            </div>

            <div className="text-[11px] bg-[#0D3133]/5 p-3 rounded-lg text-[#0D3133] flex gap-2 font-sans font-semibold">
              <span>💡</span>
              <span>Interactive diagram: Click Parent Node or Child cards to load relational metadata logs.</span>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 4: WORK LOGS & AUDIT TRAIL
          ========================================== */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#E2E0DC]/60 pb-6">
          <div className="text-left space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase">
              Compliance Ledger
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#0D3133]">
              Comprehensive Work Logs & Audit Trail
            </h2>
            <p className="text-sm text-[#73847B]">
              Every configuration shift, agent comment, and automatic stage transition is permanently and securely indexed.
            </p>
          </div>

          {/* Interactive filter control */}
          <div className="flex gap-1 bg-[#FAFAF9] p-1.5 rounded-full border border-[#E2E0DC]/50">
            {["All", "Agent Action", "SLA Warning", "Security Log"].map((f) => (
              <button
                key={f}
                onClick={() => setAuditFilter(f)}
                className={`text-[10px] uppercase font-mono font-bold px-3.5 py-1.5 rounded-full cursor-pointer transition-all ${
                  auditFilter === f 
                    ? "bg-[#0D3133] text-white shadow-xs" 
                    : "text-[#73847B] hover:text-[#0D3133]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Audit list interface */}
        <div className="bg-white border border-[#E2E0DC]/60 rounded-3xl overflow-hidden shadow-xs">
          <div className="p-4 bg-[#FAFAF9] border-b border-[#E2E0DC]/40 grid grid-cols-12 gap-4 text-[10px] uppercase font-mono text-[#73847B] font-bold text-left">
            <div className="col-span-2">Timestamp</div>
            <div className="col-span-2">Verification Registry</div>
            <div className="col-span-2">Actor</div>
            <div className="col-span-6">Audit Event Details</div>
          </div>

          <div className="divide-y divide-[#E2E0DC]/40 text-left">
            {auditLogs
              .filter((log) => auditFilter === "All" || log.type === auditFilter)
              .map((log, index) => (
                <div key={index} className="p-4.5 grid grid-cols-12 gap-4 text-xs items-center whitespace-normal break-words hover:bg-[#FAFAF9]/30 transition-all">
                  <div className="col-span-12 sm:col-span-2 font-mono text-[11px] text-[#73847B]">
                    {log.time}
                  </div>
                  <div className="col-span-12 sm:col-span-2">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                      log.type === "Security Log" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                      log.type === "SLA Warning" ? "bg-amber-50 text-amber-700 border border-amber-150 text-amber-700" :
                      log.type === "Agent Action" ? "bg-blue-50 text-blue-700 border border-blue-100" :
                      "bg-zinc-50 text-zinc-600 border border-zinc-150"
                    }`}>
                      {log.type}
                    </span>
                  </div>
                  <div className="col-span-12 sm:col-span-2 font-bold text-[#0D3133] flex items-center gap-1 font-sans">
                    <span className="w-4 h-4 rounded-full bg-[#0D3133]/5 text-[#0D3133] text-[8px] font-mono font-bold inline-flex items-center justify-center">
                      ACT
                    </span>
                    {log.actor}
                  </div>
                  <div className="col-span-12 sm:col-span-6 text-[#73847B] leading-relaxed font-sans font-medium flex justify-between items-center gap-4">
                    <span>{log.text}</span>
                    <span className="text-[10px] font-mono opacity-50 bg-[#FAFAF9] px-2 py-0.5 border rounded shrink-0 hidden md:inline-block" title="Cryptographic Hash Verification Code">
                      {log.hash}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: BENEFITS BENTO GRID
          ========================================== */}
      <section className="space-y-12">
        <div className="text-center max-w-[800px] mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
            Why It Matters
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
            Smarter Operations. Less Manual Chore.
          </h2>
          <p className="text-sm text-[#73847B] max-w-[650px] mx-auto">
            Deploy centralized support ticketing systems optimized to elevate operator speeds, track SLA commitments strictly, and maintain pristine compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {[
            {
              title: "Reduce Manual Chore",
              desc: "Autopilot routing arrays parse and classify incoming support issues instantly to eliminate physical ingestion chores.",
              icon: Brain,
              color: "bg-emerald-500/10 text-emerald-600"
            },
            {
              title: "Prisinte SLA Tracking",
              desc: "Never drop commitment benchmarks with aggressive countdown timers, breach alerts, and automatic escalations.",
              icon: Clock,
              color: "bg-blue-500/10 text-blue-600"
            },
            {
              title: "Accelerated Incident Isolation",
              desc: "Diagnose problems faster with inline logs, complete thread dumps, and instant parent-child dependency trees.",
              icon: Layers,
              color: "bg-amber-500/10 text-[#E69F50]"
            },
            {
              title: "SOC2 Compliance Lock",
              desc: "Retain ironclad event audits, secure cryptographic signatures, and pristine permission parameters globally.",
              icon: Shield,
              color: "bg-rose-500/10 text-rose-600"
            }
          ].map((ben, idx) => {
            const Icon = ben.icon;
            return (
              <div 
                key={idx} 
                className="p-6 bg-white border border-[#E2E0DC]/60 rounded-2xl text-left space-y-4 shadow-xs hover:-translate-y-1.5 hover:shadow-md transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${ben.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0D3133] font-sans">
                  {ben.title}
                </h3>
                <p className="text-xs text-[#73847B] leading-relaxed font-sans font-medium">
                  {ben.desc}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* ==========================================
          SECTION 6: FEATURE FAQ ACCORDIONS
          ========================================== */}
      <section className="max-w-[850px] mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase">
            Troubleshoot FAQ
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-[#0D3133]">
            Common Ingress & Ticket Questions
          </h2>
        </div>

        <div className="space-y-3.5 text-left font-sans">
          {faqs.map((faq, i) => {
            const isOpen = activeFaqId === i;
            return (
              <div 
                key={i} 
                className="bg-white border border-[#E2E0DC]/65 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(i)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 focus:outline-none hover:bg-[#FAFAF9]"
                >
                  <strong className="text-sm font-bold text-[#0D3133] font-sans">
                    {faq.q}
                  </strong>
                  <span className={`w-6 h-6 rounded-full bg-[#0D3133]/5 text-[#0D3133] inline-flex items-center justify-center transition-all shrink-0 ${isOpen ? "rotate-180" : ""}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-[#73847B] leading-relaxed border-t border-[#E2E0DC]/30 animate-fade-in font-sans font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          SECTION 7: PREMIUM BRAND CTA
          ========================================== */}
      <section className="bg-gradient-to-br from-[#071E1F] via-[#0D3133] to-[#164347] rounded-3xl p-8 md:p-14 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 realtix-grid-texture-dark opacity-10 pointer-events-none" />
        <div className="absolute -top-[100px] -right-[100px] w-80 h-80 rounded-full bg-[#E69F50]/6 blur-[80px]" />
        
        <div className="max-w-[750px] mx-auto space-y-6 relative z-10">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase bg-[#E69F50]/10 px-3.5 py-1.5 rounded-full border border-[#E69F50]/20 inline-block">
            Deploy Today
          </span>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-white leading-tight">
            Transform Support Operations with REALTIX
          </h2>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-[600px] mx-auto font-sans">
            Streamline operational ticket tracking pipelines, coordinate critical incidents, deploy SRE alert metrics, and safeguard SLA records reliably.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <div className="flex flex-col items-center gap-1.5">
              <button
                onClick={() => navigateTo("/signup")}
                className="h-12 bg-[#E69F50] hover:bg-[#d58e41] text-[#0D3133] font-sans font-semibold text-sm px-8 rounded-xl shadow-lg transition-all transform hover:-translate-y-1 cursor-pointer"
              >
                Start Free Trial
              </button>
              <p className="text-[11px] text-zinc-400 font-sans mt-0.5">
                No credit card required
              </p>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <button
                onClick={() => navigateTo("/pricing")}
                className="h-12 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-sans font-medium text-sm px-8 rounded-xl transition-all cursor-pointer"
              >
                See Pricing
              </button>
              <p className="text-[11px] text-zinc-400 font-sans mt-0.5">
                14-day free trial included
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export const SaaSFeaturesPage: React.FC<FeaturesPageProps> = ({
  currentPath,
  navigateTo,
  b1Subject,
  setB1Subject,
  b1Priority,
  setB1Priority,
  b1AssignedAgent,
  setB1AssignedAgent,
  b1TicketsList,
  b1SuccessMessage,
  handleSubmitTicket,
  b2CustomSubject,
  setB2CustomSubject,
  b2Confidence,
  setB2Confidence,
  faqSearchQuery,
  setFaqSearchQuery,
  csatScoreVal,
  agentWorkloadVal,
  averageResolutionVal
}) => {
  // -------------------------------------------------------------
  // LOCAL STATES & CONSTANTS FOR DETAILED FEATURE MODULES
  // -------------------------------------------------------------
  
  // Section 3: Smart Ticket Walkthrough States
  const [b2ActiveStage, setb2ActiveStage] = useState<string>("In Progress");
  const [b3SelectedNode, setB3SelectedNode] = useState<string>("parent");
  const [b4Filter, setB4Filter] = useState<string>("All");
  const [b1Category, setB1Category] = useState<string>("Infrastructure");
  const [b1Description, setB1Description] = useState<string>(
    "Intermittent timeouts detected on the primary SQL replica link in region-west zone B."
  );

  // Section 4: AI Automation Showcase States
  const AI_PRESETS = [
    {
      id: 0,
      input: "My Outlook stopped syncing and emails stopped updating",
      summary: "Outlook synchronization issue detected affecting incoming email updates.",
      category: "Email Services",
      priority: "High",
      article: "Email Troubleshooting Guide",
      agent: "Infrastructure Support Team",
      confidence: 94
    },
    {
      id: 1,
      input: "The SAML single sign-on redirect returns a 403 Access Denied screen for marketing group",
      summary: "Active Directory SAML SSO token mismatch triggering 403 Exceptions.",
      category: "Identity & Access",
      priority: "Critical",
      article: "SSO Config & Handshake Manual",
      agent: "Identity & Security Team",
      confidence: 98
    },
    {
      id: 2,
      input: "Getting double-charged on every invoice for our annual subscription since the May upgrade",
      summary: "Billing pipeline discrepancy duplicating transactional charges post-upgrade.",
      category: "Finance & Billing",
      priority: "Medium",
      article: "Annual Billing FAQ Document",
      agent: "Financial Operations Group",
      confidence: 91
    },
    {
      id: 3,
      input: "How do I configure custom webhook alerts for system CPU spikes above 90%?",
      summary: "Inquiry on configuring outbound webhook alert triggers for high compute loads.",
      category: "API & Monitoring",
      priority: "Low",
      article: "Alert Rules & Endpoint Setup Guide",
      agent: "DevOps Engineering Portal",
      confidence: 89
    }
  ];

  const [aiActivePresetId, setAiActivePresetId] = useState<number>(0);
  const [aiInputText, setAiInputText] = useState("My Outlook stopped syncing and emails stopped updating");
  const [aiIsAnalyzing, setAiIsAnalyzing] = useState(false);
  const [aiStepCompleted, setAiStepCompleted] = useState<number>(5);

  const triggerAiTriage = (presetId: number) => {
    if (aiIsAnalyzing) return;
    setAiActivePresetId(presetId);
    setAiIsAnalyzing(true);
    setAiStepCompleted(0);
    setAiInputText(AI_PRESETS[presetId].input);

    setTimeout(() => {
      setAiIsAnalyzing(false);
      let step = 1;
      const interval = setInterval(() => {
        setAiStepCompleted(step);
        if (step >= 5) {
          clearInterval(interval);
        } else {
          step++;
        }
      }, 450);
    }, 1100);
  };

  // Section 5: Incident Reporting States & Constants
  const WEEK_DATA = [
    { week: "W1", count: 14, l1: 4, l2: 6, l3: 4, escalated: 6, resolutionTime: 5.1 },
    { week: "W2", count: 19, l1: 5, l2: 8, l3: 6, escalated: 8, resolutionTime: 4.8 },
    { week: "W3", count: 22, l1: 7, l2: 9, l3: 6, escalated: 11, resolutionTime: 4.5 },
    { week: "W4", count: 18, l1: 4, l2: 10, l3: 4, escalated: 7, resolutionTime: 4.3 },
    { week: "W5", count: 26, l1: 9, l2: 11, l3: 6, escalated: 14, resolutionTime: 4.2 },
    { week: "W6", count: 24, l1: 8, l2: 10, l3: 6, escalated: 12, resolutionTime: 4.2 }
  ];

  const [incActiveCard, setIncActiveCard] = useState<number>(0); // 0: Priority, 1: Escalation, 2: Resolution, 3: Analytics
  const [incSelectedWeek, setIncSelectedWeek] = useState<number>(5); // Default to Week 6
  const [incHoveredPriority, setIncHoveredPriority] = useState<string | null>(null);
  const [incLiveAlerts] = useState<number>(4);
  const [incSelectedMetricCard, setIncSelectedMetricCard] = useState<number | null>(null);

  const [incCountCritical, setIncCountCritical] = useState<number>(0);
  const [incCountEscalated, setIncCountEscalated] = useState<number>(0);
  const [incCountResolution, setIncCountResolution] = useState<number>(0);
  const [incCountSla, setIncCountSla] = useState<number>(0);

  useEffect(() => {
    let t1 = setTimeout(() => setIncCountCritical(24), 100);
    let t2 = setTimeout(() => setIncCountEscalated(12), 170);
    let t3 = setTimeout(() => setIncCountResolution(42), 240);
    let t4 = setTimeout(() => setIncCountSla(7), 310);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [incActiveCard]);

  // Section 6: Knowledge Center States
  const [kcSearchQuery, setKcSearchQuery] = useState<string>("");
  const [kcIsVoiceActive, setKcIsVoiceActive] = useState<boolean>(false);
  const [kcActiveCard, setKcActiveCard] = useState<number>(0); // 0: Articles, 1: Categories, 2: Forums, 3: AI
  const [kcSelectedCategory, setKcSelectedCategory] = useState<string>("All");
  const [kcIsSearching, setKcIsSearching] = useState<boolean>(false);
  const [kcShowAiSuggestions, setKcShowAiSuggestions] = useState<boolean>(true);
  const [kcVoiceTimerId, setKcVoiceTimerId] = useState<any>(null);

  const triggerVoiceSearch = () => {
    if (kcIsVoiceActive) {
      if (kcVoiceTimerId) clearTimeout(kcVoiceTimerId);
      setKcIsVoiceActive(false);
      return;
    }
    setKcIsVoiceActive(true);
    setKcSearchQuery("");
    setKcIsSearching(true);

    const voicePhrases = ["V", "VP", "VPN", "VPN ", "VPN S", "VPN Se", "VPN Set", "VPN Setup"];
    let i = 0;
    const interval = setInterval(() => {
      if (i < voicePhrases.length) {
        setKcSearchQuery(voicePhrases[i]);
        i++;
      } else {
        clearInterval(interval);
        setKcIsVoiceActive(false);
        setKcIsSearching(false);
      }
    }, 120);
    setKcVoiceTimerId(interval);
  };

  // Section 7: Analytics Dashboard States
  const [anActiveCard, setAnActiveCard] = useState<number>(0); // 0: Workload, 1: CSAT, 2: Leaderboard, 3: Operational Reporting
  const [anTickets, setAnTickets] = useState<number>(0);
  const [anResolved, setAnResolved] = useState<number>(0);
  const [anAvgRes, setAnAvgRes] = useState<number>(0);
  const [anCsat, setAnCsat] = useState<number>(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1500;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      setAnTickets(Math.floor(progress * 482));
      setAnResolved(Math.floor(progress * 126));
      setAnAvgRes(Math.round(progress * 3.2 * 10) / 10);
      setAnCsat(Math.floor(progress * 92));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  let pageBody: React.ReactNode = null;

  // -------------------------------------------------------------
  // 1. GENERAL FEATURES LIST PAGE
  // -------------------------------------------------------------
  if (currentPath === "/features") {
    pageBody = (
      <div className="space-y-16 animate-fade-in text-[#0D3133] py-8">
        <div className="max-w-[800px] text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest font-sans">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Platform Capabilities</span>
          </div>
          <h1 className="text-[44px] font-semibold tracking-tight text-[#0D3133] leading-tight font-sans">
            Continuous support systems built for scale.
          </h1>
          <p className="text-lg text-[#73847B] font-sans leading-relaxed">
            Explore our hyper-optimized diagnostic telemetry, automated routing triagers, neural knowledge databases, and Outpost workflows.
          </p>
        </div>

        {/* Feature Grid cards linking dynamically - EXACTLY matching home Section 2 styles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* CARD 1: Smart Ticket Management */}
          <div 
            onClick={() => navigateTo("/features/ticket-management")}
            className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full"
          >
            <div className="space-y-6">
              <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-[#73847B] border-b border-[#E2E0DC]/40 pb-2">
                  <span>Workflow Pipeline</span>
                  <span className="text-[#E69F50] font-bold">Active</span>
                </div>
                <div className="grid grid-cols-3 gap-2 py-2">
                  <div className="bg-white border border-[#E2E0DC]/70 rounded-md p-1.5 flex flex-col gap-1 shadow-sm">
                    <span className="text-[8px] font-mono font-bold text-[#E69F50]">NEW</span>
                    <div className="w-8 h-1 bg-[#0D3133]/20 rounded" />
                  </div>
                  <div className="bg-[#0D3133] rounded-md p-1.5 flex flex-col gap-1 shadow-sm text-white">
                    <span className="text-[8px] font-mono font-bold text-white/80">IN PROGRESS</span>
                    <div className="w-10 h-1 bg-white/40 rounded" />
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 rounded-md p-1.5 flex flex-col gap-1 shadow-sm">
                    <span className="text-[8px] font-mono font-bold text-emerald-600">SOLVED</span>
                    <div className="w-8 h-1 bg-emerald-200 rounded" />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133]">
                    <Layout className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D3133]">Smart Ticket Management</h3>
                </div>
                <p className="text-sm text-[#73847B] leading-relaxed">
                  Create, assign, merge and manage support tickets efficiently with absolute visual flow.
                </p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
              <span>Explore Module</span>
              <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
            </div>
          </div>

          {/* CARD 2: AI Ticket Intelligence */}
          <div 
            onClick={() => navigateTo("/features/ai-ticket-intelligence")}
            className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full"
          >
            <div className="space-y-6">
              <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex items-center justify-center">
                <div className="absolute w-24 h-24 rounded-full bg-[#E69F50]/10 animate-ping duration-[2000ms]" />
                <div className="absolute w-12 h-12 rounded-full bg-[#0D3133]/5 flex items-center justify-center z-10 border border-white">
                  <Brain className="w-6 h-6 text-[#E69F50]" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133]">
                    <Brain className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D3133]">AI Ticket Intelligence</h3>
                </div>
                <p className="text-sm text-[#73847B] leading-relaxed">
                  Generate instantaneous automated summary write-ups, custom recommendations, and resolution paths.
                </p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
              <span>Explore Module</span>
              <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
            </div>
          </div>

          {/* CARD 3: Incident Reporting */}
          <div 
            onClick={() => navigateTo("/features/incident-reporting")}
            className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full"
          >
            <div className="space-y-6">
              <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                <div className="flex justify-between items-center text-[9px] uppercase font-mono tracking-wider text-[#73847B]">
                  <span>Incident Latency Graph</span>
                  <span className="text-red-500 font-bold">P1 CRITICAL</span>
                </div>
                <div className="space-y-1.5 py-1">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-red-500 font-bold bg-red-50 px-1 py-0.5 rounded">L1 DB SPIKE</span>
                    <span className="text-[#0D3133] font-bold">98.2% SLA Left</span>
                  </div>
                  <div className="w-full h-2 bg-[#E2E0DC] rounded-full overflow-hidden relative">
                    <div className="h-full bg-[#E69F50] rounded-full animate-pulse px-2" style={{ width: "85%" }} />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133]">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D3133]">Incident Reporting</h3>
                </div>
                <p className="text-sm text-[#73847B] leading-relaxed">
                  Monitor enterprise critical incidents with direct priority tiering and detailed escalation pathways.
                </p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
              <span>Explore Module</span>
              <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
            </div>
          </div>

          {/* CARD 4: Knowledge Center */}
          <div 
            onClick={() => navigateTo("/features/knowledge-center")}
            className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full"
          >
            <div className="space-y-6">
              <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                <div className="w-full h-8 bg-white rounded-lg border border-[#E2E0DC] px-2.5 flex items-center justify-between text-[11px] text-[#73847B]">
                  <div className="flex items-center gap-1.5">
                    <Search className="w-3.5 h-3.5" />
                    <span>Search configuration...</span>
                  </div>
                  <span className="font-mono text-[9px] bg-[#FAFAF9] px-1 rounded border">⌘K</span>
                </div>
                <div className="flex items-center gap-2 py-1">
                  <span className="text-[9px] font-mono bg-[#0D3133]/5 text-[#0D3133] px-2 py-1 rounded font-bold"># SSO Auth</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133]">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D3133]">Knowledge Center</h3>
                </div>
                <p className="text-sm text-[#73847B] leading-relaxed">
                  Equip support teams with collaborative, robust, search-optimized articles and internal runbooks.
                </p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
              <span>Explore Module</span>
              <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
            </div>
          </div>

          {/* CARD 5: Dashboard Analytics */}
          <div 
            onClick={() => navigateTo("/features/dashboard-analytics")}
            className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full"
          >
            <div className="space-y-6">
              <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px] uppercase font-mono tracking-wider text-[#73847B]">
                  <span>Workload Stats tracker</span>
                  <span className="text-emerald-500 font-bold bg-emerald-50 px-1.5 rounded">+4.2% CSAT</span>
                </div>
                <div className="h-16 w-full flex items-end justify-between gap-1.5 px-2">
                  <div className="flex-1 bg-[#E2E0DC]/60 rounded-t-sm h-[30%]" />
                  <div className="flex-1 bg-[#E2E0DC]/60 rounded-t-sm h-[45%]" />
                  <div className="flex-1 bg-[#0D3133]/80 rounded-t-sm h-[85%]" />
                  <div className="flex-1 bg-[#E2E0DC]/60 rounded-t-sm h-[55%]" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133]">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D3133]">Dashboard Analytics</h3>
                </div>
                <p className="text-sm text-[#73847B] leading-relaxed">
                  Examine granular active queues, average metrics, customer trends, and workloads in real time.
                </p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
              <span>Explore Module</span>
              <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
            </div>
          </div>

          {/* CARD 6: SLA Automation */}
          <div 
            onClick={() => navigateTo("/features/sla-automation")}
            className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full"
          >
            <div className="space-y-6">
              <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex items-center justify-between">
                <div className="flex-1 flex flex-col gap-1 z-10">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#73847B]">Automated SLA Runbook</span>
                  <span className="text-[12px] font-bold text-[#0D3133]">Trigger Slack Alert</span>
                </div>
                <div className="relative w-16 h-16 flex items-center justify-center bg-white border border-[#E2E0DC] rounded-full shadow-sm">
                  <Clock className="w-8 h-8 text-[#E69F50] animate-pulse" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133]">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D3133]">SLA Automation</h3>
                </div>
                <p className="text-sm text-[#73847B] leading-relaxed">
                  Adhere strictly to target contract durations with programmatic escalations and automatic state triggers.
                </p>
              </div>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
              <span>Explore Module</span>
              <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
            </div>
          </div>

        </div>

        <div className="bg-[#FAFAF9] rounded-2xl border border-[#E2E0DC]/60 p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2">
            <h4 className="text-lg font-bold font-sans">Uncompromising Support SLA Enforcement</h4>
            <p className="text-sm text-[#73847B] max-w-[650px] font-sans">
              Every feature is wired with sub-millisecond Postgres/Spanner sync anchors to ensure critical SLA timers remain highly available.
            </p>
          </div>
          <button onClick={() => navigateTo("/signup")} className="px-6 py-3 bg-[#0D3133] hover:bg-[#164347] transition-all text-white font-semibold text-sm rounded-xl cursor-pointer">
            Start Free Trial
          </button>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 2. SMART TICKET MANAGEMENT DETAILS PAGE & WALKTHROUGH
  // -------------------------------------------------------------
  if (currentPath === "/features/ticket-management") {
    pageBody = <TicketManagementDetail navigateTo={navigateTo} />;
  }

  // -------------------------------------------------------------
  // 3. AI TICKET INTELLIGENCE DETAILS PAGE & WORKSPACE
  // -------------------------------------------------------------
  if (currentPath === "/features/ai-ticket-intelligence") {
    pageBody = (
      <div className="space-y-24 animate-fade-in text-[#0D3133] py-8">
        
        {/* Header Block */}
        <div className="max-w-[800px] text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D3133]/5 text-[#0D3133] font-mono text-[11px] uppercase font-semibold rounded-lg">
            <Brain className="w-4 h-4 text-[#E69F50]" />
            <span>Autopilot Neural Engine Module</span>
          </div>
          <h1 className="text-[44px] font-[600] text-[#0D3133] tracking-tight leading-tight font-sans">
            AI Ticket Intelligence Sandbox
          </h1>
          <p className="text-lg text-[#73847B] font-sans leading-relaxed">
            Classify, summarize, and draft resolutions automatically. Use advanced vector clustering to map issues before they contaminate live customer queues.
          </p>
        </div>

        {/* AI Sandbox block */}
        <div className="bg-[#FAF9F6] rounded-3xl p-6 md:p-8 border border-[#E2E0DC]/60 relative space-y-6">
          <div className="border-b border-[#E2E0DC]/40 pb-4">
            <h3 className="text-lg font-bold font-sans">Vector Triage Simulator</h3>
            <p className="text-xs text-[#73847B] font-sans">Select standard templates or write custom sentences. Observe calculated confidence rates and auto-generated reply mocks.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase text-[#73847B] block font-bold font-mono">Select Preset Incident Mocks</span>
              <div className="space-y-2 font-sans">
                {[
                  { label: "Okta MFA Loop Failure", sub: "MFA authentication timed out during corporate SSO migration." },
                  { label: "Kubernetes Replication Latency", sub: "Replica limits saturated on us-east namespace pool." },
                  { label: "Postgres Connection Pool Saturation", sub: "Database returned 502 with 200 connection locks." }
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => {
                      setB2CustomSubject(preset.sub);
                      setB2Confidence(94 + Math.floor(Math.random() * 5));
                    }}
                    className="w-full text-left p-3.5 bg-white hover:bg-[#0D3133]/5 border border-[#E2E0DC]/50 rounded-xl transition-all cursor-pointer block"
                  >
                    <h4 className="text-xs font-bold text-[#0D3133]">{preset.label}</h4>
                    <p className="text-[10px] text-[#73847B] truncate">{preset.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 font-sans">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-[#73847B] uppercase block font-bold">Analyzed Text Sandbox</label>
                <textarea
                  rows={3}
                  value={b2CustomSubject}
                  onChange={(e) => {
                    setB2CustomSubject(e.target.value);
                    setB2Confidence(80 + Math.floor(Math.random() * 19));
                  }}
                  className="text-xs w-full p-3 bg-white border border-[#E2E0DC] rounded-xl focus:border-[#0D3133]"
                  placeholder="Describe your incident spike here..."
                />
              </div>

              <div className="bg-[#0D3133] overflow-hidden text-white/90 p-5 rounded-xl border border-white/15 space-y-4 font-mono text-xs">
                <div className="flex justify-between items-center border-b border-white/15 pb-2">
                  <span className="text-[9px] text-white/50 uppercase">Triage Diagnostics</span>
                  <span className="text-emerald-400 text-[10px] font-bold">Confidence Match: {b2Confidence}%</span>
                </div>

                <div className="space-y-2">
                  <div>
                    <span className="text-[10px] text-white/40 block">Proposed Route Queue:</span>
                    <span className="font-bold text-[#E69F50]">INFRASTRUCTURE_DATABASE_ZONE_A</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 block">AI Automated Drafting Response:</span>
                    <p className="italic text-[11px] leading-relaxed text-white/80 font-sans">"Operator node message: Latency checks verified. We've routed active pool connection targets to secondary replica in Region West."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: AI AUTOMATION SHOWCASE (Moved from Homepage) */}
        <div id="ai-automation-section" className="w-full text-white pt-12 pb-12 px-6 lg:px-12 relative overflow-hidden bg-[#0D3133] rounded-[32px] border border-white/10 shadow-lg">
          
          <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-[#E69F50] opacity-[0.06] blur-[150px] pointer-events-none" />
          <div className="absolute inset-0 realtix-grid-texture-dark opacity-4 pointer-events-none z-0" />

          <div className="max-w-[1240px] mx-auto relative z-10 space-y-12">
            
            <div className="space-y-3">
              <span className="inline-block px-4 py-1.5 bg-white/8.5 border border-white/10 rounded-full text-xs font-mono font-semibold text-[#E69F50] uppercase tracking-wider">
                COGNITIVE ENGINE DOCK
              </span>
              <h2 className="text-[32px] font-[600] text-white tracking-tight leading-tight font-sans">
                Reduced SLA Response Times via Autopilot AI
              </h2>
              <p className="text-base text-white/80 font-sans max-w-[700px]">
                Watch how our neural parser runs automated summarizations, prioritizes critical incidents, runs vector classifications, and recommends resolving articles instantly.
              </p>
            </div>

            {/* AI Workspace layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
              
              {/* Left Column: Preset Categories cards */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-4 font-sans text-xs">
                {AI_PRESETS.map((card) => {
                  const isMatching = aiActivePresetId === card.id;
                  return (
                    <div
                      key={card.id}
                      onClick={() => triggerAiTriage(card.id)}
                      className={`group p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                        isMatching
                          ? "bg-white/[0.08] border-[#E69F50] shadow-md scale-[1.01]"
                          : "bg-white/[0.02] border-white/10 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-lg ${isMatching ? "bg-[#E69F50] text-white" : "bg-white/5 text-slate-300"}`}>
                          <Brain className="w-4 h-4" />
                        </div>
                        <div className="space-y-1 flex-1 min-w-0 text-white">
                          <h4 className="text-sm font-semibold truncate">{card.input}</h4>
                          <p className="text-xs text-white/60 line-clamp-1">{card.summary}</p>
                          <span className="text-[9px] font-mono text-[#E69F50] font-bold block pt-1 uppercase">Confidence Level: {card.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Processing Screen */}
              <div className="lg:col-span-7 bg-[#071E1F] rounded-2xl border border-white/10 p-6 flex flex-col justify-between space-y-4 text-white font-mono text-xs relative h-full">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span>SYSTEM METRICS: COGNITIVE_NODE_A</span>
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">ACTIVE_CORES_OK</span>
                </div>

                <div className="space-y-3 py-4 flex-1">
                  <div className="space-y-1">
                    <span className="text-white/40 block text-[9px] uppercase">COGNITIVE INGRESS INPUT</span>
                    <p className="text-white bg-white/5 p-3 rounded-lg border border-white/5 italic font-sans">{aiInputText}</p>
                  </div>

                  {aiIsAnalyzing ? (
                    <div className="py-6 text-center animate-pulse text-[#E69F50] font-bold flex items-center justify-center gap-2">
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>TUNING MODEL TOKENS...</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="p-3.5 bg-white/5 border border-white/5 rounded-xl">
                        <span className="text-white/40 block text-[9px] uppercase">Categorized Route</span>
                        <span className="font-bold text-[#E69F50]">{AI_PRESETS[aiActivePresetId].category}</span>
                      </div>
                      <div className="p-3.5 bg-white/5 border border-white/5 rounded-xl">
                        <span className="text-white/40 block text-[9px] uppercase">Incident Priority</span>
                        <span className="font-bold text-red-400">{AI_PRESETS[aiActivePresetId].priority}</span>
                      </div>
                      <div className="p-3.5 bg-white/5 border border-white/5 rounded-xl col-span-2">
                        <span className="text-white/40 block text-[9px] uppercase">AI Auto-Summary write-up</span>
                        <p className="font-sans text-white/80 text-xs leading-relaxed">{AI_PRESETS[aiActivePresetId].summary}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-white/30 text-center border-t border-white/5 pt-3">
                  ▲ Interactive Simulator: Click preset blocks in leftmost container to run AI pipeline categorization again.
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    );
  }

  // -------------------------------------------------------------
  // 4. INCIDENT REPORTING DETAILS PAGE & TELEMETRY
  // -------------------------------------------------------------
  if (currentPath === "/features/incident-reporting") {
    pageBody = <IncidentReportingDetail navigateTo={navigateTo} />;
  }

  // -------------------------------------------------------------
  // 5. KNOWLEDGE CENTER DETAILS PAGE & HANDBOOKS
  // -------------------------------------------------------------
  if (currentPath === "/features/knowledge-center") {
    pageBody = <KnowledgeCenterDetail navigateTo={navigateTo} />;
  }

  // -------------------------------------------------------------
  // 6. DASHBOARD ANALYTICS DETAILS PAGE & TELEMETRY
  // -------------------------------------------------------------
  if (currentPath === "/features/dashboard-analytics") {
    pageBody = <DashboardAnalyticsDetail navigateTo={navigateTo} />;
  }

  // -------------------------------------------------------------
  // 7. SLA AUTOMATION DETAILS PAGE
  // -------------------------------------------------------------
  if (currentPath === "/features/sla-automation") {
    pageBody = <SlaAutomationDetail navigateTo={navigateTo} />;
  }

  if (!pageBody) {
    return null;
  }

  const featureTabs = [
    { label: "Overview", path: "/features" },
    { label: "Ticket Management", path: "/features/ticket-management" },
    { label: "AI Intelligence", path: "/features/ai-ticket-intelligence" },
    { label: "Incident Reporting", path: "/features/incident-reporting" },
    { label: "Knowledge Center", path: "/features/knowledge-center" },
    { label: "Dashboard Analytics", path: "/features/dashboard-analytics" },
    { label: "SLA Automation", path: "/features/sla-automation" }
  ];

  return (
    <div className="space-y-8">
      {/* Dynamic Segmented Feature Control (Sticky Nav) */}
      <div className="sticky top-[80px] z-30 -mx-6 px-6 py-4 bg-white/75 backdrop-blur-md border-b border-[#E2E0DC]/50 flex justify-center items-center overflow-x-auto no-scrollbar">
        <div className="bg-[#0D3133]/5 p-1 rounded-full flex gap-1 relative items-center max-w-full overflow-x-auto no-scrollbar shadow-inner">
          {featureTabs.map((tab) => {
            const isActive = currentPath === tab.path;
            return (
              <button
                key={tab.path}
                onClick={() => navigateTo(tab.path)}
                className={`relative px-4.5 py-2.5 text-xs font-semibold rounded-full cursor-pointer transition-all duration-300 z-10 whitespace-nowrap ${
                  isActive ? "text-white" : "text-[#0D3133]/80 hover:text-[#E69F50]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFeatureIndicator"
                    className="absolute inset-0 bg-[#0D3133] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="animate-fade-in">
        {pageBody}
      </div>
    </div>
  );
};

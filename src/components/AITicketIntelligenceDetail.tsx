import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Brain, Sparkles, CheckCircle2, Clock, Play, RefreshCw, 
  Paperclip, ArrowRight, Info, AlertTriangle, ShieldCheck, 
  Terminal, ShieldAlert, BookOpen, Send, Mail, Server, Network, 
  ChevronDown, ChevronUp, Layers, Check, Zap, Users, Shield, Lock, Cpu
} from "lucide-react";

// Types and static data
interface ConversationMessage {
  sender: "customer" | "system";
  time: string;
  text: string;
}

interface DemoScenario {
  id: string;
  title: string;
  subject: string;
  category: string;
  initConfidence: number;
  messages: ConversationMessage[];
  summary: string;
  keyPoints: string[];
  suggestedResolution: string;
}

const DEPLOYED_SCENARIOS: DemoScenario[] = [
  {
    id: "SCN-01",
    title: "AWS Database Handshake Loop Timeout",
    subject: "Hanging Postgres processes returning connection refuse timeout in Region West-3A",
    category: "Infrastructure",
    initConfidence: 96,
    messages: [
      { sender: "customer", time: "09:41:00 UTC", text: "We are suddenly seeing a massive surge of 504 errors on our active user directories database workspace." },
      { sender: "system", time: "09:41:15 UTC", text: "Autopilot Alert: Postgres secondary node master reported connection pool saturation of 94% concurrent locks index." },
      { sender: "customer", time: "09:42:30 UTC", text: "We can't authenticate new enterprise portal requests. This is affecting around 14,000 active team seats. Need diagnostic support ASAP." }
    ],
    summary: "A high-severity database handshake deadlock in Western region servers. Connection pool exhaustion has compromised direct SAML directory verification.",
    keyPoints: [
      "Zone-West-3A network interfaces locked with saturating Postgres locks.",
      "Affecting directory authorization across 14,000 active corporate users.",
      "Identified P1 escalating risk: requires pool flush and DNS server fallback routing."
    ],
    suggestedResolution: "Initiate secondary replica fallback sequence to clean dangling pools, then execute a safe flusher shell script on live targets."
  },
  {
    id: "SCN-02",
    title: "SAML SSO Certificate Validation Failure",
    subject: "Okta metadata authentication failing with invalid cryptographic signature error",
    category: "Security",
    initConfidence: 94,
    messages: [
      { sender: "customer", time: "09:43:00 UTC", text: "We updated our identity configs standard mapping guidelines in Okta admin dashboard, and now SSO is dead for all developers." },
      { sender: "system", time: "09:43:40 UTC", text: "System Outpost Inbound Log: Crypto verification returned: SignatureVerificationException: public key mismatch." },
      { sender: "customer", time: "09:44:10 UTC", text: "We need this fixed before developer shifts begin in Europe, their workspace launch will throw 401 exceptions." }
    ],
    summary: "Cryptographic signature validation failure triggered during corporate Identity provider metadata synchronization with Okta servers.",
    keyPoints: [
      "SSO handshake failing with standard 401 unauthorized return codes.",
      "Caused by mismatch between registered workspace certificates and active Okta public keys.",
      "Requires rapid cryptographic rotation or metadata fallback sequence."
    ],
    suggestedResolution: "Refresh corporate SAML certificate chain using the automated Web-Admin dashboard tool to match active Okta assertions."
  },
  {
    id: "SCN-03",
    title: "Stripe Webhook Delivery Queue Saturation",
    subject: "Active billing webhooks lagging with retry retry limits exceeded on server-cluster-b",
    category: "Email/Billing",
    initConfidence: 98,
    messages: [
      { sender: "customer", time: "09:45:00 UTC", text: "Customers are complaining that after verifying checkout, their premium workspace seats are not being unlocked. Check webhook relays." },
      { sender: "system", time: "09:45:20 UTC", text: "Diagnostic Queue alert: 1,822 webhook handshake items holding status: RETRY_DELAYED on server west nodes." },
      { sender: "customer", time: "09:46:12 UTC", text: "This is creating subscription lag and charging cards without enabling workspace dashboards. We are receiving support ticket floods." }
    ],
    summary: "Stripe webhooks queue saturation because of high processing lag on subscriber state handlers. 1,822 billing payloads currently holding retry buffers.",
    keyPoints: [
      "Stripe checkout webhooks queue experiencing server processing bottlenecks.",
      "1,822 checkout items holding statuses: RETRY_DELAYED on Region West.",
      "Users charged successfully but workspace capabilities holding blocked, causing a ticket flood."
    ],
    suggestedResolution: "Temporarily scale webhook worker pool nodes from 3x to 12x threads, then clear blocked routing buffers using the database flush panel."
  }
];

export const AITicketIntelligenceDetail: React.FC<{ navigateTo: (path: string) => void }> = ({ navigateTo }) => {
  // Scenario selector for Section 1 (AI Summary Demo)
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("SCN-01");
  const currentScenario = DEPLOYED_SCENARIOS.find(s => s.id === selectedScenarioId) || DEPLOYED_SCENARIOS[0];
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [generatedText, setGeneratedText] = useState<string>("");
  const [generationStep, setGenerationStep] = useState<number>(0);

  // Section 2 Interactive Prioritization Card List
  const [priorityCards, setPriorityCards] = useState([
    { id: "p1", level: "CRITICAL", confidence: 99.1, sla: "15 Min", issue: "AWS Postgres Master deadlock", reason: "Saturating connection pools locks authentication region-wide.", risk: "Severe SLA breach potential" },
    { id: "p2", level: "HIGH", confidence: 94.6, sla: "1 Hour", issue: "SAML SSO expired credentials validation", reason: "Prevents EU team from logging in to active workspaces.", risk: "Workspace accessibility block" },
    { id: "p3", level: "MEDIUM", confidence: 92.4, sla: "4 Hours", issue: "Stripe API billing webhook retries lag", reason: "Workspace activation delayed but payment completed successfully.", risk: "Minor customer satisfaction drop" },
    { id: "p4", level: "LOW", confidence: 89.2, sla: "24 Hours", issue: "Custom signature avatar asset upload error", reason: "Isolated incident affecting individual corporate team member profiles.", risk: "Cosmetic static issue" }
  ]);
  const [isPrioritizing, setIsPrioritizing] = useState(false);

  // Section 3 Auto-Categorization Particle Pipeline
  const [categorizedCounts, setCategorizedCounts] = useState({
    Email: 142,
    Network: 91,
    Infrastructure: 284,
    Accounts: 110,
    Security: 78
  });
  const [activeParticleIndex, setActiveParticleIndex] = useState<number | null>(null);
  const [particleCategory, setParticleCategory] = useState<string>("");
  const [particleSubject, setParticleSubject] = useState<string>("");

  // Section 4 AI Suggestions UI state
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState<number>(0);
  const [customFeedbackMessage, setCustomFeedbackMessage] = useState<string | null>(null);
  const [showFloatToast, setShowFloatToast] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string>("Knowledge Match Found for AWS Postgres timeout");

  // Section 5 Interactive Workflow Automation Stepper
  const [currentWorkflowStep, setCurrentWorkflowStep] = useState<number>(0);

  // Section 7 FAQ Accordion States
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Hero Section interactive dashboard metrics
  const [heroMetricIndex, setHeroMetricIndex] = useState<number>(0);
  const [heroMetrics, setHeroMetrics] = useState({
    tokensParsed: 4892200,
    responseTimeSaved: 12.8,
    accuracyRate: 99.4,
    agentDeflection: 54.3
  });

  // Cycle through some hero statistics to show dynamic active systems
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroMetrics(prev => ({
        tokensParsed: prev.tokensParsed + Math.floor(Math.random() * 50) + 12,
        responseTimeSaved: Number((prev.responseTimeSaved + 0.1).toFixed(1)),
        accuracyRate: Number((99.4 + Math.random() * 0.2).toFixed(1)),
        agentDeflection: prev.agentDeflection > 56 ? 53.8 : Number((prev.agentDeflection + 0.05).toFixed(1))
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Handle Scenario Summary generation typing effect simulation
  useEffect(() => {
    setGeneratingSummary(true);
    setGeneratedText("");
    setGenerationStep(0);
    
    const steps = [
      "Neural Pipeline mapping conversation logs...",
      "Extracting critical incident indicators...",
      "Comparing matched Postgres / Cryptographic databases...",
      "Drafting executive summary metadata...",
      "Finalized Insights Compiled."
    ];

    let timer1: NodeJS.Timeout;
    let timer2: NodeJS.Timeout;
    let textIndex = 0;
    const targetText = currentScenario.summary;

    const runSteps = (idx: number) => {
      if (idx < steps.length) {
        setGenerationStep(idx);
        timer1 = setTimeout(() => {
          runSteps(idx + 1);
        }, 600);
      } else {
        // Now type out the letters
        setGeneratingSummary(false);
        const typeLetter = () => {
          if (textIndex < targetText.length) {
            setGeneratedText(prev => prev + targetText.charAt(textIndex));
            textIndex++;
            timer2 = setTimeout(typeLetter, 8);
          }
        };
        typeLetter();
      }
    };

    runSteps(0);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [selectedScenarioId]);

  // Simulate priority re-validation sort algorithm
  const handleSimulateReevaluate = () => {
    setIsPrioritizing(true);
    setTimeout(() => {
      // Rotate cards to simulate dynamic priorities sorting
      setPriorityCards(prev => {
        const shuffled = [...prev];
        // Shift priority queue items subtly
        const critical = shuffled.find(c => c.level === "CRITICAL")!;
        const high = shuffled.find(c => c.level === "HIGH")!;
        const med = shuffled.find(c => c.level === "MEDIUM")!;
        const low = shuffled.find(c => c.level === "LOW")!;
        
        // Return re-prioritized list
        return [critical, high, med, low].map(c => {
          return {
            ...c,
            confidence: Number((c.confidence + (Math.random() * 0.4 - 0.2)).toFixed(1))
          };
        });
      });
      setIsPrioritizing(false);
      setToastMessage("AI Priority Score Matrix re-evaluated across nodes.");
      setShowFloatToast(true);
    }, 1200);
  };

  // Simulate incoming ticket particle flow to category
  const runParticleTriage = () => {
    const stream = [
      { sub: "Billing invoice checkout failure SAML auth", cat: "Accounts" },
      { sub: "Critical region zone failover replication timeout", cat: "Infrastructure" },
      { sub: "Public corporate firewall lock config mismatch", cat: "Security" },
      { sub: "Email digest queues delay buffer limit reached", cat: "Email" },
      { sub: "Router latency spike under corporate VPN", cat: "Network" }
    ];
    const item = stream[Math.floor(Math.random() * stream.length)];
    setParticleSubject(item.sub);
    setParticleCategory(item.cat);
    setActiveParticleIndex(0);

    // Sequence of animations moving down paths index
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setActiveParticleIndex(step);
      if (step >= 4) {
        clearInterval(interval);
        setActiveParticleIndex(null);
        // Increment the count
        setCategorizedCounts(prev => {
          const key = item.cat as keyof typeof prev;
          return {
            ...prev,
            [key]: prev[key] + 1
          };
        });
        setToastMessage(`Autopilot: "${item.sub}" classified into ${item.cat}`);
        setShowFloatToast(true);
      }
    }, 400);
  };

  const faqItems = [
    {
      q: "How does AI summarize tickets?",
      a: "Our Autopilot engine analyzes full agent-customer transcripts, eliminates unnecessary conversational noise, filters out personal user attributes safely, and captures core technical descriptors (like database pool saturation states) in a few bullet points with high precision."
    },
    {
      q: "Can AI prioritize tickets automatically?",
      a: "Yes. By evaluating client tier classifications, checking inbound symptom keywords against past production post-mortems, and checking for operational risk parameters, the system ranks the ticket instantly as Critical, High, Medium, or Low and establishes active SLA countdown limits."
    },
    {
      q: "Can AI suggest the exact code or steps to resolve issues?",
      a: "Yes. The knowledge matching engine scans historical SRE runbooks, Git commits, and previous successful resolutions, then crafts exact suggested terminal code blocks, database scripts, or text-based troubleshooting responses for the on-duty agent to authorize in one click."
    },
    {
      q: "Can AI categorize automatically?",
      a: "Absolutely. Our multi-class semantic classifiers evaluate structural phrases and route tickets to dedicated specialist teams (e.g. Infrastructure, SSO Security, Billing/Accounts) immediately upon arrival, avoiding the traditional manual triage bottleneck."
    }
  ];

  return (
    <div className="space-y-24 bg-#FDFCFA text-[#0D3133]">
      
      {/* Floating high-fidelity toast notification */}
      <AnimatePresence>
        {showFloatToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-[#0D3133] text-white border border-white/10 rounded-2xl p-4 shadow-xl max-w-sm flex items-start gap-3"
          >
            <div className="p-1.5 bg-[#E69F50]/20 rounded-lg text-[#E69F50]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1 text-left">
              <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">AUTOPILOT COGNITIVE MONITOR</span>
              <p className="text-xs mt-0.5 leading-relaxed font-sans font-medium text-slate-100">{toastMessage}</p>
            </div>
            <button 
              onClick={() => setShowFloatToast(false)}
              className="text-[#E2E0DC] hover:text-white text-xs font-bold leading-none cursor-pointer self-start ml-2"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================================
          HERO SECTION: PREMIUM INTEGRATED AI DASHBOARD
          ============================================================================ */}
      <section className="relative rounded-[32px] overflow-hidden bg-gradient-to-r from-[#071E1F] via-[#0D3133] to-[#164347] text-white py-16 px-6 md:px-12 border border-[#E2E0DC]/20 shadow-xl">
        {/* Glow overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-[#E69F50]/12 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-center relative z-10 max-w-7xl mx-auto">
          
          {/* HERO LEFT CONTENT */}
          <div className="xl:col-span-5 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-[#E69F50] border border-white/15 rounded-full text-xs font-mono font-bold tracking-wider uppercase">
              <Brain className="w-3.5 h-3.5 animate-pulse" />
              <span>AI TICKET INTELLIGENCE</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.1] font-sans">
              Let AI Handle <br />
              <span className="text-[#E69F50]">Repetitive Work</span>
            </h1>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans max-w-[480px]">
              Use deep neural agents behind the scenes to summarize conversations, prioritize requests, categorize tickets, and recommend resolving solutions automatically. No chatbot lockups—just pure embedded workflow intelligence.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => {
                  setToastMessage("Demo trial setup initialized. Project parameter loaded successfully.");
                  setShowFloatToast(true);
                }}
                className="px-6 py-3.5 bg-[#E69F50] hover:bg-[#f0ab64] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg hover:translate-y-[-1px] active:translate-y-[1px]"
              >
                Start Free Trial
              </button>
              <button 
                onClick={() => {
                  setToastMessage("Interactive calendar booking mapped below.");
                  setShowFloatToast(true);
                }}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/10 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer hover:translate-y-[-1px]"
              >
                Book Demo
              </button>
            </div>

            {/* REAL-TIME COUNTERS GRID */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8 mt-8">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Tokens Parsed</span>
                <div className="text-xl font-bold font-mono text-[#E69F50]">{heroMetrics.tokensParsed.toLocaleString()}</div>
                <span className="text-[9px] text-slate-500 font-sans">Active daily pipeline stream</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Avg Agent Deflection</span>
                <div className="text-xl font-bold font-mono text-[#E69F50]">{heroMetrics.agentDeflection}%</div>
                <span className="text-[9px] text-slate-500 font-sans">Auto-routed or resolved</span>
              </div>
            </div>
          </div>

          {/* HERO RIGHT: AI WORKSPACE DASHBOARD (GLASS EFFECT) */}
          <div className="xl:col-span-7">
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden text-left space-y-6">
              
              {/* Header inside workspace */}
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[10px] uppercase text-slate-400 tracking-wider">WORKSPACE :: REALTIX-AUTOPILOT-INTELLIGENCE</span>
                </div>
                <span className="text-[9px] font-mono font-bold bg-[#E69F50]/20 text-[#E69F50] border border-[#E69F50]/30 px-2 py-0.5 rounded-md uppercase">Core: Neural-v4</span>
              </div>

              {/* Grid workspace compartments */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                
                {/* Active Triage compartment */}
                <div className="bg-slate-900/40 rounded-2xl border border-white/5 p-4 space-y-3 font-sans">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] text-slate-400 block font-semibold">COGNITIVE INGRESS FEED</span>
                    <span className="text-[9px] font-mono text-emerald-400">CLASSIFIED ✓</span>
                  </div>
                  
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5 relative">
                    <strong className="block text-white text-xs">AWS Database Handshake Loop Timeout</strong>
                    <div className="flex justify-between text-[9px] font-mono text-slate-400 pt-2 border-t border-white/5 mt-2">
                      <span>Category: Infrastructure</span>
                      <span className="text-red-400 font-bold">Severity: Critical</span>
                    </div>
                  </div>

                  <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1.5 text-[11px] text-slate-300">
                    <span className="text-[9px] font-mono uppercase text-[#E69F50] block font-bold">Recommended SRE Handbook Match:</span>
                    <span className="block font-semibold">"POSTGRES_PG_LOCKS_RECOVERY"</span>
                    <p className="text-[10px] leading-relaxed text-slate-400">Forces immediate thread cleanup sequence safely using target Region replica fallbacks.</p>
                  </div>
                </div>

                {/* Live Confidence telemetry metrics */}
                <div className="space-y-4">
                  
                  {/* Category confirmation list */}
                  <div className="bg-slate-900/40 rounded-xl border border-white/5 p-4 space-y-3 font-sans">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Classification Scores</span>
                    <div className="space-y-2.5">
                      {[
                        { label: "Infrastructure (Database)", val: 96, color: "bg-emerald-500" },
                        { label: "Security (SSO Auth)", val: 3, color: "bg-white/10" },
                        { label: "General Admin", val: 1, color: "bg-white/10" }
                      ].map((item, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-mono">
                            <span className="text-slate-300">{item.label}</span>
                            <span className="font-bold text-white">{item.val}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Quick Response module */}
                  <div className="bg-gradient-to-br from-[#E69F50]/15 to-amber-500/5 rounded-xl border border-[#E69F50]/20 p-4 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
                      <span className="text-[9px] font-mono font-bold uppercase text-[#E69F50]">Autopilot Suggested Code Resolve</span>
                    </div>
                    <code className="block bg-slate-950/60 p-2.5 rounded-lg border border-white/5 text-[9px] text-slate-300 font-mono truncate">
                      node flusher.js --target=Region-West --force=pool
                    </code>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-emerald-400 font-mono">Approved Confidence: {heroMetrics.accuracyRate}%</span>
                      <button 
                        onClick={() => {
                          setToastMessage("AI resolve code pushed to secondary execution shell.");
                          setShowFloatToast(true);
                        }}
                        className="p-1 px-2.5 bg-[#E69F50] hover:bg-amber-500 text-white font-mono uppercase text-[8px] font-bold tracking-wider rounded cursor-pointer transition-colors"
                      >
                        Push Script
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Connected neural nodes decoration map */}
              <div className="pt-2 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between text-[9px] font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  <span>Incoming payload queues monitored: LIVE</span>
                </div>
                <div className="space-x-3">
                  <span>SSL_PORT: 443</span>
                  <span>Model Latency: 42ms</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ============================================================================
          SECTION 1: AI SUMMARY DEMO
          ============================================================================ */}
      <section className="space-y-12">
        <div className="max-w-[800px] text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E69F50]/15 text-[#E69F50] border border-[#E69F50]/20 rounded-full text-xs font-mono font-bold tracking-wider uppercase">
            <span>SECTION 01 :: CONTEXT CONDENSATION</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
            Convert Long Conversations Into Quick Insights
          </h2>
          <p className="text-sm md:text-base text-[#73847B] max-w-[650px] font-sans">
            Streamline operational triage by extracting context directly from lengthy custom support transcripts, log files, or multi-party chat exchanges instantly.
          </p>
        </div>

        {/* Dynamic Interactive Panel */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 sticky-container">
          
          {/* Transcript/Inbox Left Column */}
          <div className="xl:col-span-5 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl p-6 flex flex-col justify-between h-[520px]">
            <div className="space-y-4 flex-1 flex flex-col min-h-0">
              <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-3">
                <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">CHOOSE LIVE INCIDENT SCENARIO</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#E69F50] animate-pulse" />
              </div>

              {/* Scenario pills */}
              <div className="flex flex-col gap-2">
                {DEPLOYED_SCENARIOS.map((scenario) => (
                  <button
                    key={scenario.id}
                    onClick={() => setSelectedScenarioId(scenario.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                      selectedScenarioId === scenario.id
                        ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md"
                        : "bg-white hover:bg-stone-50 border-stone-200 text-[#0D3133]"
                    }`}
                  >
                    <div className="flex justify-between items-center text-[9px] font-mono opacity-80 mb-1">
                      <span>{scenario.id}</span>
                      <span className={selectedScenarioId === scenario.id ? "text-[#E69F50] font-bold" : "text-[#73847B]"}>
                        Match: {scenario.initConfidence}%
                      </span>
                    </div>
                    <strong className="block truncate font-semibold">{scenario.title}</strong>
                  </button>
                ))}
              </div>

              {/* Chat timeline interface */}
              <div className="flex-1 overflow-y-auto mt-4 p-3 bg-white border border-stone-100 rounded-2xl space-y-3 font-sans text-xs custom-scrollbar">
                {currentScenario.messages.map((msg, i) => (
                  <div key={i} className={`flex flex-col ${msg.sender === 'customer' ? 'items-start' : 'items-end'}`}>
                    <div className="flex items-center gap-1.5 text-[8px] font-mono text-[#73847B] mb-0.5 px-1">
                      <span>{msg.sender === 'customer' ? 'Enterprises Customer Client' : 'Automated Diagnostic Node'}</span>
                      <span>•</span>
                      <span>{msg.time}</span>
                    </div>
                    <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                      msg.sender === 'customer' 
                        ? 'bg-stone-100/80 text-[#0D3133]' 
                        : 'bg-[#0D3133]/5 text-[#0D3133] border border-[#0D3133]/15 font-mono text-[10px]'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[9px] tracking-wide font-mono text-center text-[#73847B] border-t border-[#E2E0DC]/40 pt-3 mt-4">
              ▲ Interactive Simulator: Click other incident blocks to load new logs immediately.
            </div>
          </div>

          {/* AI generated summary Right Column */}
          <div className="xl:col-span-7 bg-white border border-[#E2E0DC]/60 rounded-3xl p-6 flex flex-col justify-between h-[520px] relative overflow-hidden">
            {/* Ambient neural grid pattern decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(#e69f50_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

            <div className="space-y-4 flex-1 flex flex-col min-h-0 relative z-10">
              <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E69F50]" />
                  <span className="text-[10px] font-mono font-bold uppercase text-[#0D3133]">COGNITIVE CONDENSATION LOG: AUTOPILOT-V4</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5 font-bold">
                  CONFIDENCE Index: 94%
                </span>
              </div>

              {/* Stepper parsing timeline when loading */}
              {generatingSummary ? (
                <div className="flex-1 flex flex-col justify-center items-center py-8 space-y-4">
                  <div className="p-4 bg-[#E69F50]/10 rounded-full text-[#E69F50] animate-spin">
                    <RefreshCw className="w-8 h-8" />
                  </div>
                  <div className="text-center space-y-1">
                    <h4 className="text-xs font-mono font-bold text-[#0D3133] uppercase">AI Generating Context Realtime</h4>
                    <span className="text-[10px] font-mono text-[#73847B] block">{DEPLOYED_SCENARIOS.find(s=>s.id===selectedScenarioId)?.title}</span>
                  </div>
                  <div className="max-w-xs w-full bg-stone-100 h-1.5 rounded-full overflow-hidden border border-stone-200">
                    <div 
                      className="h-full bg-[#0D3133] transition-all duration-300"
                      style={{ width: `${(generationStep + 1) * 20}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-between space-y-4 overflow-y-auto pr-1">
                  
                  {/* Summary Card Body */}
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-mono tracking-wider text-[#73847B]">Executive Summary</span>
                      <div className="p-3 bg-gradient-to-r from-stone-50 to-white border border-[#E2E0DC]/40 rounded-xl leading-relaxed text-[#0D3133] font-sans text-xs font-medium">
                        {generatedText || currentScenario.summary}
                        {generatedText.length < currentScenario.summary.length && (
                          <span className="w-1.5 h-3.5 ml-0.5 bg-[#E69F50] inline-block animate-pulse align-middle" />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Key issues */}
                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-mono tracking-wider text-[#73847B]">Key Incidents Detected</span>
                        <div className="bg-[#FAFAF9] p-3 rounded-xl border border-[#E2E0DC]/40 text-[11px] text-[#0D3133] space-y-2 leading-relaxed">
                          {currentScenario.keyPoints.map((pt, i) => (
                            <div key={i} className="flex gap-2">
                              <span className="text-[#E69F50] font-bold shrink-0 font-sans">•</span>
                              <span className="font-sans font-medium">{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Path Classification */}
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-[#73847B]">Classification Routing</span>
                          <div className="bg-[#0D3133] p-3 rounded-xl border text-white text-[11px] font-mono space-y-1">
                            <div>Route target: [ZONE_{currentScenario.category.toUpperCase()}]</div>
                            <div className="text-emerald-400 font-bold">Approved resolution path active: TRUE</div>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-[#73847B]">Resolution Recommended</span>
                          <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-xl text-[11px] text-emerald-900 leading-relaxed font-sans font-medium flex gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{currentScenario.suggestedResolution}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-[#E2E0DC]/45 flex justify-between items-center">
                    <span className="text-[10px] text-[#73847B] font-sans">Would you like to auto-reply with draft resolution?</span>
                    <button 
                      onClick={() => {
                        setToastMessage("AI recommended reply drafted and verified. Copied to operator clipboard!");
                        setShowFloatToast(true);
                      }}
                      className="py-1.5 px-3 bg-[#0D3133] hover:bg-[#164347] transition-all text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider cursor-pointer flex items-center gap-1.5 active:scale-95"
                    >
                      <Send className="w-3 h-3" />
                      <span>Draft Workspace Response</span>
                    </button>
                  </div>

                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================================
          SECTION 2: AI PRIORITIZATION
          ============================================================================ */}
      <section className="bg-[#FAFAF9] rounded-[32px] border border-[#E2E0DC]/60 p-6 md:p-10 relative overflow-hidden">
        <div className="absolute top-[20%] left-[8%] w-[400px] h-[400px] rounded-full bg-[#E69F50]/6 blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Prioritization cards sorting simulation Left */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E2E0DC]/60 relative shadow-sm space-y-6">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <span className="text-[9px] font-mono uppercase text-[#73847B] tracking-widest font-bold">Autopilot Prioritization Matrix</span>
                <h4 className="text-sm font-bold text-[#0D3133]">Symptom analysis diagnostics flow</h4>
              </div>
              <button 
                onClick={handleSimulateReevaluate}
                disabled={isPrioritizing}
                className="py-2 px-3.5 bg-[#0D3133] hover:bg-[#164347] text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${isPrioritizing ? "animate-spin" : ""}`} />
                <span>Sort priority score</span>
              </button>
            </div>

            {/* Simulated items lists */}
            <div className="space-y-3 relative">
              {isPrioritizing ? (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-xs z-20 flex justify-center items-center font-mono text-xs text-[#0D3133] font-bold uppercase tracking-widest animate-pulse">
                  Re-ordering queues...
                </div>
              ) : null}

              <div className="space-y-2.5">
                {priorityCards.map((card, i) => (
                  <motion.div 
                    layout
                    key={card.id}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="p-3 bg-[#FAFAF9] hover:bg-white border hover:border-[#E69F50] transition-colors rounded-xl flex items-center justify-between gap-4 text-xs font-sans"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {/* Priority Tag Flag */}
                      <span className={`w-20 text-center text-[9px] font-mono py-1 rounded-md font-bold uppercase ${
                        card.level === 'CRITICAL' ? 'bg-red-400/10 text-red-600 border border-red-500/10' :
                        card.level === 'HIGH' ? 'bg-amber-400/10 text-amber-600 border border-amber-500/10' :
                        card.level === 'MEDIUM' ? 'bg-blue-400/10 text-blue-600 border border-blue-500/10' :
                        'bg-zinc-400/10 text-zinc-600 border border-zinc-500/10'
                      }`}>
                        {card.level}
                      </span>

                      {/* Issue name */}
                      <div className="flex-1 min-w-0">
                        <h5 className="font-bold text-[#0D3133] truncate leading-tight font-sans text-xs">{card.issue}</h5>
                        <p className="text-[10px] text-[#73847B] truncate leading-normal">{card.reason}</p>
                      </div>
                    </div>

                    {/* Metadata indicators */}
                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-mono font-bold text-slate-800 block">SLA: {card.sla}</span>
                      <span className="text-[9px] font-mono text-[#E69F50] block font-semibold">{card.confidence}% Match Score</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Legend block */}
            <div className="p-3.5 bg-emerald-50 text-emerald-950 rounded-xl text-[11px] leading-relaxed font-sans font-medium flex gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Operational Safety active:</strong> Autopilot constantly watches system logs for symptoms. Changes to ticket details or customer accounts trigger instant scoring evaluation instantly.</span>
            </div>
          </div>

          {/* Explanation content Right */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
              AUTOMATIC TRIAGE MATRIX
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
              Identify Urgency Automatically
            </h2>
            <p className="text-sm text-[#73847B] leading-relaxed font-sans font-medium">
              Prevent critical outages from burying SRE operations. Our system assesses incoming symptom phrases, identifies high-risk database anomalies or security failures, and adjusts triage priority in milliseconds securely.
            </p>

            <ul className="space-y-4 pt-2 text-xs font-semibold text-[#0D3133] font-sans">
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">✓</span>
                <span>Real-time contractual SLA prediction matrices.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">✓</span>
                <span>Historical post-mortem incident evaluation pipelines.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">✓</span>
                <span>Active automated escalation notification trigger rules.</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* ============================================================================
          SECTION 3: AUTO CATEGORIZATION
          ============================================================================ */}
      <section className="space-y-12">
        <div className="max-w-[800px] text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E69F50]/15 text-[#E69F50] border border-[#E69F50]/20 rounded-full text-xs font-mono font-bold tracking-wider uppercase">
            <span>SECTION 03 :: COGNITIVE PIPELINE OUTPOST</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
            Organize Tickets Automatically
          </h2>
          <p className="text-sm md:text-base text-[#73847B] max-w-[650px] font-sans">
            Bypass operational bottleneck queues. Watch how our semantic router classifies payloads directly into specialist teams immediately without manual sorting.
          </p>
        </div>

        {/* Categories Particle Pipeline Interaction box */}
        <div className="bg-[#0D3133] text-white/90 rounded-[28px] p-6 md:p-8 space-y-8 border border-white/10 relative overflow-hidden text-left">
          <div className="absolute inset-0 bg-[#071E1F] opacity-40 z-0" />
          <div className="absolute inset-0 bg-radial-gradient from-[#E69F50]/8 via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold text-white uppercase font-sans tracking-wide">Live Semantic Ingress Route Mapping</h3>
                <p className="text-xs text-slate-300">Click the triage trigger load test button. Watch active data packets route dynamically below.</p>
              </div>
              <button 
                onClick={runParticleTriage}
                className="py-2.5 px-4 bg-[#E69F50] hover:bg-amber-500 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Triage Data Packet</span>
              </button>
            </div>

            {/* FLOW PIPELINE LAYOUT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[160px] font-sans text-xs">
              
              {/* Left Side: Ingress Node */}
              <div className="lg:col-span-3 bg-white/5 border border-white/10 p-4 rounded-2xl relative h-full flex flex-col justify-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-2 font-bold select-none">INGRESS SOCKET</span>
                <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5 space-y-1">
                  <span className="text-[9px] font-mono text-[#E69F50]">STREAMING IN BOUND...</span>
                  <p className="font-semibold text-white leading-tight truncate">
                    {particleSubject || "Listening on /api/ingress..."}
                  </p>
                </div>
              </div>

              {/* Middle: AI Pulsing Cog and Connector Lines */}
              <div className="lg:col-span-4 flex flex-col justify-center items-center relative py-6 select-none">
                {/* Visual pulsating core node */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-[#071E1F] border border-[#E69F50]/50 flex items-center justify-center cursor-pointer shadow-lg">
                  <div className="absolute inset-0 rounded-full bg-[#E69F50]/20 animate-ping" />
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-white font-bold font-mono text-xs">
                    <Sparkles className="w-6 h-6 text-[#E69F50] animate-spin-slow" />
                  </div>
                </div>
                <span className="text-[9px] font-mono text-[#E69F50] mt-2 block font-bold tracking-widest">COGNITIVE ROUTER</span>
                
                {/* Text feedback during flow */}
                <div className="mt-1 font-mono text-[9px] text-[#73847B]">
                  {activeParticleIndex !== null ? `Routing target: ${particleCategory}` : "System idle. Awaiting items..."}
                </div>
              </div>

              {/* Right Side: target category list columns dynamic counters */}
              <div className="lg:col-span-5 grid grid-cols-2 md:grid-cols-5 lg:grid-cols-1 gap-2 border-l border-white/10 lg:pl-6">
                {[
                  { tag: "Email", label: "Email Services", count: categorizedCounts.Email },
                  { tag: "Network", label: "Network Logs", count: categorizedCounts.Network },
                  { tag: "Infrastructure", label: "Infrastructure SRE", count: categorizedCounts.Infrastructure },
                  { tag: "Accounts", label: "Accounts & Billing", count: categorizedCounts.Accounts },
                  { tag: "Security", label: "Identity & Security", count: categorizedCounts.Security }
                ].map((item) => {
                  const isMatch = particleCategory === item.tag && activeParticleIndex !== null;
                  return (
                    <div 
                      key={item.tag}
                      className={`p-2.5 rounded-xl border transition-all flex justify-between items-center ${
                        isMatch 
                          ? "bg-[#E69F50] text-[#0D3133] border-[#E69F50] font-bold scale-[1.02]" 
                          : "bg-white/5 text-slate-300 border-white/5"
                      }`}
                    >
                      <div className="truncate pr-2">
                        <span className="text-[10px] block font-semibold leading-none">{item.label}</span>
                      </div>
                      <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded font-bold ${
                        isMatch ? "bg-[#0D3133] text-white" : "bg-white/10 text-slate-300"
                      }`}>
                        {item.count}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 4: AI SUGGESTIONS
          ============================================================================ */}
      <section className="bg-white rounded-[32px] border border-[#E2E0DC]/60 p-6 md:p-10 text-left font-sans text-xs text-zinc-900 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Explanation on Left */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-wide text-[#E69F50] uppercase block">
                INTELLIGENT RUNBOOK SYSTEM
              </span>
              <h2 className="text-3xl md:text-[34px] font-[600] tracking-tight leading-tight text-[#0D3133] font-sans">
                Recommend Solutions Instantly
              </h2>
              <p className="text-sm text-[#73847B] leading-relaxed">
                Empower support operators with active intelligence tools. Immediately matching raw ticket symptom structures with historical knowledge handbooks, and draft correct resolved actions directly inside the workspace in milliseconds.
              </p>
            </div>

            {/* Static decorative floats cards */}
            <div className="space-y-2 border-t pt-4">
              <div className="text-[10px] font-mono text-[#73847B] uppercase block">Live Autopilot Signals</div>
              {[
                { label: "Knowledge Match Found", desc: "98% accuracy index target" },
                { label: "Suggested Actions active", desc: "Terminal flusher shell code validated" },
                { label: "Category Assigned", desc: "[ZONE_INFRASTRUCTURE_WEST]" }
              ].map((sig, id) => (
                <div key={id} className="flex justify-between items-center p-2.5 bg-[#FAFAF9] rounded-xl border">
                  <div>
                    <strong className="text-[#0D3133] block">{sig.label}</strong>
                    <span className="text-[10px] text-[#73847B] block">{sig.desc}</span>
                  </div>
                  <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
                </div>
              ))}
            </div>
          </div>

          {/* Practical Simulation layout Right */}
          <div className="lg:col-span-8 bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-2xl p-6 flex flex-col justify-between space-y-6 h-full min-h-[440px]">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3 mb-2">
                <strong>Matched SRE Runbook Handbook Panels</strong>
                <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase underline">ACTIVE KNOWLEDGE BASE SYNCED ●</span>
              </div>

              {/* Suggestions switchboard list */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { title: "PostgreSQL Lock Flush", team: "SRE Platform Team", views: 242, tag: "DB" },
                  { title: "Cryptographic Certificate", team: "SSO Security Group", views: 181, tag: "Crypto" },
                  { title: "Webhook Retry Worker Scale", team: "Payments System SRE", views: 110, tag: "Billing" }
                ].map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedSuggestionIndex(idx);
                      setToastMessage(`Runbook view changed: ${sug.title}`);
                      setShowFloatToast(true);
                      setCustomFeedbackMessage(null);
                    }}
                    className={`p-3 text-left border rounded-xl transition-all cursor-pointer ${
                      selectedSuggestionIndex === idx 
                        ? "bg-[#0D3133] text-white border-[#0D3133] shadow" 
                        : "bg-white hover:bg-stone-50 text-zinc-800 border-stone-200"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-[#E69F50] uppercase block font-bold mb-1">RUNBOOK {idx+1} ({sug.tag})</span>
                    <strong className="block text-xs leading-snug">{sug.title}</strong>
                    <span className="text-[9px] opacity-70 block mt-1">{sug.team}</span>
                  </button>
                ))}
              </div>

              {/* Selected suggestion handbook details */}
              <div className="bg-white p-4 rounded-xl border space-y-3 font-sans">
                {selectedSuggestionIndex === 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs font-sans text-[#0D3133]">POSTGRES_PG_LOCKS_RECOVERY</h4>
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 rounded-md font-bold">Recommended action: Safe</span>
                    </div>
                    <p className="text-[#73847B] leading-relaxed text-[11px]">Locks on region-west workspace secondary databases occasionally cause high latency. Ingested symptoms match Postgres deadlocks of concurrent pools. Resolve safely using execution script parameters below on safe staging terminal:</p>
                    <code className="block p-3 bg-stone-900 text-slate-100 font-mono text-[10px] rounded-lg border">
                      kubectl exec -it pg-primary-0 -- psql -c "select pg_terminate_backend(pid) from pg_stat_activity where state='idle' and age(query_start) &gt; interval '5 minutes';"
                    </code>
                  </div>
                )}
                {selectedSuggestionIndex === 1 && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs font-sans text-[#0D3133]">SAML_IDENTITY_OKTA_SYNC_RECOVERY</h4>
                      <span className="text-[10px] font-mono text-red-600 bg-red-400/5 px-2 rounded-md font-bold">Action target: Sensitive cert rollback</span>
                    </div>
                    <p className="text-[#73847B] leading-relaxed text-[11px]">When certificates expire or Okta public assertions throw hash signatures mismatch, initiate fallback validation chain instantly. Copy this diagnostic segment into local gateway configs securely:</p>
                    <code className="block p-3 bg-stone-900 text-slate-100 font-mono text-[10px] rounded-lg border">
                      openssl x509 -in okta-workspace-assertion.crt -text -noout | grep -C 2 "Signature Algorithm"
                    </code>
                  </div>
                )}
                {selectedSuggestionIndex === 2 && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs font-sans text-[#0D3133]">WEBHOOK_LAG_THREAD_AUTO_SCALE</h4>
                      <span className="text-[10px] font-mono text-blue-600 bg-blue-50 px-2 rounded-md font-bold">Execution action: Safe scale</span>
                    </div>
                    <p className="text-[#73847B] leading-relaxed text-[11px]">Under heavy Stripe subscriber webhook surge limits, local delivery queues occasionally delay processing handshakes. Enforce CPU scaling immediately to prevent regional transactions bottleneck:</p>
                    <code className="block p-3 bg-stone-900 text-slate-100 font-mono text-[10px] rounded-lg border">
                      gcloud containers cluster resize payments-worker-pool --num-nodes=12 --zone=us-west1-a
                    </code>
                  </div>
                )}
              </div>

              {/* Interactive approval actions container */}
              <div className="flex flex-wrap justify-between items-center gap-3 pt-2">
                <span className="text-[10px] text-[#73847B] font-mono">Approve runbook and resolve matching issue now?</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setCustomFeedbackMessage("Approved! Resolved action successfully deployed.");
                      setToastMessage("Runbook actions prioritized. Target shell executed.");
                      setShowFloatToast(true);
                    }}
                    className="py-2 px-4 bg-[#0D3133] hover:bg-[#164347] transition-all text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Confirm & Execute Script
                  </button>
                  <button 
                    onClick={() => {
                      setCustomFeedbackMessage("Runbook resolution rejected as unrelated.");
                    }}
                    className="py-2 px-3 bg-stone-100 hover:bg-stone-200 transition-colors rounded-xl text-[10px] font-mono font-bold uppercase text-[#73847B] cursor-pointer"
                  >
                    Reject suggestion
                  </button>
                </div>
              </div>

              {customFeedbackMessage && (
                <div className="text-[11px] text-[#E69F50] bg-[#E69F50]/10 p-2.5 rounded-lg text-center font-bold">
                  {customFeedbackMessage}
                </div>
              )}
            </div>

            <div className="text-[9px] font-mono text-center text-zinc-400 border-t pt-2 mt-4 select-none">
              ▲ Click are different runbook categories above to dynamically adjust active technical guides.
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================================
          SECTION 5: AI WORKFLOW AUTOMATION (THE PIPELINE WALKTHROUGH)
          ============================================================================ */}
      <section className="space-y-12 select-none">
        <div className="max-w-[800px] text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E69F50]/15 text-[#E69F50] border border-[#E69F50]/20 rounded-full text-xs font-mono font-bold tracking-wider uppercase">
            <span>SECTION 05 :: GLOBAL TIMELINE DISPATCH</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
            AI Across Your Entire Workflow
          </h2>
          <p className="text-sm md:text-base text-[#73847B] max-w-[650px] font-sans">
            Follow the live lifecycle of an incoming customer ticket to understand how our embedded neural systems process details securely from creation to resolving dispatch.
          </p>
        </div>

        {/* Timeline Interaction Layout */}
        <div className="bg-[#FAF9F6] border border-[#E2E0DC]/60 rounded-[32px] p-6 md:p-8 space-y-8 font-sans text-xs">
          
          {/* Top timeline steps */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {[
              { step: 1, label: "Ticket Incept", icon: Mail },
              { step: 2, label: "Deep Categorize", icon: Layers },
              { step: 3, label: "Priority Forecast", icon: AlertTriangle },
              { step: 4, label: "Specialist Assigned", icon: Users },
              { step: 5, label: "Knowledge Match", icon: BookOpen },
              { step: 6, label: "Result Deflect", icon: Zap }
            ].map((node, i) => {
              const isActive = currentWorkflowStep === i;
              return (
                <button
                  key={node.step}
                  onClick={() => {
                    setCurrentWorkflowStep(i);
                    setToastMessage(`Workflow view switched to Stage ${node.step}: ${node.label}`);
                    setShowFloatToast(true);
                  }}
                  className={`p-3 border rounded-xl text-left transition-all cursor-pointer relative font-sans ${
                    isActive 
                      ? "bg-[#0D3133] text-white border-[#0D3133] shadow" 
                      : "bg-white hover:bg-stone-50 border-stone-200 text-[#0D3133]"
                  }`}
                >
                  <div className="flex justify-between items-center text-[9px] font-mono tracking-wider font-bold mb-1 opacity-75">
                    <span>STAGE 0{node.step}</span>
                    <node.icon className="w-3.5 h-3.5" />
                  </div>
                  <strong className="block truncate font-semibold">{node.label}</strong>
                </button>
              );
            })}
          </div>

          {/* Details segment for active workflow step */}
          <div className="bg-white p-6 rounded-2xl border border-[#E2E0DC]/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            
            <div className="lg:col-span-4 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-[#E69F50] block font-bold uppercase">
                DETAILED LOGISTICS STAGE 0{currentWorkflowStep + 1}
              </span>
              <h3 className="text-xl font-bold text-[#0D3133]">
                {currentWorkflowStep === 0 && "Ticket Created In Inbound Queue"}
                {currentWorkflowStep === 1 && "Semantic Category Discovered"}
                {currentWorkflowStep === 2 && "Automated Priority Forecasting"}
                {currentWorkflowStep === 3 && "Optimum Operator Allocation"}
                {currentWorkflowStep === 4 && "Runbook Database Verification"}
                {currentWorkflowStep === 5 && "Resolution Dispatch & Autodefect"}
              </h3>
              <p className="text-stone-500 leading-relaxed font-sans font-medium text-[11px]">
                {currentWorkflowStep === 0 && "Inbound tickets parsed instantly via direct SDK gateways. SSL token handshake metadata extracted securely."}
                {currentWorkflowStep === 1 && "Multi-model classifiers check payload phrases and map the issue directly to specialist technical pipelines."}
                {currentWorkflowStep === 2 && "The neural triage engine evaluates diagnostic variables, assessing regional breach limits before setting rigid SLA timers."}
                {currentWorkflowStep === 3 && "Workspaces route the incident to verified specialists on duty based on category performance leadership scores."}
                {currentWorkflowStep === 4 && "Matched SRE solutions handbooks compiled. Code snippets verified against public repository schemas."}
                {currentWorkflowStep === 5 && "Resolution payloads deployed or auto-messaged directly back to enterprise customer portals instantly."}
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#FAFAF9] p-4 rounded-xl border font-mono text-[10px] space-y-2 text-stone-700 leading-relaxed">
              <div className="border-b pb-2 mb-2 flex justify-between tracking-wide">
                <span>SYSTEM LOG :: WORKFLOW_SEQUENCE_ACTIVE</span>
                <span className="text-[#E69F50]">STATUS: COMPILED_OK</span>
              </div>
              
              {currentWorkflowStep === 0 && (
                <>
                  <div>[GATEWAY] Ingesting client request payload packet: 10:41:00 AM UTC...</div>
                  <div>[PARSER] Checking UTF8 format structures... validated key parameters: OK.</div>
                  <div className="text-[#0D3133] font-bold">[SUCCESS] Ticket TKT-4412 created and saved in memory.</div>
                </>
              )}
              {currentWorkflowStep === 1 && (
                <>
                  <div>[CLASSIFIER] Evaluating phrases: "timeout, deadlock, database locks"...</div>
                  <div>[CLASSIFIER] Semantic confidence math score: 96% Category match on "Infrastructure"</div>
                  <div className="text-emerald-600 font-bold">[SUCCESS] Automatically reassigned to pipeline channel [ZONE_INFRA_DB].</div>
                </>
              )}
              {currentWorkflowStep === 2 && (
                <>
                  <div>[TRIAGE] Checking contract SLA conditions for Tier AAA Platinum users...</div>
                  <div>[TRIAGE] Predicted resolution time target: under 15 minutes.</div>
                  <div className="text-red-500 font-bold">[SLA ALARM] Locked priority at: CRITICAL SEVERITY STATE.</div>
                </>
              )}
              {currentWorkflowStep === 3 && (
                <>
                  <div>[ALLOCATION] Tracking active operators availability... Elena Rostova registered on-duty.</div>
                  <div>[ALLOCATION] Evaluating specialist leadership performance score... verified DB expertise: matching!</div>
                  <div className="text-[#0D3133] font-bold">[SUCCESS] Routed to Owner: Elena Rostova (SRE Tier-3 expert)</div>
                </>
              )}
              {currentWorkflowStep === 4 && (
                <>
                  <div>[KNOWLEDGE_BASE] Running vector clustering search queries across runbooks index...</div>
                  <div>[KNOWLEDGE_BASE] Match located in handbook: "POSTGRES_PG_LOCKS_RECOVERY" (views: 242)</div>
                  <div className="text-[#E69F50] font-bold">[SUCCESS] Code block suggested: kubectl exec -it pg-primary-0...</div>
                </>
              )}
              {currentWorkflowStep === 5 && (
                <>
                  <div>[DISPATCHER] Compiling final resolution payload variables...</div>
                  <div>[DISPATCHER] Deploying fallback server flusher script on west-replica gateways...</div>
                  <div className="text-emerald-600 font-bold">[RESOLVED] Autopilot deflected 54% of concurrent incoming duplications.</div>
                </>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================================
          SECTION 6: BENEFITS
          ============================================================================ */}
      <section className="space-y-12">
        <div className="max-w-[700px] text-left space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
            OUTPOST SLA ADVANTAGES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0D3133]">
            Unpack Embedded Core Benefits
          </h2>
          <p className="text-sm md:text-base text-[#73847B] font-sans">
            Equip support operations teams with high-availability tools designed to accelerate incident closures and maintain perfect customer satisfaction metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-left">
          {[
            {
              title: "Reduce Manual Effort",
              desc: "Eliminate repetitive routing, handshaking, and manual ticket assignment. AI routes 100% of standard inbound triggers, freeing teams to focus on core platform engineering.",
              metric: "90% Triage Freed"
            },
            {
              title: "Improve Productivity",
              desc: "Provide on-duty agents with instant summaries and pre-compiled runbook guides. Save up to 12 minutes of research per incident.",
              metric: "12m Saved / Tkt"
            },
            {
              title: "Faster Response Times",
              desc: "Predict contract SLA breaches before they isolate customer connections. Keep reaction loops well under legal boundaries.",
              metric: "4x Speed Increase"
            },
            {
              title: "Better Ticket Accuracy",
              desc: "Eliminate human misclassification errors. Multi-model checking nodes validate queue routing destinations with 99% accuracy.",
              metric: "99% Routing Integrity"
            }
          ].map((card, id) => (
            <motion.div 
              whileHover={{ y: -4, scale: 1.01 }}
              key={id}
              className="bg-white border hover:border-[#E69F50] transition-all rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-xs relative"
            >
              <div className="space-y-3 font-sans">
                <div className="w-10 h-10 rounded-xl bg-[#0D3133]/5 text-[#0D3133] flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5 text-[#E69F50]" />
                </div>
                <h4 className="font-bold text-sm text-[#0D3133] font-sans leading-tight">{card.title}</h4>
                <p className="text-stone-500 font-sans leading-relaxed text-[11px] font-medium">{card.desc}</p>
              </div>
              <div className="border-t pt-3 flex justify-between items-center text-[10px] font-mono">
                <span className="text-[#73847B]">AUTOPILOT YIELD:</span>
                <span className="font-bold text-[#E69F50]">{card.metric}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============================================================================
          SECTION 7: FAQ (ACCORDION SYSTEM)
          ============================================================================ */}
      <section className="max-w-[850px] mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
            COMMON CONCEIVED QUESTIONS
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-[#0D3133]">
            Frequently Answered Guides
          </h2>
          <p className="text-sm text-[#73847B] max-w-[500px] mx-auto font-sans font-medium">
            Explore detailed explanations of how our embedded neural systems process and verify workspace technical issues.
          </p>
        </div>

        <div className="space-y-3 text-xs text-left">
          {faqItems.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div 
                key={idx} 
                className="bg-white border rounded-2xl overflow-hidden shadow-2xs transition-colors hover:border-[#E69F50]"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-sans font-bold text-sm text-[#0D3133] flex justify-between items-center cursor-pointer select-none"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#E69F50]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#73847B]" />
                  )}
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden bg-[#FAFAF9]"
                    >
                      <p className="p-5 text-[11.5px] leading-relaxed text-stone-600 font-sans font-medium border-t">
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

      {/* ============================================================================
          SECTION 8: CTA COVER
          ============================================================================ */}
      <section className="bg-gradient-to-r from-[#071E1F] to-[#0D3133] rounded-[32px] overflow-hidden text-center text-white py-14 px-6 relative border border-white/10 shadow-xl max-w-5xl mx-auto">
        <div className="absolute inset-0 bg-radial-gradient from-[#E69F50]/8 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 max-w-xl mx-auto space-y-6">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#E69F50] uppercase">
            SECURE SYSTEMS ACCESS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-sans leading-tight">
            Work Smarter With AI-Powered Ticket Intelligence
          </h2>
          <p className="text-[#73847B] text-xs leading-relaxed max-w-sm mx-auto font-sans font-medium">
            Join thousands of on-duty engineers leveraging unified autopilot workflows to eliminate support ticket backlogs and exceed strict SLA contracts.
          </p>

          <div className="flex justify-center gap-3.5 pt-2">
            <button 
              onClick={() => {
                setToastMessage("Demo trial setup initialized. Project parameter loaded successfully.");
                setShowFloatToast(true);
              }}
              className="py-3 px-5 bg-[#E69F50] hover:bg-amber-500 transition-all text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl cursor-pointer"
            >
              Start Free Trial
            </button>
            <button 
              onClick={() => {
                setToastMessage("Interactive calendar booking mapped above.");
                setShowFloatToast(true);
              }}
              className="py-3 px-5 bg-white/10 hover:bg-white/15 transition-colors text-white border border-white/10 text-xs font-mono font-bold uppercase tracking-wider rounded-xl cursor-pointer"
            >
              Book Demo
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

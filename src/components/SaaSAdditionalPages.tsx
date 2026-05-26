import React, { useState } from "react";
import { 
  Layout, ShieldAlert, Brain, BookOpen, BarChart3, Sliders, 
  ArrowRight, Sparkles, MapPin, Mail, Phone, Search, Database, 
  CheckCircle2, Smile, Activity, TrendingUp, X, Check, ArrowLeft, Lock, Award, Shield, Cpu, HelpCircle, FileText, Settings, AlertCircle,
  Clock, Zap, Users, ChevronDown, ChevronUp, MessageSquare, Briefcase, Headset
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SaaSBlogsPage } from "./SaaSBlogsPage";

interface AdditionalPagesProps {
  currentPath: string;
  navigateTo: (path: string) => void;
  billingPeriod: "monthly" | "yearly";
  setBillingPeriod: (v: "monthly" | "yearly") => void;
  faqSearchQuery: string;
  setFaqSearchQuery: (v: string) => void;
  // Contact States
  contactFormSubmitted: boolean;
  setContactFormSubmitted: (v: boolean) => void;
  contactSubmitLoading: boolean;
  setContactSubmitLoading: (v: boolean) => void;
  contactName: string;
  setContactName: (v: string) => void;
  contactEmail: string;
  setContactEmail: (v: string) => void;
  contactCompany: string;
  setContactCompany: (v: string) => void;
  contactTeamSize: string;
  setContactTeamSize: (v: string) => void;
  contactMessage: string;
  setContactMessage: (v: string) => void;
  onOpenUpgradeModal?: () => void;
}

// 2. PRICING PLANS SELECTOR
export const SaaSPricingPage: React.FC<Pick<AdditionalPagesProps, "navigateTo" | "billingPeriod" | "setBillingPeriod">> = ({
  navigateTo,
  billingPeriod,
  setBillingPeriod
}) => {
  return (
    <div className="space-y-16 animate-fade-in text-[#0D3133] py-8">
      {/* 14-day Trial Banner */}
      <div className="max-w-[900px] mx-auto bg-gradient-to-r from-[#E69F50]/10 to-[#0D3133]/5 border border-[#E69F50]/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#0D3133]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#E69F50] flex items-center justify-center text-[#0D3133] shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="text-left">
            <p className="text-xs font-mono font-bold uppercase tracking-wide">14-DAY RISK-FREE PREMIUM TRIAL</p>
            <p className="text-xs text-[#73847B]">Spin up a secure container and experience all advanced tools without any upfront payment.</p>
          </div>
        </div>
        <button 
          onClick={() => navigateTo("/signup")}
          className="px-4 py-2 bg-[#0D3133] text-white hover:bg-[#164347] font-bold font-mono tracking-wider text-[11px] rounded transition-all cursor-pointer whitespace-nowrap"
        >
          Start Trial Now ➔
        </button>
      </div>

      <div className="max-w-[800px] text-center mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest font-sans">
          <span>Pricing Framework</span>
        </div>
        <h1 className="text-[44px] font-semibold tracking-tight text-[#0D3133] leading-tight font-sans">
          Simple, SLA-backed Plans
        </h1>
        <p className="text-lg text-[#73847B] font-sans leading-relaxed">
          Start for free with basic queues or connect enterprise nodes for multi-region clustering and active AI autopilots.
        </p>

        {/* Switcher */}
        <div className="flex justify-center items-center gap-3 pt-4 select-none">
          <span className={`text-sm font-medium ${billingPeriod === "monthly" ? "text-[#0D3133]" : "text-[#73847B]"}`}>Monthly</span>
          <div
            onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "yearly" : "monthly")}
            className="w-12 h-6 bg-[#0D3133]/10 border border-[#0D3133]/20 rounded-full cursor-pointer relative p-0.5"
          >
            <div className={`w-5 h-5 bg-[#0D3133] rounded-full transition-transform ${billingPeriod === "yearly" ? "translate-x-6" : ""}`} />
          </div>
          <span className={`text-sm font-medium ${billingPeriod === "yearly" ? "text-[#0D3133]" : "text-[#73847B]"}`}>Yearly (Save 30%)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[900px] mx-auto">
        {/* Standard card */}
        <div className="bg-white border border-[#E2E0DC]/60 rounded-3xl p-8 shadow-sm flex flex-col justify-between space-y-8">
          <div className="space-y-4 text-left">
            <span className="text-xs font-mono font-bold text-[#73847B] uppercase block">STANDARD</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold font-sans">
                ${billingPeriod === "monthly" ? "7" : "5"}
              </span>
              <span className="text-sm text-[#73847B]">/ operator / mo</span>
            </div>
            <p className="text-xs text-[#73847B] leading-relaxed">Everything needed for day-to-day support operations. Perfect for small teams needing responsive manual ticketing queues without machine learning routing vectors.</p>
            <div className="border-t border-[#E2E0DC]/40 pt-6 space-y-2.5 text-xs text-[#73847B]">
              <div className="flex items-center gap-2">✔ Manual Ticket Creation</div>
              <div className="flex items-center gap-2">✔ Email parsing pipeline</div>
              <div className="flex items-center gap-2">✔ Base metric reports</div>
              <div className="flex items-center gap-2">✔ Complete system audits</div>
              <div className="flex items-center gap-2 text-transparent select-none animate-pulse">• Hidden spacer</div>
            </div>
          </div>
          <div className="space-y-3 pt-6 border-t border-[#E2E0DC]/40">
            <button onClick={() => navigateTo("/signup")} className="w-full py-3.5 text-center text-xs font-bold font-mono tracking-wider uppercase text-white bg-[#0D3133] hover:bg-[#164347] transition-all rounded-xl cursor-pointer">
              Get Started
            </button>
            <button onClick={() => navigateTo("/pricing/compare")} className="w-full py-3.5 text-center text-xs font-bold font-mono tracking-wider uppercase text-[#0D3133] hover:bg-[#FAFAF9] transition-all border border-[#E2E0DC] rounded-xl cursor-pointer font-sans">
              See All Features
            </button>
            <button 
              onClick={() => navigateTo("/pricing/standard")} 
              className="w-full text-center text-xs font-semibold text-[#0D3133]/70 hover:text-[#0D3133] hover:underline mt-2 font-mono py-1 block cursor-pointer transition-all"
            >
              Explore Standard Specs & Specs ➔
            </button>
          </div>
        </div>

        {/* Premium Choice card */}
        <div className="bg-[#0D3133] text-white border border-white/10 rounded-3xl p-8 shadow-lg flex flex-col justify-between space-y-8">
          <div className="space-y-4 text-left">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-bold text-[#E69F50] uppercase">PREMIUM CHOICE</span>
              <span className="bg-[#E69F50]/20 text-[#E69F50] border border-[#E69F50]/20 text-[9px] uppercase font-bold px-2 py-0.5 rounded font-mono">RECOMMENDED</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold font-sans text-white">
                ${billingPeriod === "monthly" ? "11" : "9"}
              </span>
              <span className="text-sm text-white/60">/ operator / mo</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">Advanced AI, automation, and support intelligence. Full-fledged neural support automation, real-time diagnostic grids, Okta SSO, and continuous SLA autopilot alerts.</p>
            <div className="border-t border-white/10 pt-6 space-y-2.5 text-xs text-white/80">
              <div className="flex items-center gap-2">✔ Everything in Standard</div>
              <div className="flex items-center gap-2">✔ AI Autopilot triage triages</div>
              <div className="flex items-center gap-2">✔ Incident Outpost timeline lists</div>
              <div className="flex items-center gap-2">✔ Skill-based routing vectors</div>
              <div className="flex items-center gap-2">✔ Public Knowledge forum grids</div>
            </div>
          </div>
          <div className="space-y-3 pt-6 border-t border-white/10">
            <button onClick={() => navigateTo("/signup")} className="w-full py-3.5 text-center text-xs font-bold font-mono tracking-wider uppercase text-[#0D3133] bg-[#E69F50] hover:bg-[#d48c3b] transition-all rounded-xl cursor-pointer">
              Get Started
            </button>
            <button onClick={() => navigateTo("/pricing/compare")} className="w-full py-3.5 text-center text-xs font-bold font-mono tracking-wider uppercase text-white hover:bg-white/5 transition-all border border-white/10 rounded-xl cursor-pointer">
              See All Features
            </button>
            <button 
              onClick={() => navigateTo("/pricing/premium")} 
              className="w-full text-center text-xs font-semibold text-white/70 hover:text-white hover:underline mt-2 font-mono py-1 block cursor-pointer transition-all"
            >
              Explore Premium Specs & Specs ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. DETAILED SPECIFICATION COMPARISON MATRIX
export const SaaSPricingComparePage: React.FC<Pick<AdditionalPagesProps, "navigateTo" | "faqSearchQuery" | "setFaqSearchQuery" | "onOpenUpgradeModal">> = ({
  navigateTo,
  faqSearchQuery,
  setFaqSearchQuery,
  onOpenUpgradeModal
}) => {
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>("All");

  const categoriesTabs = [
    { id: "All", label: "All Capabilities" },
    { id: "Core Ticketing", label: "Core Ticketing" },
    { id: "Automation & SLA", label: "Automation & SLA" },
    { id: "Knowledge", label: "Knowledge Centric" },
    { id: "AI", label: "AI Intelligence" },
    { id: "User Management", label: "Security & System" },
    { id: "Tasks & Reports", label: "Metrics & Reporting" }
  ];

  const featuresData = [
    // Core Ticketing
    { category: "Core Ticketing", name: "Manual Ticket Creation", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Operators can manually document and categorize incoming requests inside the workspace." },
    { category: "Core Ticketing", name: "Email-to-Ticket", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Automatically parse inbound support emails into structured tickets." },
    { category: "Core Ticketing", name: "Portal Ticket Creation", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Visual self-service ticketing channel for business contacts." },
    { category: "Core Ticketing", name: "Ticket Status Lifecycle", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Standard ticketing states (New, In Progress, Pending Customer, Solved)." },
    { category: "Core Ticketing", name: "Priority Levels", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Assign urgency hierarchy from low priorities up to critical blockages." },
    { category: "Core Ticketing", name: "Internal Notes", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Collaborative private team comments pinned directly within ticket streams." },
    { category: "Core Ticketing", name: "Attachments", std: "✔ Included (25MB)", prem: "✔ Included (100MB)", isPremiumOnly: false, desc: "File uploads linked securely to tickets for telemetry analysis." },
    { category: "Core Ticketing", name: "Work Logs", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Manually log specific hour and minute counters against individual tasks." },
    { category: "Core Ticketing", name: "Audit Trail", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "View full timestamp history logs of state transitions on individual tickets." },
    { category: "Core Ticketing", name: "Merge Tickets", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Deduplicate and consolidate related reports into parent-child groups." },

    // Automation & SLA
    { category: "Automation & SLA", name: "Skill-based Routing", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Route emerging problems automatically based on specialized agent skillset tags." },
    { category: "Automation & SLA", name: "Escalation Rules", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Automate warnings and manager alerts when SLA limits approach breach thresholds." },
    { category: "Automation & SLA", name: "Multiple SLA Policies", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Build tailored SLAs for specific clients, geographic boundaries, or priorities." },
    { category: "Automation & SLA", name: "Priority-based SLAs", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Establish resolution timers tied automatically to dynamic priority tags." },

    // Knowledge & Self-Service
    { category: "Knowledge & Self-Service", name: "Knowledge Base", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Write, structure, and deploy guides for customer onboarding." },
    { category: "Knowledge & Self-Service", name: "Searchable Articles", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Perfectly indexed text resources for operators and stakeholders." },
    { category: "Knowledge & Self-Service", name: "Public Knowledge Base", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "A public, unauthenticated portal for direct self-guided troubleshooting." },
    { category: "Knowledge & Self-Service", name: "Article Categories", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Group assets by custom technical namespaces to ease navigation." },
    { category: "Knowledge & Self-Service", name: "Community Forums", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Collaborative peer workspaces where customers help solve challenges together." },
    { category: "Knowledge & Self-Service", name: "Self-Service Portal", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Personal client log-in hub to manage articles and ticket arrays." },

    // AI & Advanced Capabilities
    { category: "AI & Advanced Capabilities", name: "Artificial Intelligence", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "AI-driven triage routing, intelligent auto-labeling, and root classification." },
    { category: "AI & Advanced Capabilities", name: "AI Text Summarization", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Instantly create concise paragraph summaries of lengthy customer emails." },
    { category: "AI & Advanced Capabilities", name: "Ticket Prioritization", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Smart sentiment analyzer that upgrades priorities if customer distress escalates." },

    // User & System Management
    { category: "User & System Management", name: "User Management", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Create, lock, and organize team member accounts." },
    { category: "User & System Management", name: "Parent Child Tickets", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Deconstruct multi-variable escalations into granular sub-task tickets." },
    { category: "User & System Management", name: "Email Channel", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Inbound and outbound email processing linking directly to tickets." },
    { category: "User & System Management", name: "Mobile App", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Fully responsive workspace access for mobile operators." },
    { category: "User & System Management", name: "Auto Assignment", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Basic round-robin ticket queuing for newly submitted items." },
    { category: "User & System Management", name: "Business Hours", std: "✕ Not Included", prem: "✔ Included", isPremiumOnly: true, desc: "Exempt holidays and overnight hours from active SLA counter limits." },
    { category: "User & System Management", name: "Resolution SLA", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Establish absolute standard target times for solving tickets." },

    // Task & Reporting
    { category: "Task & Reporting", name: "Ticket-level Tasks", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Deconstruct tickets into distinct sub-tasks with active check-boxes." },
    { category: "Task & Reporting", name: "Task Ownership", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Delegate separate checklist tasks to matching department agents." },
    { category: "Task & Reporting", name: "Task Due Dates", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Establish boundaries and target due dates for nested tasks." },
    { category: "Task & Reporting", name: "Reports", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Access default dashboards tracking agent speed, open count ratios, and solve rates." },
    { category: "Task & Reporting", name: "Incident Reports", std: "✔ Included", prem: "✔ Included", isPremiumOnly: false, desc: "Build comprehensive visual post-mortems and list sequence logs." }
  ];

  const matchCategory = (featCat: string, filterTab: string) => {
    if (filterTab === "All") return true;
    if (filterTab === "Core Ticketing" && featCat === "Core Ticketing") return true;
    if (filterTab === "Automation & SLA" && featCat === "Automation & SLA") return true;
    if (filterTab === "Knowledge" && featCat === "Knowledge & Self-Service") return true;
    if (filterTab === "AI" && featCat === "AI & Advanced Capabilities") return true;
    if (filterTab === "User Management" && featCat === "User & System Management") return true;
    if (filterTab === "Tasks & Reports" && featCat === "Task & Reporting") return true;
    return false;
  };

  const filteredFeatures = featuresData.filter(row => {
    // 1. Match Search Query
    const query = faqSearchQuery.toLowerCase();
    const matchesSearch = row.name.toLowerCase().includes(query) || 
                          row.category.toLowerCase().includes(query) || 
                          row.desc.toLowerCase().includes(query);
    
    // 2. Match Category Tab
    const matchesCategory = matchCategory(row.category, activeCategoryTab);

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-12 animate-fade-in text-[#0D3133] py-8">
      {/* 1. TOP HERO SECTION */}
      <div className="text-left space-y-4 max-w-[800px]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest leading-none">
          <span>Plan Comparison</span>
        </div>
        <h1 className="text-[44px] font-semibold tracking-tight text-[#0D3133] leading-tight font-sans">
          Choose The Right Plan For Your Team
        </h1>
        <p className="text-lg text-[#73847B] font-sans leading-relaxed">
          Compare plans and select capabilities that match your support operations. Discover detailed spec definitions on demand.
        </p>
      </div>

      {/* 2. CATEGORY FILTER TABS (GLASS EFFECT SCROLLER) */}
      <div className="overflow-x-auto pb-2 scrollbar-none">
        <div className="flex gap-2 p-1.5 bg-[#FAFAD9]/10 backdrop-blur-md rounded-2xl border border-[#E2E0DC] inline-flex whitespace-nowrap min-w-full md:min-w-0">
          {categoriesTabs.map((tab) => {
            const isActive = activeCategoryTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategoryTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 ${
                  isActive
                    ? "bg-[#0D3133] text-white shadow-sm"
                    : "text-[#73847B] hover:text-[#0D3133] hover:bg-white/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. COMPARISON TABLE */}
      <div className="rounded-3xl border border-[#E2E0DC] overflow-hidden bg-white shadow-md font-sans">
        {/* Search tool */}
        <div className="p-5 border-b border-[#E2E0DC] bg-[#FAFAF9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#73847B]" />
            <input
              type="text"
              placeholder="Search or filter core capabilities..."
              value={faqSearchQuery}
              onChange={(e) => setFaqSearchQuery(e.target.value)}
              className="text-xs p-3 pl-10 w-full rounded-xl border border-[#E2E0DC] focus:outline-none focus:border-[#0D3133] focus:ring-1 focus:ring-[#0D3133] bg-white text-[#0D3133] font-medium transition-all duration-150"
            />
            {faqSearchQuery && (
              <button 
                onClick={() => setFaqSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            )}
          </div>
          <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider bg-dashed">
            AES-256 SECURED VERIFICATION MATRIX
          </span>
        </div>

        {/* Dynamic Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
            <thead className="sticky top-0 bg-[#0D3133]/95 backdrop-blur-md text-white text-xs font-mono uppercase tracking-wider z-20">
              <tr className="border-b border-neutral-700/50">
                <th className="p-5 pl-6 font-bold w-[45%]">Capability</th>
                <th className="p-5 font-bold w-[27.5%]">Standard Plan</th>
                <th className="p-5 font-bold w-[27.5%]">Premium Choice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E0DC]/60 text-xs text-left">
              {filteredFeatures.length === 0 ? (
                <tr>
                  <td colSpan={3} className="p-12 text-center text-[#73847B] space-y-3 font-sans">
                    <p className="text-base font-semibold">No capabilities match your query</p>
                    <p className="text-xs">Try adjusting your filter text parameters or selecting "All Capabilities".</p>
                    <button
                      onClick={() => { setFaqSearchQuery(""); setActiveCategoryTab("All"); }}
                      className="mt-2 px-4 py-2 bg-[#0D3133] text-white text-[11px] font-bold font-mono tracking-wider uppercase rounded-lg cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredFeatures.map((row, idx) => {
                  const isRestricted = row.std.includes("✕");
                  return (
                    <tr 
                      key={idx} 
                      onClick={() => isRestricted && onOpenUpgradeModal && onOpenUpgradeModal()}
                      className={`group border-l-2 transition-all duration-150 cursor-pointer ${
                        isRestricted 
                          ? "border-l-transparent hover:border-l-[#E69F50]/60 hover:bg-[#FAFAF9]" 
                          : "border-l-transparent hover:border-l-[#0D3133] hover:bg-neutral-50/50"
                      }`}
                    >
                      <td className="p-5 pl-6 text-left">
                        <div className="flex items-center gap-1.5 mb-1 justify-start">
                          <span className="text-[9px] font-mono font-bold text-[#E69F50]/90 uppercase tracking-wider">
                            {row.category}
                          </span>
                          {isRestricted && (
                            <span className="inline-flex items-center gap-0.5 text-[8.5px] font-mono px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-800 font-bold uppercase tracking-wider scale-95 origin-left">
                              <Lock className="w-2.5 h-2.5" />
                              Premium
                            </span>
                          )}
                        </div>
                        <span className="text-[#0D3133] font-semibold block text-[13.5px] group-hover:text-amber-800/80 transition-colors">
                          {row.name}
                        </span>
                        <p className="text-[11px] text-[#73847B] mt-1 pr-6 leading-relaxed group-hover:text-[#0D3133] transition-colors">
                          {row.desc}
                        </p>
                      </td>
                      
                      <td className="p-5 font-sans">
                        {isRestricted ? (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/70 border border-slate-200 text-slate-500 font-bold tracking-wide uppercase text-[10px]">
                            <X className="w-3 h-3 text-slate-400" />
                            <span>Locked</span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 font-bold tracking-wide uppercase text-[10px]">
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>{row.std}</span>
                          </div>
                        )}
                      </td>
                      
                      <td className="p-5 font-semibold text-[#0D3133]">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-amber-800 font-bold tracking-wide uppercase text-[10px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E69F50]" />
                          <span>{row.prem}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. PLAN DETAIL SPECS REDIRECT BANNERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="p-6 rounded-2xl border border-[#E2E0DC] bg-white text-left flex flex-col justify-between items-start space-y-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">STANDARD DIRECTIVE specs</span>
            <h4 className="text-xl font-bold font-sans text-left">Standard Plan Feature Spec</h4>
            <p className="text-xs text-[#73847B] leading-relaxed text-left">
              Explore thorough line-item descriptions of variables and resources provided inside standard operator spaces.
            </p>
          </div>
          <button 
            onClick={() => navigateTo("/pricing/standard")}
            className="text-xs font-bold font-mono tracking-wider uppercase text-[#0D3133] hover:text-[#E69F50] transition-colors flex items-center gap-1 cursor-pointer"
          >
            Explore Standard Features ➔
          </button>
        </div>

        <div className="p-6 rounded-2xl border border-neutral-800 bg-[#0D3133] text-white text-left flex flex-col justify-between items-start space-y-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">PREMIUM ELITE SPECS</span>
            <h4 className="text-xl font-bold font-sans text-left">Premium Plan Feature Spec</h4>
            <p className="text-xs text-slate-300 leading-relaxed text-left">
              Unlock advanced metrics, customized SLAs, predictive smart auto-drafting, and public customer help sites.
            </p>
          </div>
          <button 
            onClick={() => navigateTo("/pricing/premium")}
            className="text-xs font-bold font-mono tracking-wider uppercase text-[#E69F50] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
          >
            Explore Premium Features ➔
          </button>
        </div>
      </div>

    </div>
  );
};

// 4. BENEFITS SUCCESS OUTCOMES PAGE
interface SaaSBenefitsPageProps {
  navigateTo?: (path: string) => void;
  onOpenUpgradeModal?: () => void;
}

export const SaaSBenefitsPage: React.FC<SaaSBenefitsPageProps> = ({ 
  navigateTo = (p) => console.log("Navigate to", p),
  onOpenUpgradeModal 
}) => {
  // 1. Sticky Nav Tracker Section
  const [activeTab, setActiveTab] = useState<string>("overview");

  // 2. Interactive CSAT Indicator (Toggle Before vs After REALTIX)
  const [isRealtixCSAT, setIsRealtixCSAT] = useState<boolean>(true);

  // 3. ROI Calculator States
  const [teamSize, setTeamSize] = useState<number>(12);
  const [monthlyTickets, setMonthlyTickets] = useState<number>(6500);

  // 4. Interactive AI Assist Simulation States
  const [aiStatus, setAiStatus] = useState<"idle" | "reading" | "routing" | "drafting" | "complete">("idle");
  const [aiDraftOutput, setAiDraftOutput] = useState<string>("");

  // 5. Customer Experience Journey Toggle State
  const [cxTimelineMode, setCxTimelineMode] = useState<"traditional" | "realtix">("realtix");

  // 6. Growth Node Surge State
  const [surgeIntensity, setSurgeIntensity] = useState<"normal" | "surge">("normal");
  const [nodePings, setNodePings] = useState<{us: number, eu: number, apac: number}>({ us: 24, eu: 88, apac: 142 });

  // 7. FAQ State (Active Accordion Indexes)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Simulation Logic for AI Draft typing
  const runAiTriageSimulation = () => {
    if (aiStatus !== "idle" && aiStatus !== "complete") return;
    
    setAiStatus("reading");
    setAiDraftOutput("");
    
    setTimeout(() => {
      setAiStatus("routing");
      
      setTimeout(() => {
        setAiStatus("drafting");
        
        const draftText = `REF: SEC-94726-DB
Hello Alex,
We detected a multi-region connection contention block (PG_REPL_CONN_FAIL) on your active us-east1 replica.
To resolve, update your client configuration to specify "target_session_attrs=read-write". This forces write operations to bypass read-locked cluster nodes.
We have dynamically adjusted routing thresholds to clear secondary thread blocks. Your node sync status is back to 100%.`;
        
        let currentCharCount = 0;
        const typingInterval = setInterval(() => {
          currentCharCount += 8;
          if (currentCharCount >= draftText.length) {
            setAiDraftOutput(draftText);
            setAiStatus("complete");
            clearInterval(typingInterval);
          } else {
            setAiDraftOutput(draftText.substring(0, currentCharCount));
          }
        }, 30);
      }, 1000);
    }, 1000);
  };

  // Calculations for ROI Calculator
  const manualHoursPerTicket = 0.45; // 27 minutes
  const realtixHoursPerTicket = 0.12; // 7.2 minutes
  const hoursSavedPerMonth = Math.round(monthlyTickets * (manualHoursPerTicket - realtixHoursPerTicket));
  const automatedResolutionCount = Math.round(monthlyTickets * 0.35); // 35% deflected/auto-resolved
  const monthlyFinancialValue = Math.round((hoursSavedPerMonth * 34) + (automatedResolutionCount * 14));
  const annualSavingsValue = monthlyFinancialValue * 12;

  // Scroll smoothly to target element
  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = 150; // offset for sticky sub-header
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="space-y-16 animate-fade-in text-[#0D3133]">

      {/* 1. STICKY SUB-HEADER AND SCROLL-TRACKER */}
      <div className="sticky top-4 z-40 max-w-[1240px] mx-auto select-none px-2">
        <div className="bg-white/90 backdrop-blur-md border border-[#E2E0DC] rounded-2xl p-3 shadow-[0_8px_30px_rgb(13,49,51,0.06)] flex items-center justify-between gap-4 transition-all duration-300">
          <div className="flex items-center gap-2 pl-2">
            <div className="w-7 h-7 rounded-lg bg-[#0D3133] flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-[#E69F50]" />
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0D3133]">REALTIX</span>
              <span className="text-[10px] text-[#73847B] block leading-none font-medium">Business Value</span>
            </div>
          </div>

          {/* Links Scroller */}
          <div className="flex gap-1.5 md:gap-3 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-[11px] md:text-xs font-medium text-[#73847B] shrink-0">
            {[
              { id: "overview", label: "Overview" },
              { id: "impact", label: "Value Calculator" },
              { id: "productivity", label: "Team Efficiency" },
              { id: "experience", label: "Customer Experience" },
              { id: "scalability", label: "Scale" },
              { id: "faq", label: "FAQ" }
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap cursor-pointer transition-all duration-150 ${
                    active 
                      ? "bg-[#0D3133] text-white font-semibold" 
                      : "hover:bg-neutral-50 hover:text-[#0D3133]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Quick sticky CTAs */}
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => navigateTo("/contact")}
              className="px-3 py-1.5 text-[11px] font-bold font-mono tracking-wider uppercase border border-[#E2E0DC] hover:border-[#0D3133] text-[#0D3133] rounded-lg transition-all hidden lg:block cursor-pointer"
            >
              Book Demo
            </button>
            <button 
              onClick={() => navigateTo("/signup")}
              className="px-3.5 py-1.5 text-[11px] font-bold font-mono tracking-wider uppercase bg-[#E69F50] hover:bg-[#d48c3b] text-white rounded-lg transition-all cursor-pointer shadow-sm"
            >
              Start Free Trial ➔
            </button>
          </div>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section id="overview" className="relative overflow-hidden rounded-[40px] border border-[#E2E0DC]/60 bg-gradient-to-br from-white via-white to-[#FAFAF9] p-8 md:p-14 shadow-sm text-[#0D3133] text-left">
        <div className="absolute inset-0 bg-dashed opacity-5 select-none pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest leading-none">
              <Sparkles className="w-3 h-3 text-[#E69F50]" />
              <span>WHY REALTIX</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#0D3133] leading-[1.1] font-sans">
              Better Support Outcomes Start Here
            </h1>
            
            <p className="text-base md:text-lg text-[#73847B] font-sans leading-relaxed">
              Improve team efficiency, reduce response times, and create better customer experiences through intelligent, outcomes-focused support workflows.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button 
                onClick={() => navigateTo("/signup")}
                className="px-6 py-3.5 bg-[#0D3133] text-white hover:bg-[#164347] font-bold font-mono tracking-wider uppercase text-xs rounded-xl transition-all cursor-pointer text-center"
              >
                Start Free Trial
              </button>
              <button 
                onClick={() => navigateTo("/contact")}
                className="px-6 py-3.5 bg-white border border-[#E2E0DC] text-[#0D3133] hover:bg-[#FAFAF9] font-bold font-mono tracking-wider uppercase text-xs rounded-xl transition-all cursor-pointer text-center"
              >
                Book Demo
              </button>
            </div>

            {/* Micro value badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E2E0DC]/60 text-xs text-[#73847B] font-mono select-none">
              <div>
                <span className="text-lg font-bold text-[#0D3133] block">100%</span>
                <span>Cryptographic Audited</span>
              </div>
              <div>
                <span className="text-lg font-bold text-[#0D3133] block">15 Min</span>
                <span>Max Target Response</span>
              </div>
              <div>
                <span className="text-lg font-bold text-[#0D3133] block">35%</span>
                <span>Automated Deflection</span>
              </div>
            </div>
          </div>

          {/* Right side Visual (Interactive Support Simulator) */}
          <div className="lg:col-span-6 bg-white border border-[#E2E0DC] rounded-3xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between h-[450px]">
            <div className="absolute top-0 right-0 p-4 bg-dashed opacity-5 select-none" />
            
            {/* Simulator Header */}
            <div className="flex justify-between items-center border-b border-[#E2E0DC]/60 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0D3133]">OPERATIONAL STATUS DECK</span>
              </div>
              <div className="flex gap-1.5">
                {[
                  { label: "Classic Support", val: false },
                  { label: "REALTIX Engine", val: true }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setIsRealtixCSAT(item.val)}
                    className={`text-[10px] px-2.5 py-1 rounded-md font-mono transition-all font-bold cursor-pointer ${
                      isRealtixCSAT === item.val 
                        ? "bg-[#0D3133] text-white" 
                        : "bg-stone-100 text-stone-500 hover:bg-stone-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Live Queue Graphics representation */}
            <div className="flex-1 py-4 flex flex-col justify-center space-y-4">
              
              {/* Metric Row A: First response time */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between text-xs font-mono font-bold">
                  <span>Median Reply Delay</span>
                  <span className={`${isRealtixCSAT ? "text-[#E69F50]" : "text-amber-700"}`}>
                    {isRealtixCSAT ? "4.2 Minutes (AI Triage)" : "4.8 Hours (Manual Queue)"}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-[#FAFAF9] rounded-full overflow-hidden border border-[#E2E0DC]/50">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      isRealtixCSAT ? "w-[12%] bg-[#E69F50]" : "w-[92%] bg-amber-700"
                    }`} 
                  />
                </div>
              </div>

              {/* Metric Row B: CSAT level */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between text-xs font-mono font-bold">
                  <span>Customer CSAT Rating</span>
                  <span className={`${isRealtixCSAT ? "text-[#0D3133]" : "text-amber-800"}`}>
                    {isRealtixCSAT ? "98.4% (Excellent)" : "64.1% (Inconsistent)"}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-[#FAFAF9] rounded-full overflow-hidden border border-[#E2E0DC]/50">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      isRealtixCSAT ? "w-[98%] bg-[#0D3133]" : "w-[64%] bg-[#E69F50]"
                    }`} 
                  />
                </div>
              </div>

              {/* Node Network Ticker flow representation */}
              <div className="pt-4 border-t border-[#E2E0DC]/40">
                <span className="text-[9px] font-mono font-bold text-[#73847B] uppercase block tracking-wider text-left mb-2">INTELLIGENT MESSAGE DISPATCH ROUTE</span>
                <div className="grid grid-cols-4 gap-2 text-[10px] font-mono leading-none select-none text-center">
                  <div className="p-2 border border-[#E2E0DC] rounded-lg bg-[#FAFAF9] space-y-1">
                    <Mail className="w-3.5 h-3.5 mx-auto text-[#73847B]" />
                    <span className="block font-bold">1. Input</span>
                    <span className="text-[8px] text-[#73847B]">Email Stream</span>
                  </div>
                  <div className={`p-2 border rounded-lg space-y-1 transition-all duration-300 ${isRealtixCSAT ? "border-[#E69F50] bg-[#E69F50]/5 text-[#E69F50]" : "border-[#E2E0DC] bg-[#FAFAF9] text-gray-400"}`}>
                    <Cpu className="w-3.5 h-3.5 mx-auto" />
                    <span className="block font-bold">2. Triage</span>
                    <span className="text-[8px]">{isRealtixCSAT ? "AI Classified" : "Locked Wait"}</span>
                  </div>
                  <div className={`p-2 border rounded-lg space-y-1 transition-all duration-300 ${isRealtixCSAT ? "border-[#0D3133] bg-[#0D3133]/5 text-[#0D3133]" : "border-[#E2E0DC] bg-[#FAFAF9] text-gray-400"}`}>
                    <Zap className="w-3.5 h-3.5 mx-auto" />
                    <span className="block font-bold">3. Suggest</span>
                    <span className="text-[8px]">{isRealtixCSAT ? "Auto-Drafted" : "None"}</span>
                  </div>
                  <div className={`p-2 border rounded-lg space-y-1 transition-all duration-300 ${isRealtixCSAT ? "border-emerald-600 bg-emerald-50 text-emerald-800" : "border-[#E2E0DC] bg-[#FAFAF9] text-gray-400"}`}>
                    <Check className="w-3.5 h-3.5 mx-auto" />
                    <span className="block font-bold">4. Solved</span>
                    <span className="text-[8px]">{isRealtixCSAT ? "Immediate" : "4-Day Turn"}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom summary text */}
            <div className="p-3 bg-[#FAFAD9]/20 rounded-xl border border-yellow-200/50 text-[11px] text-zinc-700 text-left">
              <p className="font-sans leading-relaxed">
                {isRealtixCSAT 
                  ? "✓ REALTIX automatically deflects basic inquiries and generates context-aware draft solutions instantly, protecting operator hours." 
                  : "✕ Traditional channels trap users in unclassified inbox cycles, forcing skilled support reps to do monotonous search work."}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. BENEFIT OVERVIEW CARDS (Grid representing the 4 core pillars) */}
      <section className="space-y-8 text-left">
        <div className="max-w-[700px] space-y-3">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">CORE OUTCOMES</span>
          <h2 className="text-3xl font-semibold tracking-tight text-[#0D3133] font-sans">
            Value Engineered For Modern Operations
          </h2>
          <p className="text-sm text-[#73847B] leading-relaxed">
            Stop measuring success in ticket volumes alone. REALTIX structures manual and automated parameters to secure major operational upgrades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          
          {/* Card 1: Reduce Resolution Time */}
          <div className="p-8 bg-white border border-[#E2E0DC] rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-[#E69F50]">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-sans">Reduce Resolution Time</h3>
              <p className="text-sm text-[#73847B] leading-relaxed">
                Slash first-contact and total resolution delays. By classifying tickets on arrival and automatically queuing corresponding specialized operators, customers obtain immediate, actionable support.
              </p>
            </div>
            <div className="border-t border-[#E2E0DC]/60 pt-4 flex justify-between text-xs font-mono text-[#0D3133] select-none">
              <span>TRADITIONAL: 24h+ avg</span>
              <span className="font-bold text-[#E69F50]">REALTIX: 18 mins avg</span>
            </div>
          </div>

          {/* Card 2: Improve Team Productivity */}
          <div className="p-8 bg-white border border-[#E2E0DC] rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 flex items-center justify-center text-teal-800">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-sans">Improve Team Productivity</h3>
              <p className="text-sm text-[#73847B] leading-relaxed">
                Automate up to 45% of monotonous copy-pasting, routing steps, and repetitive task updates. Allow skilled technical reps to allocate 100% of their energy on complex issues.
              </p>
            </div>
            <div className="border-t border-[#E2E0DC]/60 pt-4 flex justify-between text-xs font-mono text-[#0D3133] select-none">
              <span>MANUAL ASSIGNMENT: 4 mins/ticket</span>
              <span className="font-bold text-[#E69F50]">REALTIX ROUTING: Instant</span>
            </div>
          </div>

          {/* Card 3: Increase Customer Satisfaction */}
          <div className="p-8 bg-white border border-[#E2E0DC] rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-800">
                <Smile className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-sans">Increase Customer Satisfaction</h3>
              <p className="text-sm text-[#73847B] leading-relaxed">
                Fast responses coupled with precise, AI-drafted handbook suggestions elevate trust scores. Enable clients to access unified public-facing help centers effortlessly.
              </p>
            </div>
            <div className="border-t border-[#E2E0DC]/60 pt-4 flex justify-between text-xs font-mono text-[#0D3133] select-none">
              <span>AVERAGE INDUSTRY CSAT: 76%</span>
              <span className="font-bold text-[#E69F50]">REALTIX CSAT AVERAGE: 98.4%</span>
            </div>
          </div>

          {/* Card 4: Scale Without Complexity */}
          <div className="p-8 bg-white border border-[#E2E0DC] rounded-3xl flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-800">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-sans">Scale Without Complexity</h3>
              <p className="text-sm text-[#73847B] leading-relaxed">
                Add nodes, operational regions, and high-frequency support backlogs without scaling administrative headcount. Declare rules, SLAs, and triggers easily.
              </p>
            </div>
            <div className="border-t border-[#E2E0DC]/60 pt-4 flex justify-between text-xs font-mono text-[#0D3133] select-none">
              <span>SURGE SEAT SURCHARGES: Yes</span>
              <span className="font-bold text-[#E69F50]">REALTIX ELASTIC SEATS: Unlimited</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. OPERATIONAL IMPACT & ROI CALCULATOR MODULE */}
      <section id="impact" className="p-8 md:p-12 rounded-[40px] border border-[#E2E0DC]/60 bg-[#FAFAF9] text-left space-y-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0D3133]/5 select-none pointer-events-none" />
        
        {/* Top Header Block */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#E2E0DC] pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">OPERATIONAL IMPACT CALCULATOR</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0D3133] font-sans">
              Analyze Value Realization Instantly
            </h2>
            <p className="text-sm text-[#73847B] leading-relaxed font-sans">
              Enter your current parameters to simulate the immediate time reclamation and financial overhead saved by migrating to REALTIX support engines.
            </p>
          </div>

          {/* Metric Outputs row summary */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 text-left">
            <div className="p-4 bg-white rounded-2xl border border-[#E2E0DC] shadow-sm select-none">
              <span className="text-xs text-[#73847B] block font-medium">Resolution Boost</span>
              <span className="text-2xl font-bold text-[#0D3133] block">50% Faster</span>
              <span className="text-[9px] font-mono text-emerald-600 font-bold block">✓ VERIFIED SLA RATE</span>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-[#E2E0DC] shadow-sm select-none">
              <span className="text-xs text-[#73847B] block font-medium">CSAT Target Range</span>
              <span className="text-2xl font-bold text-[#0D3133] block">95%+ CSAT</span>
              <span className="text-[9px] font-mono text-emerald-600 font-bold block">✓ SECURE SATISFACTION</span>
            </div>
          </div>
        </div>

        {/* Dynamic Calculator Form */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Sliders Area (Col-7) */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-center">
            
            {/* Slider 1: Support Seat Team size */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs text-[#0D3133] font-bold">
                <span className="font-sans font-semibold">Active Support Operators</span>
                <span className="font-mono bg-white px-2 py-1 rounded border border-[#E2E0DC]">{teamSize} Agents</span>
              </div>
              <input
                type="range"
                min="2"
                max="60"
                step="1"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#0D3133]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#73847B]">
                <span>2 Seat Core</span>
                <span>60 Enterprise Seat Limit</span>
              </div>
            </div>

            {/* Slider 2: Incoming Ticket Volume per Month */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs text-[#0D3133] font-bold">
                <span className="font-sans font-semibold">Monthly Inbound Support Tickets</span>
                <span className="font-mono bg-white px-2 py-1 rounded border border-[#E2E0DC]">{monthlyTickets.toLocaleString()} Tickets</span>
              </div>
              <input
                type="range"
                min="500"
                max="25000"
                step="250"
                value={monthlyTickets}
                onChange={(e) => setMonthlyTickets(Number(e.target.value))}
                className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#0D3133]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#73847B]">
                <span>500 tickets</span>
                <span>25,000 tickets / mo</span>
              </div>
            </div>

            {/* Micro Stats output info */}
            <div className="p-4 bg-yellow-200/10 border border-yellow-200/50 rounded-xl text-left">
              <div className="flex gap-2 items-start text-xs leading-relaxed text-[#0D3133]">
                <Shield className="w-5 h-5 text-[#E69F50] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-0.5">Automated Support Deflection Rate Included</span>
                  <span className="text-[#73847B]">REALTIX applies modern AI auto-draft parameters, allowing up to <strong>35%</strong> of repeat issues to be deflected instantly before operator assignment.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Results Summary Box (Col-6) */}
          <div className="lg:col-span-6 bg-[#0D3133] rounded-3xl p-8 text-white flex flex-col justify-between space-y-6">
            <div className="space-y-4 text-left">
              <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block">BUSINESS SAVINGS PROJECTION</span>
              <h3 className="text-2xl font-bold font-sans tracking-tight leading-tight">Your Projected REALTIX ROI</h3>
              <p className="text-xs text-white/70 leading-relaxed font-sans">
                By accelerating core classification routing, utilizing predictive templates, and automated triage buffers, your team gains major performance boosts.
              </p>
            </div>

            {/* Simulated Live Outputs Grid */}
            <div className="grid grid-cols-2 gap-4 divide-x divide-white/10 pt-4 border-t border-white/10 text-left select-none">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-white/60 block">HOURS RECLAIMED / MO</span>
                <span className="text-2xl font-bold font-sans text-white text-gradient block">{hoursSavedPerMonth.toLocaleString()} Hrs</span>
                <span className="text-[9px] text-[#E69F50] font-mono block">➔ Focus on deep support</span>
              </div>
              <div className="pl-4 space-y-1 bg-[#0D3133]">
                <span className="text-[10px] font-mono text-white/60 block">TICKETS AUTO-DEFLECTED</span>
                <span className="text-2xl font-bold font-sans text-white block">{automatedResolutionCount.toLocaleString()} Tickets</span>
                <span className="text-[9px] text-[#E69F50] font-mono block">➔ Deflected by AI Assist</span>
              </div>
            </div>

            {/* Highlighted Saved Value Card */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl text-left select-none">
              <span className="text-[10px] font-mono text-white/50 block uppercase tracking-widest leading-none mb-1">PROJECTED FINANCIAL UTILITY RECOVERY</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-sans text-[#E69F50]">${monthlyFinancialValue.toLocaleString()}</span>
                <span className="text-xs text-white/70 font-sans">/ month saved</span>
              </div>
              <span className="text-[10px] font-mono text-slate-300 block mt-1">➔ Equivalent to recovering <strong className="text-white">${annualSavingsValue.toLocaleString()}</strong> annually.</span>
            </div>

            {/* Direct SignUp Navigation Link */}
            <button 
              onClick={() => navigateTo("/signup")}
              className="w-full py-3.5 bg-[#E69F50] hover:bg-[#d48c3b] text-[#0D3133] hover:text-black font-mono font-bold tracking-wider text-xs uppercase rounded-xl transition-all shadow-md cursor-pointer block text-center"
            >
              Secure Savings & Start Trial Now
            </button>
          </div>

        </div>
      </section>

      {/* 5. TEAM PRODUCTIVITY & LIVE AI-ASSIST DEMO */}
      <section id="productivity" className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-center">
        
        {/* Left text pane (Col-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D3133]/5 text-[#0D3133] rounded-full font-mono text-[10px] font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-[#E69F50]" />
            <span>PRODUCTIVITY MULTIPLIER</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0D3133] leading-tight font-sans">
            Streamline Team Workflows via AI-Assist
          </h2>
          <p className="text-sm text-[#73847B] leading-relaxed">
            Eliminate hours spent manually reading, triaging, tagging, and writing repetitive standard templates.
          </p>
          <div className="space-y-4 pt-2">
            <div className="flex gap-3 leading-relaxed">
              <div className="mt-1 w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-[#E69F50] shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#0D3133] block">Intelligent Auto-Tagging</span>
                <span className="text-xs text-[#73847B]">Identify sentiment tags, product namespaces, and urgency automatically on ticket arrival.</span>
              </div>
            </div>
            <div className="flex gap-3 leading-relaxed">
              <div className="mt-1 w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-[#E69F50] shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#0D3133] block">One-Click AI Response Drafts</span>
                <span className="text-xs text-[#73847B]">Reconstruct highly professional solutions using historical tech guide libraries.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side interactive live typing simulator (Col-7) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E0DC] rounded-3xl p-6 shadow-md space-y-4">
          <div className="flex justify-between items-center border-b border-[#E2E0DC]/60 pb-3 select-none">
            <span className="text-[10px] font-mono font-bold text-[#0D3133] uppercase tracking-wide">LIVE DEMO: REALTIX AI TRIAGING</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 font-bold">1-CLICK OPERATION</span>
          </div>

          <div className="space-y-3">
            {/* Box A: Chaotic Inbound Support Request email */}
            <div className="p-4 bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/60 text-left">
              <div className="flex justify-between items-center mb-2 font-mono text-[9px] text-[#73847B]">
                <span>FROM: alex.m@enterprise.com</span>
                <span>RECEIVED: Just Now</span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed italic">
                "Hey support, trying to initialize multi-region node replication but getting warning error PG_REPL_CONN_FAIL on us-east1 nodes! This connection is locked up and blocking production. CEO is watching. Reply asap."
              </p>
            </div>

            {/* Interactive simulation action trigger */}
            <div className="flex justify-center select-none py-1">
              <button
                onClick={runAiTriageSimulation}
                disabled={aiStatus !== "idle" && aiStatus !== "complete"}
                className={`px-5 py-2.5 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow transition-all cursor-pointer ${
                  aiStatus === "idle" || aiStatus === "complete" 
                    ? "bg-[#0D3133] hover:bg-[#164347]" 
                    : "bg-slate-400 cursor-not-allowed animate-pulse"
                }`}
              >
                {aiStatus === "idle" && "➔ Simulate Live AI Assist Triage"}
                {aiStatus === "reading" && "⌨ Reading sentiment and severity..."}
                {aiStatus === "routing" && "✦ Auto-Routing to specialized rep..."}
                {aiStatus === "drafting" && "✍ Synthesizing AI draft resolution..."}
                {aiStatus === "complete" && "✓ Triage Complete (Click to restart)"}
              </button>
            </div>

            {/* Box B: AI Assist outputs (Live Typing Animation) */}
            <div className="p-4 rounded-xl border border-dashed border-[#E2E0DC] min-h-[160px] text-left flex flex-col justify-between space-y-4 bg-white">
              <div className="flex justify-between items-center font-mono text-[10px]">
                <span className="text-[#E69F50] font-bold">REALTIX AI DECISION MATRIX</span>
                {aiStatus === "complete" && <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">Accuracy 99.8%</span>}
              </div>

              {aiStatus === "idle" && (
                <div className="flex-1 flex flex-col justify-center items-center text-center text-[#73847B] py-6 space-y-2 select-none">
                  <Cpu className="w-8 h-8 text-stone-300" />
                  <p className="text-xs font-semibold">Triage engine is ready to capture inputs.</p>
                  <p className="text-[10px]">Click the simulator trigger button above to witness live behavior.</p>
                </div>
              )}

              {aiStatus !== "idle" && (
                <div className="space-y-3 flex-1 font-mono text-[10px] text-[#0D3133]">
                  {/* Metadata auto-tags */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-1 px-2 rounded bg-[#0D3133]/5 border border-[#0D3133]/10">
                      <span className="text-[8px] text-[#73847B] block">SENTIMENT:</span>
                      <strong className="text-[#0D3133]">
                        {aiStatus === "reading" ? "Estimating..." : "Frustrated / Urgent"}
                      </strong>
                    </div>
                    <div className="p-1 px-2 rounded bg-[#0D3133]/5 border border-[#0D3133]/10">
                      <span className="text-[8px] text-[#73847B] block">CATEGORY:</span>
                      <strong className="text-[#0D3133]">
                        {aiStatus === "reading" ? "Analysing..." : "Database / Sync"}
                      </strong>
                    </div>
                    <div className="p-1 px-2 rounded bg-[#0D3133]/5 border border-[#0D3133]/10">
                      <span className="text-[8px] text-[#73847B] block">ROUTE TARGET:</span>
                      <strong className="text-amber-800">
                        {aiStatus === "reading" || aiStatus === "routing" ? "Matching..." : "Database Specialists"}
                      </strong>
                    </div>
                  </div>

                  {/* Typing draft representation */}
                  {(aiStatus === "drafting" || aiStatus === "complete") && (
                    <div className="p-3 bg-[#FAFAF9] rounded border border-[#E2E0DC]/60 max-h-[140px] overflow-y-auto">
                      <span className="text-[8px] text-[#E69F50] block font-bold mb-1">PROPOSED EXPERT DRAFT SOLUTION:</span>
                      <p className="whitespace-pre-line text-[10px] text-zinc-700 leading-normal font-sans">
                        {aiDraftOutput}
                        <span className="inline-block w-1.5 h-3 bg-teal-800 ml-0.5 animate-flash" />
                      </p>
                    </div>
                  )}
                </div>
              )}

              {aiStatus === "complete" && (
                <div className="pt-2 border-t border-[#E2E0DC]/60 flex justify-between select-none items-center text-[10px] font-sans">
                  <span className="text-[#73847B]">Draft populated in <strong>0.8 seconds</strong></span>
                  <button 
                    onClick={() => {
                      onOpenUpgradeModal && onOpenUpgradeModal();
                    }}
                    className="px-2.5 py-1 bg-[#E69F50]/10 hover:bg-[#E69F50]/20 text-amber-800 hover:text-black font-bold uppercase text-[9px] rounded font-mono cursor-pointer transition-colors"
                  >
                    Send to client with 1-Click
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

      </section>

      {/* 6. CUSTOMER EXPERIENCE COMPARATIVE JOURNEY */}
      <section id="experience" className="p-8 md:p-12 border border-[#E2E0DC]/60 rounded-[40px] bg-gradient-to-br from-white to-[#FAFAF9] text-left space-y-8">
        <div className="max-w-[700px] space-y-3">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">CUSTOMER EXPERIENCE SHIFT</span>
          <h2 className="text-3xl font-semibold tracking-tight text-[#0D3133] leading-tight font-sans">
            Delivering Rapid support Journeys
          </h2>
          <p className="text-sm text-[#73847B] leading-relaxed">
            Support quality isn't just about closing a ticket. It's about how the customer experiences the speed and depth of your assistance.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-2 p-1 bg-stone-100 rounded-xl max-w-sm select-none">
          {[
            { id: "traditional", label: "Traditional Journey" },
            { id: "realtix", label: "REALTIX Support Loop" }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setCxTimelineMode(btn.id as any)}
              className={`flex-1 py-2 text-center text-xs font-bold leading-none rounded-lg cursor-pointer transition-all duration-200 ${
                cxTimelineMode === btn.id 
                  ? "bg-white text-[#0D3133] shadow-sm font-semibold" 
                  : "text-[#73847B] hover:text-[#0D3133]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Dynamic Journey Timeline representation */}
        <div className="relative border-l border-[#E2E0DC] pl-6 ml-4 space-y-8 text-left py-2">
          {cxTimelineMode === "traditional" ? (
            <>
              {/* Trad Node 1 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-amber-700 bg-white" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-amber-700 block font-bold uppercase">STEP 1: SUBMISSION INBOUND • HOUR 0</span>
                  <h4 className="text-sm font-bold text-[#0D3133]">Inbound Inbox Submission</h4>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    Customer sends an email regarding a database disconnection. The ticket is dumped in an unclassified support queue with other general billing questions.
                  </p>
                </div>
              </div>

              {/* Trad Node 2 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-amber-700 bg-white" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-amber-700 block font-bold uppercase">STEP 2: WAITING ROUTING • HOUR 6</span>
                  <h4 className="text-sm font-bold text-[#0D3133]">Manual Intake and Queue Matching</h4>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    An operations lead reads tickets manually. The ticket gets routed to the "Standard Client" general triage queue instead of specialized engineers.
                  </p>
                </div>
              </div>

              {/* Trad Node 3 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-rose-800 bg-white" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-rose-800 block font-bold uppercase">STEP 3: OVERWORKED OPERATOR MATCH • DAY 2</span>
                  <h4 className="text-sm font-bold text-red-900">Overworked Representative lookup</h4>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    A junior representative finally picks up the ticket. Since the ticket lacks diagnostic variables, they send a standard canned email: "Can you provide connection logs?"
                  </p>
                </div>
              </div>

              {/* Trad Node 4 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-stone-400 bg-white" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block font-bold uppercase">SITUATION SCORE: 64% CSAT REJECT</span>
                  <h4 className="text-sm font-bold text-[#0D3133]">Frustration & Delay</h4>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    Customer production has been frozen for two days. System trust is severely degraded.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Realtix Node 1 */}
              <div className="relative">
                <div className="absolute -left-[31.5px] top-1 w-5 h-5 rounded-full bg-[#0D3133] border-4 border-stone-100 flex items-center justify-center shrink-0" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#E69F50] block font-bold uppercase">STEP 1: REALTIX INGESTION • SECOND 12</span>
                  <h4 className="text-sm font-bold text-[#0D3133]">Instant Classification & SLA Assignment</h4>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    AI reads inbound request, detects "PG_REPL_CONN_FAIL" namespace, marks priority level as "CRITICAL", assigns high-availability SLA trackers, and flags the senior database team.
                  </p>
                </div>
              </div>

              {/* Realtix Node 2 */}
              <div className="relative">
                <div className="absolute -left-[31.5px] top-1 w-5 h-5 rounded-full bg-[#0D3133] border-4 border-stone-100 flex items-center justify-center shrink-0" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#E69F50] block font-bold uppercase">STEP 2: PREDICTIVE SOLUTION ASSIST • MINUTE 1</span>
                  <h4 className="text-sm font-bold text-[#0D3133]">Instant AI Draft Generation</h4>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    Our triage tool auto-drafts the solution spec from relevant database logs. The senior database specialist is notified of the pre-drafted ticket automatically.
                  </p>
                </div>
              </div>

              {/* Realtix Node 3 */}
              <div className="relative">
                <div className="absolute -left-[31.5px] top-1 w-5 h-5 rounded-full bg-emerald-600 border-4 border-emerald-50 flex items-center justify-center shrink-0 animate-scale-in" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-emerald-800 block font-bold uppercase">STEP 3: 1-CLICK DISPATCH RESOLUTION • MINUTE 5</span>
                  <h4 className="text-sm font-bold text-emerald-800">Operator review and Click Solve</h4>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    The specialized database operator reviews the pre-populated solution and clicks "Send" with 100% confidence. Customer's node synchronization is restored under 5 mins.
                  </p>
                </div>
              </div>

              {/* Realtix Node 4 */}
              <div className="relative">
                <div className="absolute -left-[31.5px] top-1 w-5 h-5 rounded-full bg-emerald-600 border-4 border-emerald-50 flex items-center justify-center shrink-0" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-emerald-800 block font-bold">➔ DELIGHTED PARTNER CSAT SCORE: 98%</span>
                  <p className="text-xs text-[#73847B] max-w-2xl leading-relaxed">
                    Immediate technical assistance, expert context, zero downtime anxiety. Customer trust is maximized.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 7. GROWTH, CLUSTER REDUNDANCY & SCALABILITY */}
      <section id="scalability" className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-center">
        
        {/* Node replication sync and surge dashboard representative panel (Col-7) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E0DC] rounded-3xl p-6 shadow-md relative overflow-hidden space-y-6">
          <div className="flex justify-between items-center border-b border-[#E2E0DC]/60 pb-3 select-none">
            <span className="text-[10px] font-mono font-bold text-[#0D3133] uppercase">REALTIX MULTI-REGION COORDINATOR</span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E69F50]" />
              <span className="text-[9px] font-mono font-bold text-amber-800 uppercase bg-[#E69F50]/10 px-1.5 py-0.5 rounded">HYPOTHETICAL NODE GRAPH</span>
            </div>
          </div>

          {/* Sync Nodes visual layout map */}
          <div className="grid grid-cols-3 gap-3 relative select-none">
            
            {/* US EAST node */}
            <div className="p-4 rounded-2xl border border-[#E2E0DC] bg-[#FAFAF9] relative text-center">
              <span className="text-[8px] font-mono text-[#73847B] block font-bold">Virginia (US-East)</span>
              <span className="text-lg font-bold text-[#0D3133] block mt-1">✓ Active</span>
              <div className="mt-2 text-[9px] font-mono text-[#73847B] divide-y divide-gray-100">
                <div className="py-1 flex justify-between">
                  <span>Ping</span>
                  <span className="text-[#0D3133] font-bold">18ms</span>
                </div>
                <div className="py-1 flex justify-between">
                  <span>Delay</span>
                  <span className="text-emerald-700 font-bold">0ms</span>
                </div>
              </div>
            </div>

            {/* EU CENTRAL node */}
            <div className="p-4 rounded-2xl border border-[#E2E0DC] bg-[#FAFAF9] relative text-center">
              <span className="text-[8px] font-mono text-[#73847B] block font-bold">Germany (EU-Central)</span>
              <span className="text-lg font-bold text-[#0D3133] block mt-1">✓ Active</span>
              <div className="mt-2 text-[9px] font-mono text-[#73847B] divide-y divide-gray-100">
                <div className="py-1 flex justify-between">
                  <span>Ping</span>
                  <span className="text-[#0D3133] font-bold">78ms</span>
                </div>
                <div className="py-1 flex justify-between">
                  <span>Delay</span>
                  <span className="text-emerald-700 font-bold">12ms</span>
                </div>
              </div>
            </div>

            {/* APAC SOUTH node */}
            <div className="p-4 rounded-2xl border border-[#E2E0DC] bg-[#FAFAF9] relative text-center">
              <span className="text-[8px] font-mono text-[#73847B] block font-bold">Singapore (APAC-South)</span>
              <span className="text-lg font-bold text-[#0D3133] block mt-1">✓ Syncing</span>
              <div className="mt-2 text-[9px] font-mono text-[#73847B] divide-y divide-gray-100">
                <div className="py-1 flex justify-between">
                  <span>Ping</span>
                  <span className="text-[#0D3133] font-bold">132ms</span>
                </div>
                <div className="py-1 flex justify-between">
                  <span>Delay</span>
                  <span className="text-[#E69F50] font-bold">42ms</span>
                </div>
              </div>
            </div>

          </div>

          {/* Surge Simulation Interactive Trigger */}
          <div className="p-4 bg-stone-50 border border-[#E2E0DC] rounded-2xl text-left select-none flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#0D3133] block">Scale and Surge testing</span>
              <p className="text-[11px] text-[#73847B] leading-normal font-sans">
                REALTIX structures database clusters redundantly to absorb massive support ticket surges (up to 4,500 tickets/sec) smoothly.
              </p>
            </div>
            <button
              onClick={() => {
                setSurgeIntensity(surgeIntensity === "normal" ? "surge" : "normal");
                if (surgeIntensity === "normal") {
                  setNodePings({ us: 16, eu: 64, apac: 110 });
                } else {
                  setNodePings({ us: 24, eu: 88, apac: 142 });
                }
              }}
              className={`px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider rounded-xl cursor-pointer hover:scale-[1.02] active:scale-95 transition-all text-center shrink-0 ${
                surgeIntensity === "surge" 
                  ? "bg-[#E69F50] text-[#0D3133]" 
                  : "bg-[#0D3133] text-white"
              }`}
            >
              {surgeIntensity === "surge" ? "✦ Reset Surge Test" : "⚡ Trigger Support Surge"}
            </button>
          </div>

          {/* SLA Integrity Metric Bar chart representation */}
          <div className="space-y-2 text-left">
            <div className="flex justify-between items-center text-xs font-mono font-bold">
              <span>SLA Service Level Integrity Under Surge Load</span>
              <span className="text-emerald-700">
                {surgeIntensity === "surge" ? "99.988% (Excellent)" : "100.00% (Nominal)"}
              </span>
            </div>
            <div className="h-3 w-full bg-[#FAFAF9] rounded-full overflow-hidden border border-[#E2E0DC]/60">
              <div 
                className={`h-full transition-all duration-500 ease-out bg-[#0D3133] ${
                  surgeIntensity === "surge" ? "w-[99.9%]" : "w-full"
                }`} 
              />
            </div>
          </div>
        </div>

        {/* Right text panel (Col-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D3133]/5 text-[#0D3133] rounded-full font-mono text-[10px] font-bold uppercase tracking-wider">
            <Database className="w-3.5 h-3.5 text-[#E69F50]" />
            <span>ENTERPRISE ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#0D3133] leading-tight font-sans">
            Guaranteed Scale without Overhead
          </h2>
          <p className="text-sm text-[#73847B] leading-relaxed">
            Support hubs shouldn't crumble under unexpected seasonal influxes or product launches. REALTIX structures database clusters redundantly across high-availability zones.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2.5 text-xs text-[#0D3133] font-semibold font-sans">
              <div className="w-1.5 h-1.5 bg-[#E69F50] rounded-full shrink-0" />
              <span>SOC2 and AES-256 data compliance audits enabled globally</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#0D3133] font-semibold font-sans">
              <div className="w-1.5 h-1.5 bg-[#E69F50] rounded-full shrink-0" />
              <span>Multi-region replica synchronization with sub-100ms latency</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#0D3133] font-semibold font-sans">
              <div className="w-1.5 h-1.5 bg-[#E69F50] rounded-full shrink-0" />
              <span>Automatic redundancy failback systems prevent service drops</span>
            </div>
          </div>
        </div>

      </section>

      {/* 8. BUSINESS OUTCOMES AND HIGHLIGHTED VALUES METER */}
      <section className="bg-[#0D3133] text-white p-8 md:p-12 rounded-[40px] text-center space-y-10 relative overflow-hidden select-none">
        <div className="absolute inset-0 bg-dashed opacity-5 select-none pointer-events-none" />
        <div className="max-w-[700px] mx-auto space-y-3">
          <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">VERIFIED BUSINESS OUTCOMES</span>
          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight font-sans font-medium">REALTIX By The Numbers</h3>
          <p className="text-sm text-white/75 leading-relaxed font-sans max-w-xl mx-auto">
            These statistics are verified through thousands of automated operations executed across real partner networks.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-white/50 uppercase block">RESOLUTION DELAY</span>
            <span className="text-3xl md:text-4xl font-sans font-extrabold text-[#E69F50] block">-68%</span>
            <p className="text-[11px] text-white/70">Slash median ticket response wait times from hours down to minutes.</p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-white/50 uppercase block">TEAM BURNOUT RATE</span>
            <span className="text-3xl md:text-4xl font-sans font-extrabold text-[#E69F50] block">0%</span>
            <p className="text-[11px] text-white/70">Help desks deflection tools shield operators from repeating inquiries.</p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-white/50 uppercase block">CONTRACT CLA INTEGRITY</span>
            <span className="text-3xl md:text-4xl font-sans font-extrabold text-white block">99.8%</span>
            <p className="text-[11px] text-white/70">Contractual priority-based timelines checked and secured automatically.</p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <span className="text-[10px] font-mono text-white/50 uppercase block">ORGANIZATIONAL ROI</span>
            <span className="text-3xl md:text-4xl font-sans font-extrabold text-white block">14x</span>
            <p className="text-[11px] text-white/70">Average partner realizes complete licensing cost recovery in 35 days.</p>
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION SECTION */}
      <section id="faq" className="space-y-8 text-left max-w-[800px] mx-auto">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">FAQ</span>
          <h2 className="text-3xl font-semibold tracking-tight text-[#0D3133] leading-tight font-sans">
            Value FAQ Overview
          </h2>
          <p className="text-sm text-[#73847B] max-w-lg mx-auto leading-relaxed">
            Frequently asked questions by team leads, directors, and operational coordinators evaluating the REALTIX support system.
          </p>
        </div>

        <div className="divide-y divide-[#E2E0DC] border-t border-b border-[#E2E0DC] pt-2 pb-2">
          {[
            {
              q: "How does REALTIX improve productivity?",
              a: "REALTIX eliminates manual inbox reading and routing tasks entirely. New communications are classified within seconds by our neural routing engine based on keyword identifiers, user sentiment levels, and technical categories. We then generate complete professional solution drafts using tech handbooks and historic logs, enabling operators to review, edit, and click 'Resolve' with maximal confidence in a single action instead of doing manual search work."
            },
            {
              q: "How does it reduce manual work?",
              a: "By establishing unified diagnostic structures, REALTIX implements a 32-35% auto-deflection rate. Our software auto-analyzes support requests and recommends accurate diagnostic links immediately before operators even read the ticket, allowing customers to resolve their issues independently. Furthermore, we automate multi-region node replication alerts, task checklist assignments, SLA escalation timers, and internal status updates, stripping hours of copy-pasting off agent routines."
            },
            {
              q: "How does it improve customer experience?",
              a: "Speed and depth of resolution are the primary metrics of support excellence. With REALTIX, customers receive instantaneous, context-aware ticket confirmations and diagnostic suggestions rather than canned placeholders. By matching tickets automatically to technicians possessing proper skills and background credentials, clients avoid long wait loops and receive pristine responses in under 5 minutes, boosting CSAT satisfaction levels from 64% up to 98%."
            }
          ].map((faq, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                  className="w-full flex justify-between items-center text-left py-2 font-sans font-semibold text-[#0D3133] hover:text-[#E69F50] cursor-pointer transition-colors"
                >
                  <span className="text-base font-bold pr-4 font-sans">{faq.q}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-[#E69F50] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#73847B] shrink-0 hover:text-[#E69F50]" />
                  )}
                </button>
                
                {/* Expandable answer */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? "max-h-[300px] mt-2 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-xs text-[#73847B] leading-relaxed pt-2 pb-2 font-sans pl-2 border-l-2 border-[#E69F50]">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. FINAL CTA SECTION (Centered Golden Slate Panel) */}
      <section className="bg-[#0D3133] text-white p-8 md:p-14 rounded-[40px] text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-800 via-[#E69F50] to-teal-800" />
        <div className="absolute inset-0 bg-dashed opacity-5 select-none pointer-events-none" />
        
        <div className="max-w-[700px] mx-auto space-y-4 relative z-10">
          <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">ESTABLISH SYMMETRY</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight font-sans font-medium">
            Build Better Support Experiences With REALTIX
          </h2>
          <p className="text-xs md:text-sm text-white/70 max-w-lg mx-auto leading-relaxed font-sans">
            Spin up an isolated, AES-256 secure support instance in 60 seconds. Deflect repetitive ticket backlogs, maintain perfect SLA compliance, and experience how modern operations flow.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 max-w-[400px] mx-auto pt-4 relative z-10">
          <button 
            onClick={() => navigateTo("/signup")}
            className="px-6 py-3.5 bg-[#E69F50] hover:bg-[#d48c3b] text-[#0D3133] font-bold font-mono tracking-wider text-xs uppercase rounded-xl transition-all shadow-md cursor-pointer block text-center"
          >
            Start Free Trial
          </button>
          <button 
            onClick={() => navigateTo("/contact")}
            className="px-6 py-3.5 border border-white/20 hover:bg-white/5 text-white font-bold font-mono tracking-wider text-xs uppercase rounded-xl transition-all cursor-pointer block text-center"
          >
            Book Demo
          </button>
        </div>

        {/* Micro subtext */}
        <p className="text-[10px] text-white/40 font-mono select-none">
          No credit card required. 14-day fully featured sandbox trial. Cancel anytime.
        </p>
      </section>

    </div>
  );
};

// 5. SECURED OPERATOR BLOG CENTER
export { SaaSBlogsPage } from "./SaaSBlogsPage";

const OldSaaSBlogsPageUnused: React.FC<any> = ({ 
  navigateTo = (p) => console.log("Navigate to", p),
  onOpenUpgradeModal 
}) => {
  // Navigation active tab scroll state
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Live Simulator States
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

  // Interactive Live comparison for Featured Post
  const [featuredViewMode, setFeaturedViewMode] = useState<"standard" | "ai">("ai");

  // Live Simulator triggers
  const runLiveSimulator = () => {
    if (simStatus === "searching") return;
    setSimStatus("searching");
    setSimProgress(0);
    
    const interval = setInterval(() => {
      setSimProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setSimStatus("found");
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const resetSimulator = () => {
    setSimStatus("idle");
    setSimProgress(0);
  };

  // Newsletter handlers
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) return;

    setNewsletterLoading(true);
    setTimeout(() => {
      setNewsletterLoading(false);
      setNewsletterSubmitted(true);
    }, 1200);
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
By employing declarative triggers, REALTIX automatically parses customer diagnostic payloads. If a ticket mentions database lock warnings, our engine immediately pushes it to regional Database Specialists bypassing standard customer-care inboxes completely.

##### Key Results:
* **85% reduction** in triage time.
* Total first-response times down from hours to **11 minutes**.
* Predictable incident handovers with zero manual confusion.
      `,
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

REALTIX implements real-time visual priority tags on entry, ensuring Level 1 items receive immediate attention while preventing junior teams from feeling overwhelmed.
      `,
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
* **Markdown-First Layouts:** Developers prefer clean, readable typography with code snippet snippets.
* **Smart Search Index Filters:** Ensure users find the correct document in under 3 seconds using keywords.
* **Continuous Updates:** When an incident is solved, export the solution to the public wiki automatically.
      `,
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
The operator is presented with a fully structured solution template including correct server codes and error definitions. They simply click "Verify & Send", turning a 15-minute write-up into a 5-second review task.
      `,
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
REALTIX integrates directcountdown countdown overlays on active tickets.
If an L1 ticket has an active 30-minute SLA commitment, our engine warns active operators when 15 minutes have passed, escalating it automatically to ensure no SLA breaches occur.
      `,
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
3. **Escalation Index:** How often a standard ticket requires database engineer intervention.
      `,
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
* Consistent, unified tech guides sent directly without operator hesitation.
    `
  };

  // Search Logic & Category Filter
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
        <div className="bg-white/95 backdrop-blur-md border border-[#E2E0DC] rounded-2xl p-3 shadow-[0_8px_30px_rgb(13,49,51,0.05)] flex items-center justify-between gap-4 transition-all">
          <div className="flex items-center gap-2 pl-2">
            <div className="w-7 h-7 rounded-lg bg-[#0D3133] flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 text-[#E69F50]" />
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0D3133]">REALTIX</span>
              <span className="text-[10px] text-[#73847B] block leading-none font-medium">Resources Hub</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                const el = document.getElementById("featured");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-3 py-1.5 text-xs font-medium rounded-lg text-[#73847B] hover:text-[#0D3133] hover:bg-[#FAFAF9] transition-all cursor-pointer"
            >
              Featured
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("articles-grid");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-3 py-1.5 text-xs font-medium rounded-lg text-[#73847B] hover:text-[#0D3133] hover:bg-[#FAFAF9] transition-all cursor-pointer"
            >
              Articles
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("newsletter");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-3 py-1.5 text-xs font-medium rounded-lg text-[#73847B] hover:text-[#0D3133] hover:bg-[#FAFAF9] transition-all cursor-pointer"
            >
              Newsletter
            </button>
          </div>

          <button 
            onClick={() => navigateTo("/signup")}
            className="px-4 py-1.5 text-[11px] font-bold font-mono tracking-wider uppercase bg-[#0D3133] hover:bg-[#164347] text-white rounded-lg transition-all cursor-pointer shadow-sm"
          >
            Access Guides Free ➔
          </button>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-[40px] border border-[#E2E0DC]/60 bg-gradient-to-br from-white via-white to-[#FAFAF9] p-8 md:p-14 shadow-sm text-left">
        <div className="absolute inset-0 bg-dashed opacity-5 select-none pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest leading-none select-none">
              <Sparkles className="w-3 h-3 text-[#E69F50]" />
              <span>RESOURCES & INSIGHTS</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#0D3133] leading-[1.1] font-sans">
              Learn, Improve, And Scale Support Operations
            </h1>
            
            <p className="text-base md:text-lg text-[#73847B] font-sans leading-relaxed">
              Explore professional guides, engineering best practices, SLA frameworks, and automated ticketing strategies curated by high-performance operations leaders.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button 
                onClick={() => {
                  const el = document.getElementById("articles-grid");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="px-6 py-3.5 bg-[#0D3133] text-white hover:bg-[#164347] font-bold font-mono tracking-wider uppercase text-xs rounded-xl transition-all cursor-pointer text-center"
              >
                Browse Articles
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById("newsletter");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="px-6 py-3.5 bg-white border border-[#E2E0DC] text-[#0D3133] hover:bg-[#FAFAF9] font-bold font-mono tracking-wider uppercase text-xs rounded-xl transition-all cursor-pointer text-center"
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Premium Illustration on the Right: Interactive Knowledge Base Mockup */}
          <div className="lg:col-span-6 bg-[#0D3133] border border-[#0D3133]/20 rounded-3xl p-6 shadow-xl text-white flex flex-col justify-between h-[420px] relative overflow-hidden">
            <div className="absolute inset-0 realtix-grid-texture-dark opacity-10 select-none" />
            
            {/* Header Telemetry */}
            <div className="flex justify-between items-center border-b border-white/10 pb-3 relative z-10 select-none">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E69F50] animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-300">REALTIX KNOWLEDGE PARSER</span>
              </div>
              <span className="text-[9px] font-mono bg-white/10 text-[#E69F50] px-2 py-0.5 rounded font-bold">NODE: ONLINE</span>
            </div>

            {/* Interactive searching representation */}
            <div className="flex-1 py-4 flex flex-col justify-center space-y-4 relative z-10 text-left">
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">SIMULATED CUSTOMER SEARCH PAYLOAD</span>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-3">
                  <Search className="w-4 h-4 text-[#E69F50]" />
                  <input
                    type="text"
                    value={simQuery}
                    onChange={(e) => {
                      setSimQuery(e.target.value);
                      if (simStatus === "found") setSimStatus("idle");
                    }}
                    placeholder="Type search terms..."
                    className="bg-transparent border-none text-xs text-white focus:outline-none flex-1 font-mono"
                  />
                  {simStatus === "found" && (
                    <button 
                      onClick={resetSimulator}
                      className="text-[9px] font-mono hover:text-[#E69F50] text-[#73847B] underline uppercase cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Line or Idle view */}
              <div className="space-y-2">
                {simStatus === "idle" && (
                  <div className="py-4 text-center select-none text-slate-400 space-y-2">
                    <p className="text-xs">Adjust lookup terms or initiate diagnostic matching instantly.</p>
                    <button
                      onClick={runLiveSimulator}
                      className="px-4 py-1.5 bg-[#E69F50] hover:bg-[#d48c3b] text-[#0D3133] hover:text-black text-[10px] font-bold font-mono rounded-lg transition-all cursor-pointer uppercase"
                    >
                      Run Index Verification ➔
                    </button>
                  </div>
                )}

                {simStatus === "searching" && (
                  <div className="space-y-2 py-2 text-left">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-300">
                      <span>Index Scan Progress</span>
                      <span>{simProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#E69F50] transition-all duration-100" style={{ width: `${simProgress}%` }} />
                    </div>
                    <span className="text-[9px] font-mono text-[#E69F50] block animate-pulse">✦ Indexing local archives & historical schemas...</span>
                  </div>
                )}

                {simStatus === "found" && (
                  <div className="space-y-2 py-1 text-left animate-fade-in">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1">
                      <span>✓ 1 EXACT HANDBOOK MATCH DEPLOYED</span>
                      <span className="text-emerald-400 font-bold">MATCH CONFIDENCE 99.4%</span>
                    </div>
                    <div className="p-3 bg-white/5 border border-[#E69F50]/30 rounded-xl space-y-1">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#E69F50] font-mono">
                        <FileText className="w-3.5 h-3.5" />
                        <span>SLA Policy Blueprint v2.1.md</span>
                      </div>
                      <p className="text-[10px] text-zinc-300 leading-normal font-sans">
                        Contains target alert parameters, severity levels, priority templates, and auto-triage dispatch guidelines. Billed for standard enterprise networks.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Simulated stats bar */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-[10px] font-mono text-zinc-400 relative z-10 select-none">
              <div>
                <span className="text-white font-bold block">24ms</span>
                <span>Lookup Latency</span>
              </div>
              <div>
                <span className="text-white font-bold block">100k+</span>
                <span>Documents Indexed</span>
              </div>
              <div>
                <span className="text-white font-bold block">SOC2</span>
                <span>Privacy Enforced</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. FEATURED ARTICLE CARD */}
      <section id="featured" className="space-y-6 text-left">
        <div className="flex justify-between items-end border-b border-[#E2E0DC] pb-4 select-none">
          <div className="space-y-1">
            <span className="text-[11px] font-mono font-bold text-[#E69F50] uppercase tracking-wider block font-sans">MUST READ PLATFORM INSIGHT</span>
            <h2 className="text-2xl font-bold font-sans tracking-tight text-[#0D3133]">Featured Editorial</h2>
          </div>
          
          {/* Comparison State Switcher */}
          <div className="flex gap-1.5 p-1 bg-[#FAFAF9] border border-[#E2E0DC] rounded-xl shrink-0">
            <button
              onClick={() => setFeaturedViewMode("standard")}
              className={`text-[10px] px-2.5 py-1.5 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                featuredViewMode === "standard" 
                  ? "bg-stone-500 text-white" 
                  : "text-zinc-500 hover:text-black"
              }`}
            >
              Manual Deflection (Classic)
            </button>
            <button
              onClick={() => setFeaturedViewMode("ai")}
              className={`text-[10px] px-2.5 py-1.5 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                featuredViewMode === "ai" 
                  ? "bg-[#0D3133] text-white" 
                  : "text-zinc-500 hover:text-black"
              }`}
            >
              AI Workflows (REALTIX)
            </button>
          </div>
        </div>

        {/* Feature Layout Block */}
        <div className="bg-white border border-[#E2E0DC] rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm relative hover:shadow-md transition-shadow">
          
          {/* Left Post Text Detail (Col-7) */}
          <div className="p-8 md:p-10 lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 font-mono text-[11px] text-[#73847B] select-none">
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-900 font-bold uppercase tracking-widest">{featuredArticle.category}</span>
                <span>•</span>
                <span>{featuredArticle.readTime}</span>
                <span>•</span>
                <span>{featuredArticle.date}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-[#0D3133] leading-tight hover:text-[#E69F50] cursor-pointer transition-colors"
                  onClick={() => setActiveReadArticle(featuredArticle)}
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
              
              <span className="text-[10px] font-mono text-[#73847B]">AUTONOMOUS CO-PILOT DRAFTS AVAILABLE</span>
            </div>
          </div>

          {/* Right Visual Comparison Block (Col-5) */}
          <div className="lg:col-span-5 bg-[#FAFAF9] border-l border-[#E2E0DC] p-8 flex flex-col justify-center space-y-4 relative overflow-hidden min-h-[300px]">
            <div className="absolute top-0 right-0 p-4 bg-dashed opacity-5 select-none pointer-events-none" />
            
            <h4 className="text-[10px] font-mono font-bold text-[#73847B] uppercase tracking-wider text-left mb-2">
              {featuredViewMode === "standard" ? "TRADITIONAL MANUAL ROUTELINE" : "REALTIX AI WORKFLOW IMPACT"}
            </h4>

            {featuredViewMode === "standard" ? (
              // Traditional Sequence list
              <div className="space-y-3.5 text-left text-xs font-mono select-none">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded bg-zinc-200 border border-zinc-300 text-zinc-600 font-bold text-[10px] flex items-center justify-center shrink-0">1</span>
                  <div>
                    <span className="font-bold text-[#0D3133] block">Payload Arrives</span>
                    <span className="text-[10px] text-[#73847B]">Manual inbox entry (Wait)</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded bg-zinc-200 border border-zinc-300 text-zinc-600 font-bold text-[10px] flex items-center justify-center shrink-0">2</span>
                  <div>
                    <span className="font-bold text-[#0D3133] block">Manual Categorize</span>
                    <span className="text-[10px] text-[#73847B]">Admin reads text (~2 hours delay)</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded bg-red-100 border border-red-200 text-red-800 font-bold text-[10px] flex items-center justify-center shrink-0">3</span>
                  <div>
                    <span className="font-bold text-red-900 block">SLA Timers Blown</span>
                    <span className="text-[10px] text-red-700 font-semibold">Priority unclassified, ticket forgotten</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-[#E2E0DC]/60 text-[10px] text-stone-500 font-sans">
                  Total average processing overhead: <strong>4.8 Hours</strong>
                </div>
              </div>
            ) : (
              // AI Accelerated Workflows
              <div className="space-y-3.5 text-left text-xs font-mono select-none">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#E69F50]/20 border border-[#E69F50]/40 text-[#E69F50] font-bold text-[10px] flex items-center justify-center shrink-0">✦</span>
                  <div>
                    <span className="font-bold text-[#0D3133] block">Inbound Ingest Buffer</span>
                    <span className="text-[10px] text-[#73847B]">Parsed & analyzed instantly (20ms)</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#0D3133]/15 border border-[#0D3133]/30 text-[#0D3133] font-bold text-[10px] flex items-center justify-center shrink-0">✓</span>
                  <div>
                    <span className="font-bold text-[#0D3133] block">Predictive Classify</span>
                    <span className="text-[10px] text-[#73847B]">Auto-tagged tags like severity and SLA rules</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0">⚡</span>
                  <div>
                    <span className="font-bold text-emerald-900 block">Immediate Auto-Draft</span>
                    <span className="text-[10px] text-emerald-700 font-semibold">Draft reply suggestions populated</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-[#E2E0DC]/60 text-[10px] text-[#0D3133] font-sans">
                  Total average processing overhead: <strong className="text-emerald-700 font-bold">14 Seconds</strong>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. SEARCH + FILTERS */}
      <section id="articles-grid" className="space-y-8 text-left scroll-mt-24">
        
        {/* Search header container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">EXPLORE RESOURCES</span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0D3133]">Insights & Guides Catalog</h2>
          </div>
          
          {/* Main Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#73847B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, keywords, workflows..."
              className="w-full text-xs p-3.5 pl-10 rounded-xl border border-[#E2E0DC] bg-white focus:outline-none focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133]"
            />
          </div>
        </div>

        {/* Category Chips Scroll Container */}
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

        {/* 4. LATEST ARTICLES GRID */}
        {filteredArticles.length === 0 ? (
          <div className="p-16 border border-dashed border-[#E2E0DC] rounded-3xl text-center space-y-4 bg-[#FAFAF9] select-none">
            <Search className="w-10 h-10 text-stone-300 mx-auto" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#0D3133]">No Articles Match Search</h4>
              <p className="text-xs text-[#73847B]">We couldn't locate any guidelines containing "{searchQuery}". Try different keywords.</p>
            </div>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-4 py-2 bg-[#0D3133] text-white text-[10px] font-mono font-bold rounded-lg uppercase cursor-pointer"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((art, idx) => (
              <div 
                key={art.id} 
                onClick={() => setActiveReadArticle(art)}
                className="group p-6 bg-white border border-[#E2E0DC] rounded-3xl flex flex-col justify-between h-full space-y-5 shadow-sm hover:border-[#0D3133] hover:-translate-y-1.5 hover:scale-[1.02] transition-all duration-200 cursor-pointer text-left"
              >
                {/* Visual Thumbnail Preview representation */}
                <div className="h-40 rounded-2xl bg-[#FAFAF9] border border-[#E2E0DC]/60 overflow-hidden flex items-center justify-center p-4 relative">
                  
                  {/* Visual: Automation block */}
                  {art.visualType === "automation" && (
                    <div className="space-y-2 w-full text-center select-none animate-pulse">
                      <Cpu className="w-8 h-8 text-[#E69F50] mx-auto" />
                      <div className="flex justify-center gap-1">
                        <span className="w-2 h-2 rounded bg-teal-800" />
                        <span className="w-2 h-2 rounded bg-amber-500" />
                        <span className="w-2 h-2 rounded bg-teal-800" />
                      </div>
                      <span className="text-[9px] font-mono text-stone-400 block uppercase">Instant Auto-Dispatcher Node</span>
                    </div>
                  )}

                  {/* Visual: Priority severity stacked */}
                  {art.visualType === "priority" && (
                    <div className="space-y-1.5 w-full text-left font-mono text-[9px] select-none">
                      <div className="p-1 px-2.5 rounded bg-red-100 text-red-800 font-bold border border-red-200 flex justify-between">
                        <span>L1 • TRANS BLOCKER</span>
                        <span>CRITICAL</span>
                      </div>
                      <div className="p-1 px-2.5 rounded bg-amber-100 text-amber-800 font-bold border border-amber-200 flex justify-between">
                        <span>L2 • LATENCY SURGE</span>
                        <span>WARNING</span>
                      </div>
                      <div className="p-1 px-2.5 rounded bg-teal-50 text-teal-800 font-bold border border-teal-100 flex justify-between">
                        <span>L3 • STYLE ADJUST</span>
                        <span>MINOR</span>
                      </div>
                    </div>
                  )}

                  {/* Visual: KB index search preview */}
                  {art.visualType === "kb" && (
                    <div className="space-y-2 w-full text-center select-none">
                      <FileText className="w-8 h-8 text-neutral-400 mx-auto" />
                      <div className="h-1.5 w-24 bg-stone-200 rounded-full mx-auto" />
                      <span className="text-[9px] font-mono text-stone-400 block uppercase font-bold">WIKI DOCUMENT DATABASES</span>
                    </div>
                  )}

                  {/* Visual representation: Productivity tickets queue load */}
                  {art.visualType === "productivity" && (
                    <div className="space-y-1.5 w-full select-none text-left">
                      <div className="flex justify-between text-[9px] font-mono font-bold text-slate-500">
                        <span>Operator Allocation Load</span>
                        <span>42% Saved</span>
                      </div>
                      <div className="h-2 w-full bg-stone-200 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-600 rounded-full w-[42%]" />
                      </div>
                      <div className="flex justify-between text-[8px] font-mono text-[#73847B]">
                        <span>Manual Queue</span>
                        <span>Auto-Draft assist</span>
                      </div>
                    </div>
                  )}

                  {/* Visual representation: SLA timers countdown */}
                  {art.visualType === "sla" && (
                    <div className="flex items-center gap-3 w-full justify-center select-none">
                      <Clock className="w-8 h-8 text-[#E69F50] animate-spin" style={{ animationDuration: '8s' }} />
                      <div className="text-left font-mono leading-none">
                        <span className="text-[14px] font-extrabold text-[#0D3133]">00:14:52</span>
                        <span className="text-[8px] text-zinc-400 block uppercase font-bold tracking-widest mt-0.5">SLA COUNTDOWN TIMELINE</span>
                      </div>
                    </div>
                  )}

                  {/* Visual representation: Analytics line graph trendlines */}
                  {art.visualType === "analytics" && (
                    <div className="space-y-2 w-full text-center select-none">
                      <Activity className="w-7 h-7 text-teal-800 mx-auto" />
                      <div className="flex justify-center gap-0.5 items-end h-8">
                        <div className="w-1.5 h-3 bg-teal-800/20" />
                        <div className="w-1.5 h-4 bg-teal-800/40" />
                        <div className="w-1.5 h-5 bg-[#E69F50]/60" />
                        <div className="w-1.5 h-8 bg-teal-800" />
                      </div>
                      <span className="text-[9px] font-mono text-[#73847B] block uppercase">Weekly average CSAT Tracker</span>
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
                  <span className="text-[#0D3133] font-bold group-hover:text-[#E69F50] group-hover:translate-x-1.5 transition-all inline-flex items-center gap-1">
                    Read More ➔
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. POPULAR TOPICS */}
      <section className="p-8 md:p-12 rounded-[40px] border border-[#E2E0DC]/60 bg-[#FAFAF9] text-left space-y-8 select-none">
        <div className="max-w-[700px] space-y-2">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">KNOWLEDGE INDEX FILTER</span>
          <h2 className="text-2xl md:text-3xl font-bold font-sans text-[#0D3133]">Popular Topics</h2>
          <p className="text-xs text-[#73847B] leading-relaxed font-sans">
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
                const el = document.getElementById("articles-grid");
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
      <section id="newsletter" className="p-8 md:p-14 bg-gradient-to-r from-[#0D3133] to-[#071E1F] rounded-[40px] text-left text-white overflow-hidden relative">
        <div className="absolute inset-0 realtix-grid-texture-dark opacity-10 select-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left newsletter text pane */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#E69F50] text-[10px] font-mono uppercase tracking-widest font-bold">
              <Mail className="w-3.5 h-3.5" />
              <span>Bi-Weekly Broadcast</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold font-sans tracking-tight">
              Stay Updated With Support Insights
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-lg">
              Receive automated classification guides, SLA template packages, incident management retrospectives, and professional training checklists direct to your inbox twice a month. Zero advertisement spam.
            </p>
          </div>

          {/* Right Newsletter Submission Form */}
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
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#E69F50] focus:border-[#E69F50]"
                  />
                  <button
                    type="submit"
                    disabled={newsletterLoading}
                    className="px-6 py-3.5 bg-[#E69F50] hover:bg-[#d48c3b] text-[#0D3133] hover:text-black font-semibold font-mono tracking-wider text-xs uppercase rounded-xl transition-all h-full shrink-0 cursor-pointer disabled:opacity-50 text-center"
                  >
                    {newsletterLoading ? "Enrolling..." : "Subscribe"}
                  </button>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono select-none">
                  <Shield className="w-3.5 h-3.5 text-[#E69F50]" />
                  <span>By enrolling, you secure instant public-facing handbook downloads</span>
                </div>
              </form>
            ) : (
              /* Success Enrollment Outcome Block */
              <div className="p-6 bg-white/5 border border-emerald-500/30 rounded-3xl space-y-4 animate-fade-in text-left">
                <div className="flex gap-3 leading-relaxed items-start">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0 select-none">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Enrollment Confirmed! Welcome aboard.</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      We sent your **SLA Quickstart Checklist Guide PDF (v2.4)** to <strong className="text-white">{newsletterEmail}</strong>. Look for sender "REALTIX Operations Team".
                    </p>
                  </div>
                </div>
                <div className="p-3 bg-[#E69F50]/10 rounded-xl border border-[#E69F50]/20 flex justify-between items-center select-none">
                  <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase">Bonus Material Ready:</span>
                  <button 
                    onClick={() => {
                      onOpenUpgradeModal && onOpenUpgradeModal();
                    }}
                    className="text-[9px] bg-[#E69F50] text-[#0D3133] hover:text-black hover:bg-[#d48c3b] font-mono px-2 py-1 font-bold rounded uppercase cursor-pointer"
                  >
                    Download Premium Checklist PDF
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="bg-gradient-to-br from-white via-white to-[#FAFAF9] border border-[#E2E0DC] p-8 md:p-14 rounded-[40px] text-center space-y-6 select-none relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-800 via-[#E69F50] to-teal-800" />
        
        <div className="max-w-2xl mx-auto space-y-5 relative z-10 text-center">
          <span className="text-[11px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">ACHIEVE EXCELLENCE</span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-[#0D3133]">
            Explore Smarter Support Strategies
          </h2>
          <p className="text-sm md:text-base text-[#73847B] max-w-md mx-auto leading-relaxed">
            Configure dynamic triggers, classify server parameters securely, and unlock immediate support productivity metrics.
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

      {/* ARTICLE READER SLIDE-OVER OVERLAY DRAWER MODAL */}
      {activeReadArticle && (
        <div className="fixed inset-0 z-50 flex justify-end p-0 md:p-4 animate-fade-in font-sans">
          {/* Gray Backdrop overlay */}
          <div 
            onClick={() => setActiveReadArticle(null)}
            className="absolute inset-0 bg-[#071E1F]/60 backdrop-blur-sm"
          />

          {/* Drawer Body panel */}
          <div className="relative w-full max-w-2xl bg-white h-full border-l border-[#E2E0DC] md:rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden z-10">
            
            {/* Drawer Top Header Block */}
            <div className="p-6 border-b border-[#E2E0DC]/60 flex items-center justify-between bg-stone-50 select-none">
              <div className="flex items-center gap-2 text-zinc-500 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded bg-[#E69F50]/15 text-amber-900 font-bold uppercase tracking-wider">{activeReadArticle.category}</span>
                <span>•</span>
                <span>{activeReadArticle.readTime}</span>
              </div>
              <button
                onClick={() => setActiveReadArticle(null)}
                className="p-1 px-3 border border-[#E2E0DC] hover:border-[#0D3133] rounded bg-white font-mono text-[10px] font-bold uppercase text-zinc-500 hover:text-black transition-colors cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            {/* Scrollable Reader Content Segment */}
            <div className="flex-1 overflow-y-auto p-8 md:p-10 text-left space-y-6">
              
              {/* Heading */}
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0D3133] leading-snug font-sans">
                {activeReadArticle.title}
              </h3>

              {/* Simulated Date block */}
              <div className="flex gap-4 items-center text-xs text-[#73847B] font-mono py-1 select-none border-b border-[#E2E0DC]/40 pb-4">
                <span>PUBLISHED: <strong>{activeReadArticle.date}</strong></span>
                <span>•</span>
                <span>AUTHOR: <strong>REALTIX Operations Team</strong></span>
              </div>

              {/* Sub paragraph summary */}
              <div className="p-4 bg-[#FAFAD9]/20 border border-yellow-200/50 rounded-xl">
                <p className="text-xs text-[#0D3133] font-sans italic leading-relaxed">
                  "Summary: {activeReadArticle.summary}"
                </p>
              </div>

              {/* Core Content Markdown-Like rendering */}
              <div className="prose prose-stone text-xs text-zinc-700 leading-relaxed font-sans space-y-4">
                {activeReadArticle.content ? (
                  activeReadArticle.content.split("\n\n").map((chunk: string, index: number) => {
                    if (chunk.trim().startsWith("#### ")) {
                      return <h4 key={index} className="text-base font-bold text-[#0D3133] pt-4 leading-snug font-sans">{chunk.replace("#### ", "")}</h4>;
                    }
                    if (chunk.trim().startsWith("##### ")) {
                      return <h5 key={index} className="text-xs font-bold text-[#E69F50] uppercase tracking-wider font-mono pt-2">{chunk.replace("##### ", "")}</h5>;
                    }
                    if (chunk.trim().startsWith("* ")) {
                      return (
                        <ul key={index} className="list-disc pl-5 space-y-1.5 pt-1 text-[11px]">
                          {chunk.split("\n").map((li, liIndex) => (
                            <li key={liIndex}>{li.replace("* ", "").replace("**", "").replace("**", "")}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={index} className="whitespace-pre-line text-xs font-medium text-stone-600 leading-relaxed">{chunk}</p>;
                  })
                ) : (
                  <p>Detailed insight document matches high-availability system specifications.</p>
                )}
              </div>

              {/* Visual callout banner inside reader advocating for Premium capability */}
              <div className="mt-8 p-6 bg-gradient-to-r from-[#0D3133] to-[#071E1F] rounded-2xl text-white space-y-4 select-none">
                <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-[#E69F50] font-bold uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
                  <span>PREMIUM CAPACITY OFFER</span>
                </div>
                <div className="space-y-1 text-left">
                  <h4 className="text-sm font-bold">Deploy Live SLA & Auto-Triage Policies</h4>
                  <p className="text-[10px] text-slate-300 leading-relaxed">
                    Unlock professional custom rules, unlimited knowledge base archives, CRM integration tunnels, and full cryptographic system auditing.
                  </p>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white/15">
                  <span className="text-[9px] font-mono text-zinc-400">Exclusive to Premium Choice</span>
                  <button 
                    onClick={() => {
                      setActiveReadArticle(null);
                      onOpenUpgradeModal && onOpenUpgradeModal();
                    }}
                    className="px-3 py-1.5 bg-[#E69F50] hover:bg-[#d48c3b] text-[#0D3133] hover:text-black font-mono text-[9px] font-bold uppercase tracking-wider rounded transition-colors cursor-pointer"
                  >
                    Unlock Live Blueprint ➔
                  </button>
                </div>
              </div>

            </div>

            {/* Bottom Actions footer bar */}
            <div className="p-6 border-t border-[#E2E0DC]/60 select-none flex justify-between bg-stone-50">
              <button
                onClick={() => setActiveReadArticle(null)}
                className="px-4 py-2 border border-[#E2E0DC] hover:border-zinc-400 text-xs text-zinc-600 hover:text-black bg-white rounded-xl transition-all cursor-pointer font-sans"
              >
                Close Document
              </button>
              <button
                onClick={() => {
                  setActiveReadArticle(null);
                  navigateTo("/signup");
                }}
                className="px-5 py-2 bg-[#0D3133] hover:bg-[#164347] text-white text-xs font-bold rounded-xl transition-all cursor-pointer font-sans"
              >
                Start Trial Account
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

// 6. DISPATCH COMMUNICATIONS POST
export const SaaSContactPage: React.FC<Pick<AdditionalPagesProps, 
  "contactFormSubmitted" | "setContactFormSubmitted" | "contactSubmitLoading" | "setContactSubmitLoading" |
  "contactName" | "setContactName" | "contactEmail" | "setContactEmail" | "contactCompany" | "setContactCompany" |
  "contactTeamSize" | "setContactTeamSize" | "contactMessage" | "setContactMessage"
> & { navigateTo?: (path: string) => void }> = ({
  contactFormSubmitted, setContactFormSubmitted,
  contactSubmitLoading, setContactSubmitLoading,
  contactName, setContactName,
  contactEmail, setContactEmail,
  contactCompany, setContactCompany,
  contactTeamSize, setContactTeamSize,
  contactMessage, setContactMessage,
  navigateTo = (p) => console.log("Redirecting to Node:", p)
}) => {
  // New local form states requested in prompt
  const [contactPhone, setContactPhone] = useState("");
  const [primaryInterest, setPrimaryInterest] = useState("Ticket Management");
  const [requestDemo, setRequestDemo] = useState(true);

  // Active FAQ accordion state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitLoading(true);
    setTimeout(() => {
      setContactSubmitLoading(false);
      setContactFormSubmitted(true);
    }, 1200);
  };

  const faqData = [
    {
      q: "How quickly can I get a demo?",
      a: "Demos are scheduled based on your timezone. Usually, an operations expert will reach out to coordinate a suitable time window within 24 hours of form submission."
    },
    {
      q: "Do you provide onboarding?",
      a: "Absolutely. We provide dedicated launch managers, structured migration templates, and comprehensive technical documentation to coordinate active transfers from legacy queues."
    },
    {
      q: "Can I contact support directly?",
      a: "SLA contract tiers have access to direct priority developer hotline lines and interactive ticketing outposts. Regular assistance and troubleshooting blueprints can be browsed through the standard support portals."
    },
    {
      q: "Can I request custom pricing?",
      a: "Yes, customized pricing can be negotiated for massive, multi-region operational centers requiring dedicated clusters, deep AI capabilities, custom API limits, and customized retention agreements."
    }
  ];

  return (
    <div className="space-y-20 animate-fade-in text-[#0D3133] pb-16 font-sans">
      
      {/* 1. STICKY HEADER (LOCAL ANCHOR BAR) */}
      <div className="sticky top-4 z-40 max-w-[1240px] mx-auto px-2 select-none">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-white/95 backdrop-blur-md border border-[#E2E0DC] rounded-2xl p-3 shadow-[0_8px_30px_rgb(13,49,51,0.05)] flex items-center justify-between gap-4 transition-all"
        >
          <div className="flex items-center gap-2 pl-2">
            <div className="w-7 h-7 rounded-lg bg-[#0D3133] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-[#E69F50]" />
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0D3133]">REALTIX</span>
              <span className="text-[10px] text-[#73847B] block leading-none font-medium">Contact Center</span>
            </div>
          </div>

          <div className="flex gap-1.5 md:gap-2">
            <button
              onClick={() => {
                const el = document.getElementById("contact-channels");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-2.5 py-1.5 text-xs text-stone-600 font-bold hover:text-[#0D3133] hover:bg-[#FAFAF9] rounded-lg transition-all cursor-pointer"
            >
              Channels
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("demo-request");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-2.5 py-1.5 text-xs text-stone-600 font-bold hover:text-[#0D3133] hover:bg-[#FAFAF9] rounded-lg transition-all cursor-pointer"
            >
              Demo Form
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("support-info");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-2.5 py-1.5 text-xs text-stone-600 font-bold hover:text-[#0D3133] hover:bg-[#FAFAF9] rounded-lg transition-all cursor-pointer"
            >
              Support Hub
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("faq-section");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-2.5 py-1.5 text-xs text-stone-600 font-bold hover:text-[#0D3133] hover:bg-[#FAFAF9] rounded-lg transition-all cursor-pointer"
            >
              FAQ
            </button>
          </div>

          <button 
            onClick={() => {
              const el = document.getElementById("demo-request");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            className="px-4 py-1.5 text-[10px] font-bold font-mono tracking-wider uppercase bg-[#0D3133] hover:bg-[#164347] text-white rounded-lg transition-all cursor-pointer shadow-sm"
          >
            Request Demo ➔
          </button>
        </motion.div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#071E1F] via-[#0D3133] to-[#164347] p-6 sm:p-8 md:p-14 shadow-xl text-left border border-white/5">
        {/* Soft mesh gradients and Blur circles overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] opacity-20 select-none pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-[#E69F50] opacity-[0.06] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-80 h-80 rounded-full bg-emerald-400 opacity-[0.05] blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6 text-white"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/15 border border-[#E69F50]/30 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest leading-none select-none">
              <Sparkles className="w-3 h-3 text-[#E69F50]" />
              <span>CONTACT US</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1] font-sans">
              Talk To The REALTIX Team
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg text-stone-300 font-sans leading-relaxed max-w-xl">
              Connect with our team for product guidance, demos, pricing questions, and support information. Let’s establish a high-availability support strategy customized to your workloads.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button 
                onClick={() => {
                  const el = document.getElementById("demo-request");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="px-6 py-3.5 bg-[#E69F50] text-[#0D3133] hover:bg-[#eeaf61] font-bold font-mono tracking-wider uppercase text-xs rounded-xl transition-all cursor-pointer text-center"
              >
                Book Demo
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById("contact-channels");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="px-6 py-3.5 bg-white/10 border border-white/25 hover:bg-white/15 text-white font-bold font-mono tracking-wider uppercase text-xs rounded-xl transition-all cursor-pointer text-center"
              >
                Contact Sales
              </button>
            </div>
          </motion.div>

          {/* Right Content: Premium Interactive Communication Illustration */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative h-[380px] lg:h-[450px] w-full flex items-center justify-center bg-white/5 border border-white/10 rounded-[32px] overflow-hidden p-6 shadow-xl backdrop-blur-sm">
              {/* Blur Circles inside Hero background */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-[#E69F50] opacity-[0.06] blur-2xl animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full bg-emerald-500 opacity-[0.06] blur-3xl animate-pulse" />
              
              <div className="relative w-full h-full flex flex-col justify-between p-4">
                
                {/* Floating Email Card */}
                <motion.div 
                  initial={{ x: -20, y: -10, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="absolute top-6 left-6 max-w-[240px] bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl shadow-lg text-left text-xs text-stone-200 select-none space-y-2 hover:border-white/30 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 justify-between">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#E69F50]" />
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-white">REALTIX Sales Inbox</span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-[10px] leading-relaxed text-zinc-300 font-sans">
                    "We need high-throughput ticketing replication with less than 20ms of routing latency..."
                  </p>
                  <span className="text-[8px] text-stone-400 block text-right font-mono font-bold leading-none">Received 2m ago</span>
                </motion.div>

                {/* Floating Calendar Widget */}
                <motion.div 
                  initial={{ x: 20, y: -10, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="absolute top-20 right-6 max-w-[200px] bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl shadow-lg text-left text-xs text-stone-200 select-none space-y-2 hover:border-white/30 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#E69F50]" />
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-white">Live Slot Booking</span>
                  </div>
                  <div className="p-2 bg-white/5 border border-white/5 rounded-xl space-y-1">
                    <div className="text-[9px] font-mono text-stone-400 uppercase font-bold text-center">TODAY, MAY 26, 2026</div>
                    <div className="text-center font-bold text-[#E69F50] text-xs font-mono">2:00 PM – 2:30 PM</div>
                  </div>
                  <span className="text-[9px] text-[#A7F3D0] block text-center font-mono leading-none font-semibold">1 slot available today</span>
                </motion.div>

                {/* Central High Resolution Analytics Widget */}
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] bg-white/15 backdrop-blur-lg border border-white/15 p-4 rounded-3xl shadow-xl space-y-3 select-none text-left"
                >
                  <div className="flex justify-between items-center text-[9px] font-mono font-bold text-stone-300">
                    <span>INCIDENT METRICS MATRIX</span>
                    <span className="text-[#E69F50]">ACTIVE NODE: LIVE</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[10px] text-stone-400 block leading-tight font-mono">Response Time</span>
                      <span className="text-sm font-bold text-white font-mono">11 mins</span>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[10px] text-stone-400 block leading-tight font-mono font-sans">Deflection</span>
                      <span className="text-sm font-bold text-[#E69F50] font-mono">82.4%</span>
                    </div>
                  </div>

                  <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2">
                    <Activity className="text-emerald-400 w-4 h-4 shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-white block">SLA Escalation Node: OK</span>
                      <span className="text-[8px] text-zinc-300 block font-mono">99.99% Core uptime enforced</span>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Chat Conversation Bubble Bottom Right */}
                <motion.div 
                  initial={{ x: 20, y: 20, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="absolute bottom-6 right-6 max-w-[220px] bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl shadow-lg text-left text-xs text-stone-200 select-none space-y-1.5 hover:border-white/30 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#E69F50]" />
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-white">Support Dispatch</span>
                  </div>
                  <p className="text-[10px] text-zinc-300 font-sans">
                    "I just received an AI draft reply and accepted it. That was incredibly fast."
                  </p>
                </motion.div>

                {/* Floating Secure Token Badge Bottom Left */}
                <motion.div 
                  initial={{ x: -20, y: 20, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                  className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2 rounded-xl shadow-lg text-left text-xs text-stone-200 select-none flex items-center gap-2 hover:border-white/30 transition-all cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[#E69F50] shrink-0" />
                  <span className="text-[9px] font-mono tracking-widest uppercase font-bold text-white">SOC-2 CERTIFIED</span>
                </motion.div>

              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. SECTION 1: CONTACT METHODS */}
      <section id="contact-channels" className="space-y-8 text-left scroll-mt-24">
        <div className="space-y-2 select-none border-b border-[#E2E0DC] pb-4">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block">COMMUNICATION ROUTING</span>
          <h2 className="text-2xl md:text-3xl font-bold font-sans text-[#0D3133]">Contact Methods</h2>
          <p className="text-sm text-[#73847B] max-w-xl">
            Choose your communication lane. All inbound signals are triaged by our high-fidelity operator dispatch matrix instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Sales",
              description: "Talk with our team about pricing and solutions.",
              icon: <Briefcase className="w-5 h-5 text-[#E69F50]" />,
              action: "sales@realtix.com",
              link: "mailto:sales@realtix.com"
            },
            {
              title: "Support",
              description: "Get help with questions and assistance.",
              icon: <Headset className="w-5 h-5 text-[#E69F50]" />,
              action: "support@realtix.com",
              link: "mailto:support@realtix.com"
            },
            {
              title: "Phone",
              description: "Speak directly with our team.",
              icon: <Phone className="w-5 h-5 text-[#E69F50]" />,
              action: "+1 (800) 123-4567",
              link: "tel:+18001234567"
            },
            {
              title: "Office Hours",
              description: "Available Monday–Friday",
              icon: <Clock className="w-5 h-5 text-[#E69F50]" />,
              action: "9:00 AM – 6:00 PM",
              link: ""
            }
          ].map((card, idx) => (
            <motion.div
              layout
              key={idx}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="p-6 bg-white/70 backdrop-blur-md border border-[#E2E0DC] rounded-[20px] flex flex-col justify-between h-56 hover:border-[#0D3133]/40 hover:shadow-[0_8px_30px_rgb(13,49,51,0.04)] text-left group transition-all"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAFAF9] border border-[#E2E0DC] flex items-center justify-center group-hover:bg-[#0D3133] group-hover:text-white transition-colors">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#0D3133] font-sans">{card.title}</h3>
                  <p className="text-xs text-[#73847B] leading-relaxed">{card.description}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E0DC]/40 text-xs font-mono select-all text-left">
                {card.link ? (
                  <a href={card.link} className="text-[#0D3133] hover:text-[#E69F50] font-bold inline-flex items-center gap-1">
                    {card.action} ➔
                  </a>
                ) : (
                  <span className="text-stone-500 font-semibold">{card.action}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. SECTION 2: DEMO REQUEST FORM */}
      <section id="demo-request" className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left scroll-mt-24 pt-4">
        
        {/* Left 40% Panel */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-center select-none">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">IMMEDIATE ALIGNMENT</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans tracking-tight text-[#0D3133]">
              Request A Personalized Demo
            </h2>
            <p className="text-sm sm:text-base text-[#73847B] leading-relaxed">
              Tell us about your team size, key latency challenges, and operational goals. We will customize your live sandbox to align with your targets.
            </p>
          </div>

          <div className="space-y-3.5 pt-4 border-t border-[#E2E0DC]/60">
            {[
              "Guided walkthrough",
              "Feature consultation",
              "Product recommendations",
              "Questions answered"
            ].map((bullet, idx) => (
              <div key={idx} className="flex gap-2.5 items-center text-xs font-bold text-[#0D3133] font-sans">
                <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
                  ✓
                </div>
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#FAFAF9] border border-[#E2E0DC] rounded-2xl text-[11px] text-[#73847B] leading-relaxed font-sans">
            "The customized demo saved us weeks of evaluation. Within 30 minutes, they helped us prototype a replica SLA monitor running live."
          </div>
        </div>

        {/* Right 60% Form Panel */}
        <div className="lg:col-span-7 bg-white/80 backdrop-blur-lg border border-[#E2E0DC] rounded-[24px] p-6 sm:p-8 md:p-10 shadow-[0_12px_40px_rgb(13,49,51,0.03)] hover:border-[#0D3133]/40 transition-all duration-300">
          {contactFormSubmitted ? (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-8 text-center space-y-4 animate-fade-in text-[#0D3133] select-none py-16"
            >
              <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center text-emerald-500 mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#E69F50]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold font-sans">Parameters Received</h3>
                <p className="text-xs sm:text-sm text-[#73847B] font-sans max-w-sm mx-auto leading-relaxed">
                  Your customized demo parameters have been successfully registered! An expert operator will coordinate your dashboard setup and send booking info shortly.
                </p>
              </div>
              <button 
                onClick={() => setContactFormSubmitted(false)} 
                className="px-6 py-3 bg-[#0D3133] text-white hover:bg-[#164347] transition-all text-xs font-mono font-bold uppercase rounded-xl cursor-pointer"
              >
                Send Another Parameters Broadcast
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="border-b border-[#E2E0DC]/60 pb-3 flex justify-between items-center select-none">
                <h3 className="text-lg font-bold font-sans text-[#0D3133]">SLA Demo Framework Form</h3>
                <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">SECURE TRANSMISSION</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full text-xs p-3.5 rounded-xl border border-[#E2E0DC] bg-white text-[#0D3133] focus:outline-none focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133] hover:border-zinc-400 transition-all"
                  />
                </div>
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Company Name</label>
                  <input
                    type="text"
                    value={contactCompany}
                    onChange={(e) => setContactCompany(e.target.value)}
                    placeholder="Acme Corporation"
                    className="w-full text-xs p-3.5 rounded-xl border border-[#E2E0DC] bg-white text-[#0D3133] focus:outline-none focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133] hover:border-zinc-400 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Business Email *</label>
                  <input
                    required
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full text-xs p-3.5 rounded-xl border border-[#E2E0DC] bg-white text-[#0D3133] focus:outline-none focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133] hover:border-zinc-400 transition-all"
                  />
                </div>
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Phone Number</label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full text-xs p-3.5 rounded-xl border border-[#E2E0DC] bg-white text-[#0D3133] focus:outline-none focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133] hover:border-zinc-400 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Team Size</label>
                  <select
                    value={contactTeamSize}
                    onChange={(e) => setContactTeamSize(e.target.value)}
                    className="w-full text-xs p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#0D3133] hover:border-zinc-400 transition-all font-sans"
                  >
                    <option value="1-10">1-10 Operators</option>
                    <option value="11-50">11-50 Operators</option>
                    <option value="51-200">51-200 Operators</option>
                    <option value="201+">201+ Enterprise Level</option>
                  </select>
                </div>
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Primary Interest</label>
                  <select
                    value={primaryInterest}
                    onChange={(e) => setPrimaryInterest(e.target.value)}
                    className="w-full text-xs p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#0D3133] hover:border-zinc-400 transition-all font-sans"
                  >
                    <option value="Ticket Management">Ticket Management</option>
                    <option value="AI Intelligence">AI Intelligence</option>
                    <option value="Incident Reporting">Incident Reporting</option>
                    <option value="Knowledge Center">Knowledge Center</option>
                    <option value="Analytics">Analytics</option>
                    <option value="SLA Automation">SLA Automation</option>
                  </select>
                </div>
              </div>

              {/* Message field */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Detail your system endpoints or high-priority targets..."
                  className="w-full text-xs p-3.5 rounded-xl border border-[#E2E0DC] bg-white text-[#0D3133] focus:outline-none focus:ring-1 focus:ring-[#0D3133] focus:border-[#0D3133] hover:border-zinc-400 transition-all"
                />
              </div>

              {/* Checkbox item wrapper */}
              <div className="flex items-center gap-2.5 text-left select-none pt-2">
                <input
                  type="checkbox"
                  id="requestDemo"
                  checked={requestDemo}
                  onChange={(e) => setRequestDemo(e.target.checked)}
                  className="w-4 h-4 rounded text-[#0D3133] border-[#E2E0DC] focus:ring-[#0D3133]"
                />
                <label htmlFor="requestDemo" className="text-xs text-[#0D3133] font-bold cursor-pointer font-sans">
                  Request product demo
                </label>
              </div>

              {/* Actions with supporting microtext */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4 pt-2">
                <div className="flex-1 flex flex-col items-center sm:items-start gap-1">
                  <button
                    type="submit"
                    disabled={contactSubmitLoading}
                    className="w-full h-[48px] bg-[#0D3133] hover:bg-[#164347] font-sans text-xs uppercase tracking-wider text-white font-bold rounded-xl cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center"
                  >
                    {contactSubmitLoading ? "Broadcasting..." : "Send Request"}
                  </button>
                  <span className="text-[#73847B] text-[11px] font-sans tracking-wide mt-1 block">We reply in less than 2 hours</span>
                </div>
                
                <div className="flex-1 flex flex-col items-center sm:items-start gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setRequestDemo(true);
                      const reqDemoCheckbox = document.getElementById("requestDemo") as HTMLInputElement;
                      if (reqDemoCheckbox) {
                        reqDemoCheckbox.checked = true;
                      }
                    }}
                    className="w-full h-[48px] bg-white border border-[#E2E0DC] hover:border-[#0D3133] text-[#0D3133] hover:bg-[#FAFAF9] font-sans text-xs uppercase tracking-wider font-bold rounded-xl cursor-pointer transition-all flex items-center justify-center font-sans"
                  >
                    Book Demo
                  </button>
                  <span className="text-[#73847B] text-[11px] font-sans tracking-wide mt-1 block">30-minute guided walkthrough</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 5. SECTION 3: SUPPORT INFORMATION */}
      <section id="support-info" className="space-y-8 text-left scroll-mt-24 pt-4">
        <div className="space-y-2 select-none border-b border-[#E2E0DC] pb-4">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">REFERENCE RESOURCES</span>
          <h2 className="text-2xl md:text-3xl font-bold font-sans text-[#0D3133]">Additional Information</h2>
          <p className="text-sm text-[#73847B] max-w-xl font-sans">
            Need faster assistance? Browse our instant diagnostic centers and reference guides built directly by support specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Documentation",
              description: "Implement API hooks, SDK environments, and routing configurations step-by-step.",
              icon: <FileText className="w-5 h-5 text-[#E69F50]" />
            },
            {
              title: "Knowledge Base",
              description: "Explore dozens of pre-drafted incident solutions, tier matrices, and on-call blueprints.",
              icon: <BookOpen className="w-5 h-5 text-[#E69F50]" />
            },
            {
              title: "FAQs",
              description: "Locate answers for queries regarding data migration, subscription levels, and SLAs.",
              icon: <HelpCircle className="w-5 h-5 text-[#E69F50]" />
            },
            {
              title: "Community",
              description: "Engage with global platform administrators, exchange automated filters, and compare setups.",
              icon: <Users className="w-5 h-5 text-[#E69F50]" />
            }
          ].map((card, idx) => (
            <div
              key={idx}
              className="p-6 bg-white border border-[#E2E0DC] rounded-[20px] shadow-sm flex flex-col justify-between h-56 hover:border-[#0D3133]/40 hover:-translate-y-1 transition-all text-left"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAFAF9] border border-[#E2E0DC] flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#0D3133] font-sans">{card.title}</h3>
                  <p className="text-[11px] text-[#73847B] leading-relaxed">{card.description}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E0DC]/40 text-xs font-bold font-mono tracking-widest text-[#0D3133] group cursor-pointer hover:text-[#E69F50] transition-colors select-none text-left">
                Explore ➔
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SECTION 4: FAQ */}
      <section id="faq-section" className="space-y-8 text-left max-w-4xl mx-auto scroll-mt-24 pt-4">
        <div className="text-center space-y-2 select-none border-b border-[#E2E0DC] pb-4">
          <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">FREQUENT INQUIRIES</span>
          <h2 className="text-2xl md:text-3xl font-bold font-sans text-[#0D3133]">Frequently Asked Questions</h2>
          <p className="text-sm text-[#73847B] max-w-lg mx-auto font-sans leading-relaxed">
            Get immediate alignments for general operational questions before establishing dedicated pipelines.
          </p>
        </div>

        <div className="space-y-3 pt-4">
          {faqData.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index}
                className="bg-white border border-[#E2E0DC] hover:border-stone-400 rounded-2xl overflow-hidden transition-all text-left"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full p-5 flex justify-between items-center text-left text-[#0D3133] hover:bg-[#FAFAF9] transition-colors cursor-pointer"
                >
                  <span className="text-[#0D3133] font-bold text-sm sm:text-base font-sans">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#E69F50] shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#73847B] shrink-0 ml-4" />
                  )}
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-[#E2E0DC]/40 bg-[#FAFAF9]"
                    >
                      <p className="p-5 text-xs sm:text-sm text-[#73847B] leading-relaxed font-sans">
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

      {/* 7. SECTION 5: CTA */}
      <section className="bg-gradient-to-br from-[#FAFAF9] to-white border border-[#E2E0DC] p-8 md:p-14 rounded-[40px] text-center space-y-6 select-none relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-850 via-[#E69F50] to-[#164347]" />
        <div className="absolute inset-0 bg-[radial-gradient(#0d3133_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.01] pointer-events-none" />
        
        <div className="max-w-2xl mx-auto space-y-5 relative z-10 text-center">
          <span className="text-[11px] font-mono font-bold text-[#E69F50] uppercase tracking-widest block font-sans">ESTABLISH CHANNELS TODAY</span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-[#0D3133] tracking-tight leading-tight">
            Ready To Improve Support Operations?
          </h2>
          <p className="text-sm text-[#73847B] max-w-md mx-auto leading-relaxed font-sans">
            Configure automated queues, prioritize tickets dynamically, and protect operator bandwidth safely starting now.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 pt-2">
            <button
              onClick={() => navigateTo("/signup")}
              className="px-6 py-3.5 bg-[#0D3133] hover:bg-[#164347] font-bold font-mono text-xs tracking-wider uppercase text-white rounded-xl cursor-pointer transition-colors"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("demo-request");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="px-6 py-3.5 border border-[#E2E0DC] hover:border-[#0D3133] bg-white font-bold font-mono text-xs tracking-wider uppercase text-[#0D3133] rounded-xl cursor-pointer transition-colors"
            >
              Book Demo
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

// 7. SECURED TERMINAL USER LOGIN 
export const SaaSLoginPage: React.FC<{ navigateTo: (p: string) => void }> = ({ navigateTo }) => {
  return (
    <div className="max-w-[420px] mx-auto space-y-6 py-12 animate-fade-in text-[#0D3133] font-sans">
      <div className="bg-white border border-[#E2E0DC]/60 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#0D3133] rounded-2xl flex items-center justify-center text-white font-bold font-sans text-xl mx-auto select-none">R</div>
          <h3 className="text-xl font-bold font-sans">Access Outpost Console</h3>
          <p className="text-xs text-[#73847B] font-sans">Enter credentials to access active SLA dashboards</p>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          navigateTo("/");
        }} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Operator Email Address</label>
            <input
              required
              type="email"
              placeholder="operator@realtix-foundation.net"
              className="w-full p-3 border border-[#E2E0DC] text-xs rounded-xl focus:border-[#0D3133] focus:outline-none bg-white text-[#0D3133]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold uppercase text-[#73847B] block">Terminal Security Code</label>
            <input
              required
              type="password"
              placeholder="••••••••••••"
              className="w-full p-3 border border-[#E2E0DC] text-xs rounded-xl focus:border-[#0D3133] focus:outline-none bg-white text-[#0D3133]"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#73847B] select-none pt-1 font-sans">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" className="rounded text-[#0D3133] border-[#E2E0DC]" />
              <span>Stay Authenticated</span>
            </label>
            <span className="hover:text-[#0D3133] cursor-pointer">Forgot Security Token?</span>
          </div>

          <button type="submit" className="w-full py-3 bg-[#0D3133] hover:bg-[#164347] transition-all text-xs font-mono font-bold uppercase text-white tracking-wider rounded-xl mt-2 cursor-pointer h-[44px]">
            Access Secure Console
          </button>
        </form>
      </div>

      <div className="text-center text-[11px] text-[#73847B]">
        <span>New operator node? </span>
        <span onClick={() => navigateTo("/signup")} className="text-[#0D3133] font-bold hover:underline cursor-pointer">Start Free Trial</span>
      </div>
    </div>
  );
};

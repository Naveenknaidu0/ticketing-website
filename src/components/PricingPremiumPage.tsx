import React from "react";
import { ArrowLeft, CheckCircle2, Sparkles, Shield, Cpu, HelpCircle, FileText, Settings, Award } from "lucide-react";

interface PricingPremiumPageProps {
  navigateTo: (path: string) => void;
  billingPeriod: "monthly" | "yearly";
  setBillingPeriod: (period: "monthly" | "yearly") => void;
}

export default function PricingPremiumPage({ navigateTo, billingPeriod, setBillingPeriod }: PricingPremiumPageProps) {
  const categories = [
    {
      name: "Core Ticketing",
      icon: FileText,
      description: "Robust, bidirectional multi-channel queuing indices",
      features: [
        { name: "Manual Ticket Creation", desc: "Allows operators to type, categorize, and prioritize incoming requests.", status: "included" },
        { name: "Email-to-Ticket Conversion", desc: "Instantly parse inbound support emails into structured tickets.", status: "included" },
        { name: "Portal Ticket Creation", desc: "Beautiful self-service portal filing wizard for business stakeholders.", status: "included" },
        { name: "File Attachments Support", desc: "Upload and link files (images, logs, pdfs) up to 100MB per ticket.", status: "premium-extra" },
        { name: "Operator Work Logs", desc: "Track precise working minutes and hours spent per ticket manually.", status: "included" },
      ]
    },
    {
      name: "Automation & SLA Engine",
      icon: Cpu,
      description: "Advanced service level agreements and neural multi-factor queueing",
      features: [
        { name: "Automated Ticket Assignment", desc: "Automatically assign open tickets using round-robin or load-balanced policies.", status: "included" },
        { name: "Resolution SLA Timers", desc: "Track deadlines automatically based on severity rankings (L1/L2/L3).", status: "included" },
        { name: "Multiple Tenant SLA Policies", desc: "Define tailored SLAs for different enterprise accounts, subscription tiers, or regions.", status: "premium-extra" },
        { name: "Skill-Based Routing Engine", desc: "Direct incoming tickets only to agents matching specialized skill-vectors or language capacities.", status: "premium-extra" },
        { name: "Active Escalation Triggers", desc: "Trigger warning notifications or manager alerts when timers approach 80% SLA lease.", status: "premium-extra" },
      ]
    },
    {
      name: "AI & Smart Agent Copilot",
      icon: Sparkles,
      description: "Neural summarization, classification, and copilot drafts",
      features: [
        { name: "Artificial Intelligence Engine", desc: "AI-powered ticket analysis that categorizes, labels, and routes instantly.", status: "premium-extra" },
        { name: "AI Automated Post-Mortem Summaries", desc: "Binds incident telemetry and chat streams into coherent post-mortem briefs.", status: "premium-extra" },
        { name: "One-Click AI Communication Summaries", desc: "Get readable summaries of lengthy thread chains with a single click.", status: "premium-extra" },
        { name: "Smart Auto-Drafting Suggestion", desc: "Provides high-confidence reply templates directly to support agents in the workspace.", status: "premium-extra" },
      ]
    },
    {
      name: "Knowledge & Self Service Portal",
      icon: HelpCircle,
      description: "Direct-to-answer channels that minimize operational loads",
      features: [
        { name: "Public Knowledge Base Site", desc: "Highly structured client help desk indexed perfectly for seo onboarding.", status: "premium-extra" },
        { name: "Community Peer Discussions", desc: "Collaborative forum workspace where experts and end-users self-solve.", status: "premium-extra" },
        { name: "AI Autopilot Search Assistant", desc: "Suggests relevant articles automatically inside search fields to decrease ticket submissions.", status: "premium-extra" },
      ]
    },
    {
      name: "User & System Management",
      icon: Shield,
      description: "Comprehensive security features and controls",
      features: [
        { name: "Full System Audit Trails", desc: "Cryptographic, sequential history logs tracking every system update.", status: "included" },
        { name: "Multi-factor MFA Authentication", desc: "Mandatory security layers via standard Google/Duo authentication.", status: "included" },
        { name: "Custom Identity SAML SSO", desc: "Integrate Okta, Active Directory, or Google Workspace instantly.", status: "premium-extra" },
      ]
    },
    {
      name: "Task & Reporting Analytics",
      icon: Settings,
      description: "Enterprise statistics and operations dashboards",
      features: [
        { name: "Advanced Support Metric Reports", desc: "Measure average ticket open, close, and resolution speed counters.", status: "included" },
        { name: "Incident Outpost Timelines", desc: "Design post-mortems and list incident sequences during outages.", status: "included" },
        { name: "Daily CSAT Satisfaction Surveys", desc: "Automate post-close satisfaction metrics emailed to stakeholders with dynamic filtering.", status: "premium-extra" },
        { name: "Agent Leaderboard & Workload Dashboard", desc: "Complete workload balancing charts displaying real-time agent allocations.", status: "premium-extra" },
      ]
    }
  ];

  return (
    <div className="w-full space-y-12 pb-24 animate-fade-in text-[#0D3133]">
      {/* Upper Navigation Back CTA */}
      <div className="flex justify-between items-center pb-6 border-b border-[#E2E0DC]/60">
        <button 
          onClick={() => navigateTo("/")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E2E0DC] bg-white text-sm text-[#73847B] hover:text-[#0D3133] hover:border-[#0D3133] transition-all cursor-pointer font-medium active:scale-98"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Workspace</span>
        </button>
        <span className="text-xs font-mono bg-[#E69F50]/10 border border-[#E69F50]/20 px-3 py-1 rounded text-[#E69F50] font-bold uppercase">
          ★ PREMIUM ELITE LEVEL SPECIFICATION
        </span>
      </div>

      {/* Hero Header */}
      <div className="text-left space-y-4 max-w-[800px]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest">
          <Award className="w-3.5 h-3.5" />
          <span>Enterprise Elite</span>
        </div>
        <h1 className="text-[40px] font-semibold tracking-tight text-[#0D3133] leading-tight">
          Premium Plan Features
        </h1>
        <p className="text-lg text-[#73847B] font-sans leading-relaxed">
          The ultimate support operations suit. Gain access to advanced machine learning triage, custom SLA queues, self-service knowledge base sites, SSO controls, and enterprise-grade visual analytics dashboards.
        </p>
      </div>

      {/* Quick Summary Card */}
      <div className="bg-[#0D3133] text-white rounded-2xl border border-white/10 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative overflow-hidden">
        <div className="absolute inset-0 realtix-grid-texture-dark opacity-5 pointer-events-none" />
        <div className="relative z-10">
          <span className="text-[11px] font-mono text-[#E69F50] font-bold uppercase block tracking-wider">CURRENT BILLING PERIOD</span>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-3xl font-bold text-[#E69F50]">{billingPeriod === "yearly" ? "$9/user/mo" : "$11/user/mo"}</span>
            <span className="text-[10px] text-emerald-100 bg-emerald-500/20 px-2.5 py-1 rounded border border-emerald-500/20 font-bold font-mono uppercase">
              {billingPeriod === "yearly" ? "Billed Annually" : "Billed Monthly"}
            </span>
          </div>
          <button 
            onClick={() => setBillingPeriod(billingPeriod === "yearly" ? "monthly" : "yearly")}
            className="text-xs font-mono text-slate-300 hover:text-white hover:underline mt-2 font-bold block text-left"
          >
            Switch to {billingPeriod === "yearly" ? "Monthly" : "Yearly"} (Save 30%) ➔
          </button>
        </div>
        
        <div className="md:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-start md:justify-end relative z-10">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <button
              onClick={() => navigateTo("/signup")}
              className="px-6 py-3.5 bg-[#E69F50] hover:bg-[#d58e41] text-[#0D3133] rounded-xl text-sm font-bold cursor-pointer active:scale-98 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Get Started
            </button>
            <span className="text-slate-300 text-[10px] font-mono tracking-wide">14-day free trial included</span>
          </div>
          <div className="flex flex-col items-center sm:items-start gap-1">
            <button
              onClick={() => navigateTo("/pricing/standard")}
              className="px-6 py-3.5 bg-white/10 border border-white/20 text-white hover:bg-white/15 rounded-xl text-sm font-semibold cursor-pointer active:scale-98 transition-all duration-200"
            >
              Compare Plans
            </button>
            <span className="text-slate-300 text-[10px] font-mono tracking-wide">Compare Standard details</span>
          </div>
        </div>
      </div>

      {/* Feature Lists */}
      <div className="space-y-12">
        {categories.map((cat, catIdx) => {
          const Icon = cat.icon;
          return (
            <div key={catIdx} className="bg-white border border-[#E2E0DC]/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              
              {/* Category Header */}
              <div className="bg-[#0D3133]/5 border-b border-[#E2E0DC]/60 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#E69F50]/10 text-[#E69F50] rounded-xl flex items-center justify-center border border-[#E69F50]/20">
                    <Icon className="w-5 h-5 text-[#E69F50]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#0D3133]">{cat.name}</h3>
                    <p className="text-xs text-[#73847B]">{cat.description}</p>
                  </div>
                </div>
                <div className="font-mono text-xs text-[#E69F50] bg-[#E69F50]/8 border border-[#E69F50]/15 uppercase px-2.5 py-1 rounded font-bold">
                  {cat.features.length} / {cat.features.length} ACTIVE (ALL INCLUDED)
                </div>
              </div>

              {/* Category Rows */}
              <div className="divide-y divide-[#E2E0DC]/30">
                {cat.features.map((feat, featIdx) => {
                  const isPremiumExtra = feat.status === "premium-extra";
                  return (
                    <div 
                      key={featIdx} 
                      className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-white hover:bg-slate-50/50 transition-colors"
                    >
                      <div className="md:col-span-3 space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm text-[#0D3133]">
                            {feat.name}
                          </h4>
                          {isPremiumExtra && (
                            <span className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-[#E69F50]/10 text-amber-800 border border-[#E69F50]/20 font-bold uppercase tracking-wider">
                              Premium Advance
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#73847B] max-w-[700px] leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>

                      <div className="flex md:justify-end items-center">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E69F50]/8 text-amber-800 border border-[#E69F50]/15 text-xs font-mono font-bold uppercase">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E69F50]" />
                          <span>Included</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

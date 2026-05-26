import React from "react";
import { ArrowLeft, CheckCircle2, AlertCircle, Sparkles, Shield, Cpu, HelpCircle, FileText, Settings, Rocket } from "lucide-react";

interface PricingStandardPageProps {
  navigateTo: (path: string) => void;
  billingPeriod: "monthly" | "yearly";
  setBillingPeriod: (period: "monthly" | "yearly") => void;
  onOpenUpgradeModal?: () => void;
}

export default function PricingStandardPage({ navigateTo, billingPeriod, setBillingPeriod, onOpenUpgradeModal }: PricingStandardPageProps) {
  const categories = [
    {
      name: "Core Ticketing",
      icon: FileText,
      description: "Foundational ticket management capabilities for operators",
      features: [
        { name: "Manual Ticket Creation", desc: "Allows operators to type, categorize, and prioritize incoming requests.", status: "included" },
        { name: "Email-to-Ticket Conversion", desc: "Instantly parse inbound support emails into structured tickets.", status: "included" },
        { name: "Portal Ticket Creation", desc: "Beautiful self-service portal filing wizard for business stakeholders.", status: "included" },
        { name: "File Attachments Support", desc: "Upload and link files (images, logs, pdfs) up to 25MB per ticket.", status: "included" },
        { name: "Operator Work Logs", desc: "Track precise working minutes and hours spent per ticket manually.", status: "included" },
      ]
    },
    {
      name: "Automation & SLA",
      icon: Cpu,
      description: "Basic service level agreements and automated queueing",
      features: [
        { name: "Automated Ticket Assignment", desc: "Automatically assign open tickets using round-robin queuing policies.", status: "included" },
        { name: "Resolution SLA Timers", desc: "Track deadlines automatically based on severity rankings (L1/L2/L3).", status: "included" },
        { name: "Multiple SLA Policies", desc: "Define tailored SLAs for different enterprise accounts or regions.", status: "unavailable" },
        { name: "Skill-Based Routing Engine", desc: "Direct incoming tickets only to agents matching specialized skill-vectors.", status: "unavailable" },
        { name: "Escalation Triggers", desc: "Build automated warning notifications when timers approach 80% SLA lease.", status: "unavailable" },
      ]
    },
    {
      name: "Knowledge & Self Service",
      icon: HelpCircle,
      description: "Direct-to-answer channels that minimize operational loads",
      features: [
        { name: "Public Knowledge Base Site", desc: "Highly structured client help desk indexed perfectly for seo onboarding.", status: "unavailable" },
        { name: "Community Peer Discussions", desc: "Collaborative forum workspace where experts and end-users self-solve.", status: "unavailable" },
        { name: "AI Autopilot Suggestion Engine", desc: "Suggests relevant articles automatically before tickets are submitted.", status: "unavailable" },
      ]
    },
    {
      name: "User & System Management",
      icon: Shield,
      description: "Security and internal control variables",
      features: [
        { name: "Full System Audit Trails", desc: "Cryptographic, sequential history logs tracking every system update.", status: "included" },
        { name: "Multi-factor MFA authentication", desc: "Mandatory security layers via standard Google/Duo authentication.", status: "included" },
        { name: "Custom Identity SAML SSO", desc: "Integrate Okta, Active Directory, or Google Workspace instantly.", status: "unavailable" },
      ]
    },
    {
      name: "Task & Reporting",
      icon: Settings,
      description: "System evaluation modules and outcomes",
      features: [
        { name: "Basic Support Metric Reports", desc: "Measure average ticket open, close, and resolution speed counters.", status: "included" },
        { name: "Incident Outpost timelines", desc: "Design post-mortems and list incident sequences during outages.", status: "included" },
        { name: "AI Automated Post-Mortem summaries", desc: "Generate complete written reports from historical telemetry instantly.", status: "unavailable" },
        { name: "Daily CSAT satisfaction survey", desc: "Automate post-close satisfaction metrics emailed to stakeholders.", status: "unavailable" },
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
        <span className="text-xs font-mono bg-[#0D3133]/5 px-3 py-1 rounded bg-[#0D3133]/5 text-[#0D3133] font-semibold uppercase">
          STANDARD LEVEL SPECIFICATION
        </span>
      </div>

      {/* Hero Header */}
      <div className="text-left space-y-4 max-w-[800px]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-[11px] font-mono font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Detailed Specs</span>
        </div>
        <h1 className="text-[40px] font-semibold tracking-tight text-[#0D3133] leading-tight">
          Standard Plan Features
        </h1>
        <p className="text-lg text-[#73847B] font-sans leading-relaxed">
          Explore complete specification tables of available and unavailable capabilities for the Standard operational level. Ideal for small, self-directed engineering teams needing robust ticketing without AI queues.
        </p>
      </div>

      {/* Quick Summary Card */}
      <div className="bg-[#FAFAF9] rounded-2xl border border-[#E2E0DC]/60 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div>
          <span className="text-[11px] font-mono text-[#73847B] font-bold uppercase block tracking-wider">CURRENT BILLING MODE</span>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-2xl font-bold">{billingPeriod === "yearly" ? "$5/user/mo" : "$7/user/mo"}</span>
            <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100 font-bold font-mono uppercase">
              {billingPeriod === "yearly" ? "Billed Annually" : "Billed Monthly"}
            </span>
          </div>
          <button 
            onClick={() => setBillingPeriod(billingPeriod === "yearly" ? "monthly" : "yearly")}
            className="text-xs font-mono text-[#E69F50] hover:underline mt-2 font-bold block"
          >
            Switch to {billingPeriod === "yearly" ? "Monthly" : "Yearly"} (Save 30%) ➔
          </button>
        </div>
        
        <div className="md:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-start md:justify-end">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <button
              onClick={() => navigateTo("/signup")}
              className="px-6 py-3.5 bg-[#E69F50] hover:bg-[#d58e41] text-[#0D3133] rounded-xl shadow-md text-sm font-semibold cursor-pointer active:scale-98 transition-all duration-200"
            >
              Get Started
            </button>
            <span className="text-[#73847B] text-[10px] font-mono tracking-wide">14-day free trial included</span>
          </div>
          <div className="flex flex-col items-center sm:items-start gap-1">
            <button
              onClick={() => navigateTo("/pricing/premium")}
              className="px-6 py-3.5 bg-transparent border border-[#0D3133] text-[#0D3133] hover:bg-[#0D3133]/5 rounded-xl text-sm font-semibold cursor-pointer active:scale-98 transition-all duration-200"
            >
              Compare Plans
            </button>
            <span className="text-[#73847B] text-[10px] font-mono tracking-wide">Compare Premium details</span>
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
                  <div className="w-10 h-10 bg-[#0D3133] text-white rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#0D3133]">{cat.name}</h3>
                    <p className="text-xs text-[#73847B]">{cat.description}</p>
                  </div>
                </div>
                <div className="font-mono text-xs text-[#73847B] bg-[#E2E0DC]/50 uppercase px-2 py-1 rounded">
                  {cat.features.filter(f => f.status === "included").length} / {cat.features.length} ACTIVE
                </div>
              </div>

              {/* Category Rows */}
              <div className="divide-y divide-[#E2E0DC]/30">
                {cat.features.map((feat, featIdx) => {
                  const isIncluded = feat.status === "included";
                  return (
                    <div 
                      key={featIdx} 
                      onClick={() => !isIncluded && onOpenUpgradeModal && onOpenUpgradeModal()}
                      className={`p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-center transition-all ${
                        isIncluded ? "opacity-100 bg-white" : "hover:bg-[#E69F50]/5 cursor-pointer bg-[#FAFAF9]"
                      }`}
                    >
                      <div className="md:col-span-3 space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-semibold text-sm ${isIncluded ? "text-[#0D3133]" : "text-[#73847B] line-through"}`}>
                            {feat.name}
                          </h4>
                          {!isIncluded && (
                            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 border border-amber-500/10 font-bold uppercase">
                              Upgrade Required
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#73847B] max-w-[700px] leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>

                      <div className="flex md:justify-end items-center">
                        {isIncluded ? (
                          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100 text-xs font-mono font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Included</span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200 text-xs font-mono font-semibold">
                            <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
                            <span>Premium Only</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>

      {/* CTA Bottom Callout banner */}
      <div className="p-8 bg-[#0D3133] text-white rounded-3xl relative overflow-hidden text-center space-y-6">
        <div className="absolute inset-0 realtix-grid-texture-dark opacity-10 pointer-events-none" />
        <div className="max-w-[600px] mx-auto space-y-4">
          <span className="text-xs font-mono text-[#E69F50] uppercase tracking-widest font-bold">14-DAY RISK CUSTOM TRIAL</span>
          <h3 className="text-2xl font-semibold tracking-tight leading-tight">Start Optimizing Your Customer Care Loops Today</h3>
          <p className="text-sm text-slate-300">
            Spin up a secure container and link test databases for 14 days with no billing constraints. Experience REALTIX live.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={() => navigateTo("/signup")}
              className="px-6 py-3 bg-[#E69F50] hover:bg-[#d58e41] text-[#0D3133] font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer active:scale-98 transition-all"
            >
              Get Started Free Trial
            </button>
            <button 
              onClick={() => navigateTo("/")}
              className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer active:scale-98 transition-all"
            >
              Back to Home page
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

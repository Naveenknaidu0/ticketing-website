import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, Search, ArrowRight, Sparkles, AlertCircle, MessageSquare, 
  Users, CheckCircle2, Shield, Laptop, Network, Key, Mail, Database, 
  ChevronRight, HelpCircle, Star, ThumbsUp, Eye, FileText, Send, 
  Cpu, Bell, ArrowRightLeft, Compass, Bookmark, ShieldCheck, Zap
} from "lucide-react";

// --- TYPES & INTERFACES ---
interface HelpArticle {
  id: string;
  title: string;
  category: string;
  views: number;
  likes: number;
  readTime: string;
  body: string;
  tags: string[];
}

interface ForumTopic {
  id: string;
  title: string;
  category: string;
  author: string;
  avatar: string;
  replies: number;
  solved: boolean;
  timeAgo: string;
  snippet: string;
}

export const KnowledgeCenterDetail: React.FC<{ navigateTo: (path: string) => void }> = ({ navigateTo }) => {
  // --- STATE FOR INTERACTIVE SEARCH ARCHITECT ---
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("ALL");
  const [selectedArticle, setSelectedArticle] = useState<HelpArticle | null>(null);

  // --- MOCK INTERACTIVE DATABASE ---
  const helpArticles: HelpArticle[] = [
    {
      id: "ART-101",
      title: "Okta SAML 2.0 Integration & Autolaunch Setup",
      category: "Account Support",
      views: 1845,
      likes: 142,
      readTime: "6 min read",
      tags: ["SSO", "SAML", "Okta", "Credentials"],
      body: "To connect Okta SAML with your REALTIX outpost: 1. Navigate to the Admin console, 2. Open ID Identity Providers, 3. Input Single Sign-On URL under Identity Provider Metadata, 4. Map 'email' and 'uid' browser request parameters safely to configure auto-provisioning workflows.",
    },
    {
      id: "ART-102",
      title: "Reset Master Password Offline Backup recovery",
      category: "Account Support",
      views: 1210,
      likes: 98,
      readTime: "4 min read",
      tags: ["Account Recovery", "Password Reset", "MFA"],
      body: "If your administrative account is locked, locate your offline master recovery token printed during setup. Issue terminal command: 'realtix-auth --reset --token [RECOVERY_TOKEN]' to override active security boundaries safely without remote connection requirements.",
    },
    {
      id: "ART-201",
      title: "VPN WireGuard Gateway Handshake & Configuration",
      category: "Network Support",
      views: 2950,
      likes: 210,
      readTime: "8 min read",
      tags: ["VPN Setup", "WireGuard", "Subnet", "Gateway"],
      body: "Enforce continuous tunnels for remote developers. Ensure your WireGuard client config includes correct peer endpoints. Run 'wg-quick up realtix-tunnel' and confirm internal health checks return 204 status headers.",
    },
    {
      id: "ART-202",
      title: "Resolving Latency Spikes on Region-West Hubs",
      category: "Network Support",
      views: 890,
      likes: 67,
      readTime: "5 min read",
      tags: ["Latency", "Network", "Region-West"],
      body: "If region subnet routers register latency exceeding 120ms, verify your VPC routing tables. High connection cycles can trigger firewall throttling loops on shared endpoints.",
    },
    {
      id: "ART-301",
      title: "Email Troubleshooting & SendGrid SMTP Validation",
      category: "Email Services",
      views: 1480,
      likes: 115,
      readTime: "5 min read",
      tags: ["Email Troubleshooting", "SMTP", "SendGrid", "DNS"],
      body: "When transaction emails fail to route: verify active DNS SPF/DKIM tags. In the SMTP diagnostic console, confirm connection requests do not return 421 authentication timeouts.",
    },
    {
      id: "ART-401",
      title: "Enterprise Multi-factor Auth (MFA) Enforcement",
      category: "Security",
      views: 1670,
      likes: 154,
      readTime: "7 min read",
      tags: ["Security", "MFA", "Okta", "Policies"],
      body: "Configure active tenant domains to restrict plain text validation logins. Enterprise accounts should bind authentication assertions directly with WebAuthn hardware keys.",
    },
    {
      id: "ART-501",
      title: "Kubernetes Node Pool Memory Leak Mitigation",
      category: "Infrastructure",
      views: 2150,
      likes: 189,
      readTime: "10 min read",
      tags: ["Device Configuration", "K8s", "Infrastructure", "Memory"],
      body: "In high-throughput microservices, stale container references can trigger out-of-memory container crashes. Add robust threshold limits to your yaml config scripts to auto-recycle leaking nodes.",
    },
    {
      id: "ART-601",
      title: "Filing Manual Software Entitlement Tokens",
      category: "Software Requests",
      views: 740,
      likes: 45,
      readTime: "3 min read",
      tags: ["License", "Software Requests", "Tokens"],
      body: "New software utility requests require approval. Complete the digital requisition card in your self-service dashboard to instantly dispatch entitlement license keys.",
    }
  ];

  // --- MOCK FORUM TOPICS ---
  const [forumTopics, setForumTopics] = useState<ForumTopic[]>([
    {
      id: "FRM-819",
      title: "Outlook email issue with SMTP port 587 timeouts",
      category: "Email Services",
      author: "David Vance",
      avatar: "DV",
      replies: 14,
      solved: true,
      timeAgo: "2 hours ago",
      snippet: "Our corporate Outlook profiles failed to authenticate dynamic SMTP handshakes. Solved by replacing outdated TLS 1.0 protocols with strict TLS 1.2 on port 587 rulesets."
    },
    {
      id: "FRM-711",
      title: "VPN setup discussion: WireGuard client routing loops",
      category: "Network Support",
      author: "Priya Roy",
      avatar: "PR",
      replies: 28,
      solved: false,
      timeAgo: "4 hours ago",
      snippet: "When clients launch the VPN, their local subnet connections resolve into recursion buffers. Anyone configured split-tunneling successfully in heterogeneous environments?"
    },
    {
      id: "FRM-605",
      title: "Account access help with SAML response format",
      category: "Account Support",
      author: "Marcus Stark",
      avatar: "MS",
      replies: 8,
      solved: true,
      timeAgo: "1 day ago",
      snippet: "Our SAML assertions had empty assertion-consumer-service-URL attributes. Simply updated our credentials issuer template matching REALTIX expectations."
    }
  ]);

  // Forum Upvoting Tracker
  const [topicVotes, setTopicVotes] = useState<Record<string, number>>({
    "FRM-819": 11,
    "FRM-711": 24,
    "FRM-605": 7
  });

  const handleVote = (topicId: string) => {
    setTopicVotes(prev => ({
      ...prev,
      [topicId]: prev[topicId] + 1
    }));
  };

  // --- DYNAMIC AI FLOATING TOASTS ON CONTINUOUS SEQUENTIALLY LOOP ---
  const [currentToast, setCurrentToast] = useState<string>("AI Recommendation Generated: 'Okta SAML Guide' matches 94% of search criteria");
  const toastOptions = [
    "AI Recommendation Generated: 'Okta SAML Guide' matches 94% of search query",
    "Knowledge Match Found: VPN Outpost configs successfully updated",
    "Suggested Article Ready: Kubernetes load limit scripts parsed cleanly",
    "Smart Resolution: Password Reset flow matched to automated recovery terminal docs"
  ];
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % toastOptions.length;
      setCurrentToast(toastOptions[index]);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // --- INTERACTIVE DIAGNOSTICS WIZARD (SELF-SERVICE OUTPOST) ---
  const [wizardStep, setWizardStep] = useState<number>(0);
  const [wizardAnswers, setWizardAnswers] = useState<Record<string, string>>({});
  const [suggestedWizardDoc, setSuggestedWizardDoc] = useState<HelpArticle | null>(null);

  const resetWizard = () => {
    setWizardStep(0);
    setWizardAnswers({});
    setSuggestedWizardDoc(null);
  };

  const handleWizardChoice = (key: string, value: string) => {
    const nextAnswers = { ...wizardAnswers, [key]: value };
    setWizardAnswers(nextAnswers);

    if (wizardStep === 0) {
      setWizardStep(1);
    } else if (wizardStep === 1) {
      // Evaluate outcome based on answers
      if (nextAnswers["category"] === "Auth" && nextAnswers["symptom"] === "Lock") {
        setSuggestedWizardDoc(helpArticles.find(a => a.id === "ART-102") || null);
      } else if (nextAnswers["category"] === "Auth" && nextAnswers["symptom"] === "SSO") {
        setSuggestedWizardDoc(helpArticles.find(a => a.id === "ART-101") || null);
      } else if (nextAnswers["category"] === "Net") {
        setSuggestedWizardDoc(helpArticles.find(a => a.id === "ART-201") || null);
      } else if (nextAnswers["category"] === "Mail") {
        setSuggestedWizardDoc(helpArticles.find(a => a.id === "ART-301") || null);
      } else {
        setSuggestedWizardDoc(helpArticles.find(a => a.id === "ART-501") || null);
      }
      setWizardStep(2);
    }
  };

  // --- SELECTION CATEGORIES DATA ---
  const categoriesList = [
    { title: "Account Support", desc: "Single sign-on tokens, recovery hashes, multi-factor keys, and seat allowances.", icon: Key, color: "text-[#E69F50] bg-[#E69F50]/10 border-[#E69F50]/20" },
    { title: "Network Support", desc: "WireGuard configs, transit gateway routes, VPC peering limits, and DNS clusters.", icon: Network, color: "text-blue-600 bg-blue-50 border-blue-100" },
    { title: "Email Services", desc: "SMTP protocol parameters, SPF configurations, SendGrid logs, and forward webhooks.", icon: Mail, color: "text-[#0D3133] bg-[#0D3133]/5 border-[#0D3133]/10" },
    { title: "Security", desc: "Cryptographic credentials checks, SAML profiles mapping, data vault, and audit rules.", icon: Shield, color: "text-red-500 bg-red-50 border-red-100" },
    { title: "Infrastructure", desc: "Kubernetes namespaces scheduler configs, replication indexes, container load limits.", icon: Database, color: "text-teal-600 bg-teal-50 border-teal-100" },
    { title: "Software Requests", desc: "Licensing tokens provisioning checklists and manual software download parameters.", icon: Laptop, color: "text-indigo-600 bg-indigo-50 border-indigo-100" }
  ];

  // Filter articles based on query text & active tags
  const filteredArticles = helpArticles.filter(art => {
    // Category filter
    if (activeCategoryFilter !== "ALL" && art.category !== activeCategoryFilter) {
      return false;
    }
    // Search query query
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      art.title.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q) ||
      art.body.toLowerCase().includes(q) ||
      art.tags.some(t => t.toLowerCase().includes(q))
    );
  });

  // Suggested search query fast-apply triggers
  const suggestedSearchPills = [
    "Password Reset",
    "VPN Setup",
    "Email Troubleshooting",
    "Account Recovery",
    "Device Configuration"
  ];

  // FAQ Expanded State manager
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const faqs = [
    {
      q: "Can elements inside the library be structured into categories?",
      a: "Yes. Our Knowledge Center enables nested visual indexing. Categorize support documents by network subnets, user categories, regional hubs, or compliance targets to ensure rapid, intuitive manual operations."
    },
    {
      q: "Can clients discover information in real-time while drafting support tickets?",
      a: "Absolutely. As a user types their support submission inside our Ticket Console, real-time AI agents process active content tags and recommend helpful articles instantly, preventing redundant tickets before creation."
    },
    {
      q: "Do community discussions exist alongside written manuals?",
      a: "Yes. peer-to-peer forums are deeply integrated with the knowledge base. Frequently solved community answers are elevated into primary help documents with simple, verified moderator reviews."
    },
    {
      q: "Can AI dynamically compile content recommendations for developers?",
      a: "Indeed. The self-service ecosystem evaluates agent logs and support metrics to map, recommend, and draft missing manuals automatically based on trending operational outages."
    }
  ];

  return (
    <div className="realtix-bg-system-polished text-[#0D3133]">
      
      {/* ==========================================
          HERO SECTION WITH PREMIUM WEB MESH PORTALS
          ========================================== */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-28 border-b border-[#E2E0DC]/50">
        <div className="absolute inset-0 realtix-grid-texture opacity-30 pointer-events-none" />
        
        {/* Ambient background soft-lit meshes */}
        <div className="absolute top-1/4 right-[15%] w-[380px] h-[380px] rounded-full bg-[#E69F50]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[420px] h-[420px] rounded-full bg-[#0D3133]/5 blur-[150px] pointer-events-none" />

        {/* Floating Sequential AI Advice Notification */}
        <div className="max-w-7xl mx-auto px-6 mb-8 relative z-20">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentToast}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="inline-flex items-center gap-3 bg-[#0D3133] text-white px-4 py-2.5 rounded-full border border-white/10 shadow-lg text-xs font-mono font-medium max-w-full overflow-hidden"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E69F50]"></span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
              <span className="truncate">{currentToast}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 text-left">
          
          {/* Left Text Detail */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full bg-[#FAF5EE] border border-[#E69F50]/25 text-[#E69F50] text-[11px] font-mono tracking-wider uppercase font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>SELF-SERVICE PLATFORM HUB</span>
            </div>

            <div className="space-y-4">
              <h1 className="realtix-hero-heading text-[#0D3133] font-bold">
                Help Users Find Answers Faster
              </h1>
              <p className="realtix-body text-base max-w-[480px]">
                Reduce repetitive support requests through highly searchable articles, shared community discussions, and automated AI recommends built on your SRE logs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a 
                href="#interactive-search-console"
                className="realtix-btn-primary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                <span>Instantly Search Catalog</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </a>
              <button 
                onClick={() => navigateTo("/contact")}
                className="realtix-btn-secondary flex items-center justify-center gap-2 font-semibold h-[52px]"
              >
                <span>Book Live Demo</span>
              </button>
            </div>

            <div className="flex items-center gap-3 pt-2 text-[11px] font-mono text-[#73847B]">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Syncs natively with your Google Drive & local Markdown folders.</span>
            </div>
          </div>

          {/* Right Console Feature Preview (Support Portal Glass Mockup) */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 backdrop-blur-xl rounded-[24px] border border-[#E2E0DC] shadow-[0_22px_60px_rgba(13,49,51,0.06)] p-6 md:p-8 space-y-6 relative overflow-hidden">
              
              <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-mono uppercase font-bold text-[#73847B]">DEMO SUPPORT ENVIRONMENT</span>
                </div>
                <span className="text-[10px] font-mono text-[#E69F50] bg-orange-50 px-2 py-0.5 rounded font-bold border border-orange-100">AI ACTIVE</span>
              </div>

              {/* Portal Header Visual */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#0D3133]">Welcome to Help Hub</h3>
                <p className="text-xs text-[#73847B]">Find peer-reviewed runbooks, system instructions, or search help articles below.</p>
              </div>

              {/* Mock Search input widget with simulated tags */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input 
                  type="text" 
                  disabled
                  placeholder="Password Recovery..." 
                  className="w-full bg-[#FAFAF9] border border-[#E2E0DC] py-3 pl-10 pr-4 rounded-xl text-xs text-[#0D3133]"
                />
                <button className="absolute right-2 top-1.5 bottom-1.5 px-3 bg-[#0D3133] hover:bg-[#0D3133]/90 text-white text-[10px] rounded-lg font-mono font-bold" disabled>
                  SEARCH
                </button>
              </div>

              {/* Demo Portal Category & Suggested visual indicators */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-[#FAFAF9] border border-stone-100 rounded-xl text-left">
                  <Key className="w-4 h-4 text-[#E69F50] mb-1.5" />
                  <span className="text-[11px] font-bold block text-[#0D3133]">SSO Guides</span>
                  <span className="text-[9px] text-[#73847B] font-mono">18 articles</span>
                </div>
                <div className="p-3 bg-[#FAFAF9] border border-stone-100 rounded-xl text-left">
                  <Network className="w-4 h-4 text-blue-500 mb-1.5" />
                  <span className="text-[11px] font-bold block text-[#0D3133]">VPN Routes</span>
                  <span className="text-[9px] text-[#73847B] font-mono">24 articles</span>
                </div>
                <div className="p-3 bg-[#FAFAF9] border border-stone-100 rounded-xl text-left">
                  <Mail className="w-4 h-4 text-[#0D3133] mb-1.5" />
                  <span className="text-[11px] font-bold block text-[#0D3133]">SMTP Server</span>
                  <span className="text-[9px] text-[#73847B] font-mono">11 articles</span>
                </div>
              </div>

              {/* Suggested Resolution Box */}
              <div className="p-4 bg-emerald-50/50 border border-emerald-500/10 rounded-2xl text-left space-y-2">
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <Sparkles className="w-3.5 h-3.5 fill-emerald-600" />
                  <span className="text-[10px] font-mono font-bold uppercase">AI TOP RECOMMENDED RESOLUTION</span>
                </div>
                <p className="text-xs font-semibold text-[#0D3133]">Automatic MFA hardware authentication pairing configuration</p>
                <div className="flex items-center justify-between text-[10px] text-[#73847B]">
                  <span>1.4k views • Solved 98 out of 100 times</span>
                  <span className="text-[#0D3133] hover:underline font-semibold cursor-pointer">Read Guide ↗</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 1: SEARCH EXPERIENCE (INTERACTIVE CATALOG)
          ========================================== */}
      <section id="interactive-search-console" className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50 scroll-mt-24">
        
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">CATALOG QUERY STATION</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Find Answers Instantly</h2>
          <p className="realtix-body">Allow users to search and discover matching support content quickly. Type terms or click suggestion pills to test searches.</p>
        </div>

        {/* Dynamic Interactive Portal UI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Live Search inputs & articles result lists */}
          <div className="lg:col-span-8 bg-white p-6 md:p-8 rounded-3xl border border-[#E2E0DC] shadow-sm space-y-6">
            
            {/* Real Search bar field */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search for help articles (e.g. Okta, Reset, VPN)..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedArticle(null); // Clear active article on re-type
                  }}
                  className="w-full bg-[#FAFAF9] border border-[#E2E0DC] focus:border-[#E69F50] focus:ring-1 focus:ring-[#E69F50] py-4 pl-12 pr-10 rounded-2xl text-xs text-[#0D3133] font-medium outline-none transition-all"
                />
                {searchQuery && (
                  <button 
                    onClick={() => { setSearchQuery(""); setSelectedArticle(null); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600 font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Suggestion Quick Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase mr-1">Predefined queries:</span>
                {suggestedSearchPills.map((pill) => (
                  <button
                    key={pill}
                    onClick={() => {
                      setSearchQuery(pill);
                      setSelectedArticle(null);
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-bold border transition-all cursor-pointer ${
                      searchQuery.toLowerCase() === pill.toLowerCase()
                        ? "bg-[#0D3133] text-white border-[#0D3133]"
                        : "bg-stone-50 hover:bg-[#FAFAF9] text-[#0D3133] border-[#E2E0DC]/70"
                    }`}
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </div>

            {/* Displaying Live filtered output results */}
            <div className="space-y-4 pt-4 border-t border-[#E2E0DC]/40">
              <div className="flex justify-between items-center text-xs font-mono font-bold text-[#73847B]">
                <span>MATCHING ARTICLES ({filteredArticles.length})</span>
                {activeCategoryFilter !== "ALL" && (
                  <button 
                    onClick={() => setActiveCategoryFilter("ALL")}
                    className="text-[#E69F50] hover:underline"
                  >
                    Clear Filter ({activeCategoryFilter})
                  </button>
                )}
              </div>

              {filteredArticles.length === 0 ? (
                <div className="p-8 text-center bg-[#FAFAF9] border border-dashed rounded-2xl space-y-2">
                  <AlertCircle className="w-8 h-8 text-[#E69F50] mx-auto" />
                  <h4 className="text-sm font-bold text-[#0D3133]">No matching articles found</h4>
                  <p className="text-xs text-[#73847B] max-w-sm mx-auto">Try typing another query such as 'Okta', 'VPN', 'Email', or select another predefined pill query above.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredArticles.map((art) => {
                    const isFocus = selectedArticle?.id === art.id;
                    return (
                      <div 
                        key={art.id}
                        onClick={() => setSelectedArticle(art)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer text-left flex flex-col justify-between ${
                          isFocus 
                            ? "bg-[#0D3133]/5 border-[#E69F50] shadow-md scale-[1.01]" 
                            : "bg-[#FAFAF9] hover:bg-white hover:border-zinc-300 border-[#E2E0DC]/70"
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-[10px] font-mono">
                            <span className="text-[#E69F50] font-bold">{art.category}</span>
                            <span className="text-zinc-400">{art.readTime}</span>
                          </div>
                          <h4 className="text-sm font-semibold text-[#0D3133] font-sans group-hover:text-[#E69F50]">{art.title}</h4>
                          <p className="text-[11px] leading-relaxed text-[#73847B] line-clamp-2">{art.body}</p>
                        </div>

                        <div className="pt-3 mt-3 border-t border-[#E2E0DC]/30 flex justify-between items-center text-[10px] font-mono text-[#73847B]">
                          <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{art.views}</span>
                          <span className="text-[#E69F50] font-bold">Read Detail →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

          {/* Right panel: Live Guide Viewer (Focus Pane) */}
          <div className="lg:col-span-4 bg-[#FAFAF9] p-6 rounded-3xl border border-[#E2E0DC] space-y-6 text-left relative overflow-hidden h-full">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase">LIVE SELECTION VIEWER</span>
              <h3 className="text-base font-bold text-[#0D3133]">Guide Details console</h3>
            </div>

            {selectedArticle ? (
              <div className="space-y-4 animate-fade-in text-xs font-sans">
                <div className="flex justify-between items-center text-[10px] font-mono border-b pb-2.5">
                  <span className="bg-[#0D3133] text-white px-2 py-0.5 rounded font-bold uppercase">{selectedArticle.id}</span>
                  <span className="text-emerald-600 font-bold">✔ VERIFIED GUIDE</span>
                </div>

                <h4 className="text-base font-bold text-[#0D3133] leading-tight font-sans">{selectedArticle.title}</h4>
                
                <p className="text-[#73847B] leading-relaxed text-xs">{selectedArticle.body}</p>
                
                <div className="p-3 bg-stone-50 border border-[#E2E0DC] rounded-xl font-mono text-[10px] space-y-1">
                  <div className="text-zinc-400 font-bold block uppercase border-b pb-1 mb-1">Article Index Tags</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedArticle.tags.map(t => (
                      <span key={t} className="bg-[#0D3133]/5 text-[#0D3133] px-2 py-0.5 rounded font-bold">#{t}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t flex justify-between items-center">
                  <button className="flex items-center gap-1.5 text-[#0D3133] hover:text-[#E69F50] font-bold font-mono">
                    <ThumbsUp className="w-4 h-4" />
                    <span>Helpful ({selectedArticle.likes})</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#73847B]">Views: {selectedArticle.views}</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center text-[#73847B] space-y-3">
                <HelpCircle className="w-10 h-10 text-stone-300" />
                <p className="text-xs max-w-[200px]">Click any article card on the left panel to display full step-by-step instructions.</p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 2: KNOWLEDGE CATEGORIES
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">SEGMENTATION SCHEMA</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Organize Information Clearly</h2>
            <p className="realtix-body">Structure high-fidelity workspace content into intuitive, structured categories for developers and clients.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoriesList.map((catSpec) => {
              const IconComp = catSpec.icon;
              const matchesCount = helpArticles.filter(a => a.category === catSpec.title).length;
              const isSelectedGroup = activeCategoryFilter === catSpec.title;

              return (
                <div 
                  key={catSpec.title}
                  onClick={() => {
                    setActiveCategoryFilter(catSpec.title);
                    setSearchQuery(""); // clear search terms to show all in category
                    setSelectedArticle(null);
                    // scroll to query console smoothly
                    const el = document.getElementById("interactive-search-console");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`realtix-card border-[#E2E0DC]/80 p-6 flex flex-col justify-between h-64 transition-all relative overflow-hidden bg-white cursor-pointer group hover:-translate-y-1.5 ${
                    isSelectedGroup ? "border-[#E69F50] shadow-md ring-1 ring-[#E69F50]" : "hover:border-[#0D3133]"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${catSpec.color}`}>
                        <IconComp className="w-5 h-5 animate-pulse" />
                      </div>
                      <span className="text-[10px] font-mono text-[#73847B] font-bold">{matchesCount} guides</span>
                    </div>

                    <div className="text-left space-y-1">
                      <h4 className="text-base font-bold text-[#0D3133] group-hover:text-[#E69F50] transition-colors">{catSpec.title}</h4>
                      <p className="text-[11px] leading-relaxed text-[#73847B]">{catSpec.desc}</p>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t text-[10px] font-mono font-bold text-[#73847B] flex justify-between items-center group-hover:text-[#E69F50]">
                    <span>Filter Catalog</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 3: COMMUNITY FORUMS (PEER SUPPORT)
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">PEER ENGAGEMENT</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Enable Collaborative Support</h2>
          <p className="realtix-body">Empower users to learn, engage, and solve operational hurdles through robust modern developer discussion threads.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-[#0D3133]">
          
          {/* Left panel: Custom forum thread items */}
          <div className="lg:col-span-8 bg-white p-6 md:p-8 rounded-3xl border border-[#E2E0DC] space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">Latest Public Discussion Threads</span>
              <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 font-bold">129 Users Active</span>
            </div>

            <div className="space-y-4 font-sans text-xs">
              {forumTopics.map((topic) => (
                <div key={topic.id} className="p-5 bg-[#FAFAF9] border border-[#E2E0DC]/70 rounded-2xl space-y-4 hover:border-zinc-300 transition-colors">
                  <div className="flex justify-between items-start gap-4 flex-wrap">
                    <div className="space-y-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] bg-zinc-200/50 text-[#0D3133] px-1.5 py-0.2 rounded font-bold">{topic.id}</span>
                        <span className="text-[10px] font-mono font-semibold text-[#E69F50]">{topic.category}</span>
                      </div>
                      <h4 className="text-sm font-bold text-[#0D3133] leading-snug">{topic.title}</h4>
                    </div>

                    <div className="inline-flex items-center gap-2 select-none">
                      {topic.solved ? (
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 text-[9px] font-mono font-bold rounded">
                          ✓ SOLVED
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 text-[9px] font-mono font-bold rounded animate-pulse">
                          ● OPEN FORUM
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#73847B] font-normal">{topic.snippet}</p>

                  <div className="pt-3 border-t border-[#E2E0DC]/40 flex flex-wrap justify-between items-center gap-3 text-[10px] font-mono text-[#73847B]">
                    {/* User profile initial logo bubble details */}
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#0D3133] text-white flex items-center justify-center font-mono font-bold text-[9px]">
                        {topic.avatar}
                      </div>
                      <span>Started by <strong>{topic.author}</strong> • {topic.timeAgo}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => handleVote(topic.id)}
                        className="flex items-center gap-1 hover:text-[#E69F50]"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Upvote ({topicVotes[topic.id]})</span>
                      </button>
                      <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" />{topic.replies} responses</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Modern Community Benefits widget */}
          <div className="lg:col-span-4 bg-[#FAFAF9] p-6 rounded-3xl border border-[#E2E0DC] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase">MEMBER INVOLVEMENT</span>
                <h3 className="text-base font-bold text-[#0D3133]">Share Solutions with the community</h3>
              </div>
              <p className="text-xs text-[#73847B] leading-relaxed">
                Unlock peer collaboration. Empower developers to help write runbooks and coordinate solutions directly on your support forums.
              </p>

              {/* Verified badges */}
              <div className="space-y-3.5 pt-4 border-t text-xs">
                <div className="flex gap-3.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div className="text-left">
                    <strong className="text-xs text-[#0D3133] block">Moderator Certification</strong>
                    <span className="text-[11px] text-[#73847B]">Flagged responses undergo 1-click verification before index updates.</span>
                  </div>
                </div>
                <div className="flex gap-3.5">
                  <Zap className="w-5 h-5 text-[#E69F50] shrink-0" />
                  <div className="text-left">
                    <strong className="text-xs text-[#0D3133] block">Automated Slack Sync</strong>
                    <span className="text-[11px] text-[#73847B]">Sync community notifications immediately with internal team slack domains.</span>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => navigateTo("/contact")}
              className="w-full mt-8 py-3 bg-[#0D3133] hover:bg-[#0D3133]/90 text-white font-mono text-[11px] font-bold tracking-wider rounded-xl uppercase transition-colors"
            >
              Request Forum Token Setup
            </button>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 4: AI SUGGESTIONS SECTION
          ========================================== */}
      <section className="py-24 bg-white border-b border-[#E2E0DC]/50">
        <div className="max-w-7xl mx-auto px-6 text-left">
          
          <div className="max-w-2xl space-y-3 mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">INTELLIGENT RECOMENDERS</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Deliver Personalized Recommendations</h2>
            <p className="realtix-body">Inject neural search triggers across your websites to suggest verified help items before they hit developers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Suggested Article", title: "Configuring custom DNS SPF text credentials mapping", pct: "98% Relevance Match", tag: "Security", desc: "Prevents outgoing customer notifications from routing straight into billing spam queues." },
              { label: "Community Match", title: "Replacing TLS protocols for port 587 authentication timeouts", pct: "91% Confidence Match", tag: "Email Services", desc: "Upvoted solution answering Outlook email auth loop configurations for corporate users." },
              { label: "Recommended Resolution", title: "Flushing Postgres client pools lock queues manually", pct: "88% Solver Probability", tag: "Infrastructure", desc: "SRE scripts automatically tested and verified under heavy database outage simulation sequences." },
              { label: "Related Content", title: "WireGuard remote client routing and tunnel handshakes", pct: "84% General Relatedness", tag: "Network Support", desc: "Network support instructions describing split subnets handling parameters safely." }
            ].map((node) => (
              <div 
                key={node.title}
                className="bg-[#FAFAF9] border border-[#E2E0DC]/70 p-6 rounded-2xl flex flex-col justify-between h-80 hover:border-[#E69F50] hover:bg-white hover:shadow-md transition-all text-left"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono bg-[#E69F50]/15 text-[#E69F50] border border-[#E69F50]/20 px-2 py-0.5 rounded font-bold uppercase">{node.label}</span>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">{node.pct}</span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[9px] font-mono text-[#73847B] font-bold uppercase">{node.tag}</p>
                    <h4 className="text-xs font-bold text-[#0D3133] leading-snug">{node.title}</h4>
                    <p className="text-[11px] leading-relaxed text-[#73847B]">{node.desc}</p>
                  </div>
                </div>

                <div className="pt-3 border-t text-[10px] font-mono font-bold text-[#0D3133] flex justify-between items-center hover:text-[#E69F50] cursor-pointer">
                  <span>Open Smart Recommendation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>

          {/* AI Suggestion telemetry line */}
          <div className="mt-8 p-4 bg-orange-50/40 border border-orange-100 rounded-2xl text-xs font-sans text-stone-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#E69F50] animate-spin" />
              <span>Real-time recommendations update using continuous learning algorithms.</span>
            </div>
            <strong className="text-[10px] font-mono text-[#E69F50] uppercase">SLA COMPLIANCE RATING UP TO 99.1%</strong>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 5: SELF-SERVICE PORTAL WIZARD
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">OUTPOST SIMULATOR</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Create Better Self-Service Experiences</h2>
          <p className="realtix-body">Test-run our smart diagnostic wizard troubleshoot logs. Let the system point your developers toward the specific guide they need.</p>
        </div>

        {/* Immersive Sandbox Dashboard block */}
        <div className="bg-[#0D3133] text-white/90 rounded-[32px] p-8 md:p-12 relative overflow-hidden shadow-lg border border-white/10">
          
          {/* Subtle decoration vector meshes */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#E69F50]/10 to-transparent rounded-bl-full pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-[#FAF5EE]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 font-sans text-xs">
            
            {/* Left side: Wizard selection states */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-[#E69F50] px-3.5 py-1 rounded-full text-[10px] font-mono font-semibold">
                <Cpu className="w-4 h-4" />
                <span>INTELLIGENT TROUBLESHOOTING DEMO</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-sans text-white">Smart Solutions Finder</h3>
                <p className="text-[#73847B] max-w-lg leading-relaxed text-xs">
                  Run through the options. See how easily users locate solutions to issues (like SAML or DB connections) without drafting repetitive human queries.
                </p>
              </div>

              {/* Wizard Steps Controller */}
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                
                {/* Step 0: Category Choice */}
                {wizardStep === 0 && (
                  <div className="space-y-4 animate-fade-in">
                    <span className="text-[10px] font-mono text-zinc-400 block uppercase">Step 1: Choose Issue Area</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <button 
                        onClick={() => handleWizardChoice("category", "Auth")}
                        className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E69F50] rounded-xl text-left font-sans transition-all text-white font-semibold"
                      >
                        🔑 Account Access & Auth
                      </button>
                      <button 
                        onClick={() => handleWizardChoice("category", "Net")}
                        className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E69F50] rounded-xl text-left font-sans transition-all text-white font-semibold"
                      >
                        🌐 VPN & Connection
                      </button>
                      <button 
                        onClick={() => handleWizardChoice("category", "Mail")}
                        className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E69F50] rounded-xl text-left font-sans transition-all text-white font-semibold"
                      >
                        ✉ Email Delivery
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 1: Symptom choice based on selection */}
                {wizardStep === 1 && (
                  <div className="space-y-4 animate-fade-in">
                    <span className="text-[10px] font-mono text-zinc-400 block uppercase">Step 2: What is the primary error message?</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {wizardAnswers["category"] === "Auth" ? (
                        <>
                          <button 
                            onClick={() => handleWizardChoice("symptom", "SSO")}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-left font-sans text-white"
                          >
                            "SAML cryptographic token mismatch / Okta"
                          </button>
                          <button 
                            onClick={() => handleWizardChoice("symptom", "Lock")}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-left font-sans text-white"
                          >
                            "Owner administrator account lockout error"
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => handleWizardChoice("symptom", "Time")}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-left font-sans text-white"
                          >
                            "Gateway timeout on port protocols"
                          </button>
                          <button 
                            onClick={() => handleWizardChoice("symptom", "Slow")}
                            className="p-3 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-left font-sans text-white"
                          >
                            "Latency spikes over regional nodes"
                          </button>
                        </>
                      )}
                    </div>
                    <button 
                      onClick={resetWizard}
                      className="text-[#E69F50] hover:underline block font-mono text-[10px]"
                    >
                      ← Back to start
                    </button>
                  </div>
                )}

                {/* Step 2: Display targeted recommendation outcome */}
                {wizardStep === 2 && (
                  <div className="space-y-4 animate-fade-in">
                    <span className="text-[10px] font-mono text-emerald-400 block uppercase">✔ Recommended Resolution Identified</span>
                    
                    {suggestedWizardDoc ? (
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                        <h4 className="text-sm font-semibold text-[#E69F50]">{suggestedWizardDoc.title}</h4>
                        <p className="text-[11px] text-zinc-300 leading-relaxed font-sans">{suggestedWizardDoc.body}</p>
                        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 pt-2 border-t border-white/5">
                          <span>Target Match Category: {suggestedWizardDoc.category}</span>
                          <span className="text-white hover:underline cursor-pointer" onClick={() => setSelectedArticle(suggestedWizardDoc)}>View full guide ↗</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-zinc-300">Evaluating your responses... Sticking to master guidebooks index.</p>
                    )}

                    <div className="flex gap-4">
                      <button 
                        onClick={resetWizard}
                        className="px-4 py-2 bg-[#E69F50] text-[#0D3133] font-bold font-mono text-[10px] rounded-lg cursor-pointer"
                      >
                        Reset Troubleshooter
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Right side: Self-Service Portal Dashboard display overview */}
            <div className="lg:col-span-5 bg-white text-[#0D3133] p-6 rounded-2xl relative border">
              <span className="text-[9px] font-mono font-bold text-zinc-400 block uppercase tracking-wider mb-2.5">Mock Member Dashboard</span>
              <div className="flex items-center gap-3 border-b pb-3 mb-3.5">
                <div className="w-8 h-8 rounded-full bg-[#E69F50]/15 text-[#E69F50] flex items-center justify-center font-bold">
                  JS
                </div>
                <div className="text-left font-sans">
                  <h4 className="text-xs font-bold text-[#0D3133] leading-none">Johnathan SRE</h4>
                  <span className="text-[9px] text-[#73847B]">Verified Tenant Client • Premium Tier AAA</span>
                </div>
              </div>

              {/* Saved content and Quick action references */}
              <div className="space-y-3.5 text-left text-[11px] font-sans">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#73847B] font-bold block">SAVED MANUALS</span>
                  <div className="p-2.5 bg-[#FAFAF9] border rounded-xl flex items-center justify-between hover:border-[#E69F50] cursor-pointer">
                    <span className="font-semibold block truncate max-w-[190px]">Okta SAML 2.0 Integration & Setup Guide</span>
                    <Bookmark className="w-3.5 h-3.5 text-[#E69F50] fill-[#E69F50]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#73847B] font-bold block">QUICK ACTIONS</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="p-2 bg-stone-50 hover:bg-[#FAFAF9] border rounded-lg text-left" disabled>
                      🔑 Request MFA Key
                    </button>
                    <button className="p-2 bg-stone-50 hover:bg-[#FAFAF9] border rounded-lg text-left" disabled>
                      🌐 Test VPN Link
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t text-[10px] text-zinc-400 font-mono text-center flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>SLA active tracking session secured</span>
                </div>
              </div>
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
            <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">ROI ANALYSIS</span>
            <h2 className="realtix-section-heading text-[#0D3133]">Transform Support Operations</h2>
            <p className="realtix-body">Lower handling costs and increase developer velocity through structured organic self-service mechanics.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[#0D3133]">
            {[
              { num: "45%", title: "Reduce ticket volume", metric: "Cumulative reduction in repetitive P3/P4 software access questions.", color: "border-red-100 bg-[#FAF5EE]" },
              { num: "96%", title: "Improve user experience", metric: "Customer feedback scores indicating high satisfaction regarding instantaneous responses.", color: "border-teal-100 bg-teal-50/20" },
              { num: "3.2x", title: "Faster issue resolution", metric: "Speed multiplier relative to traditional email/ticket queuing pathways.", color: "border-emerald-100 bg-emerald-50/20" },
              { num: "78%", title: "Increase self-service adoption", metric: "Success rate of visitors locating manuals before completing ticket draft flows.", color: "border-blue-100 bg-blue-50/10" }
            ].map((card, i) => (
              <div 
                key={card.title}
                className={`p-6 md:p-8 border rounded-3xl select-none flex flex-col justify-between h-64 text-left shadow-2xs hover:shadow-sm transition-all hover:-translate-y-1 ${card.color}`}
              >
                <div className="space-y-4">
                  <span className="text-3xl md:text-4xl font-mono font-bold text-[#0D3133]">{card.num}</span>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-[#0D3133] uppercase font-mono">{card.title}</h4>
                    <p className="text-[11px] leading-relaxed text-[#73847B]">{card.metric}</p>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-zinc-400 pt-3 border-t uppercase mt-3">Target KPI Pillar 0{i + 1}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 7: FAQ (ACCORDION ACCENTS)
          ========================================== */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-left border-b border-[#E2E0DC]/50">
        
        <div className="max-w-2xl space-y-3 mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase">REALTIX HANDBOOK PROTOCOLS</span>
          <h2 className="realtix-section-heading text-[#0D3133]">Frequently Answered Questions</h2>
          <p className="realtix-body">Review common concerns regarding how the self-service knowledge base integrates with your security and ticket software.</p>
        </div>

        <div className="max-w-3xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div 
                key={index}
                className="bg-white border border-[#E2E0DC] rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-5 md:p-6 text-left flex justify-between items-center gap-4 cursor-pointer hover:bg-stone-50/50"
                >
                  <h4 className="text-xs font-bold text-[#0D3133]">{faq.q}</h4>
                  <span className="text-zinc-400 font-bold shrink-0 text-sm">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-xs text-[#73847B] leading-relaxed border-t border-stone-100 font-sans">
                        {faq.a}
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
          SECTION 8: CTA BRAND OUTPOST
          ========================================= */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <div className="bg-gradient-to-r from-[#0D3133] to-[#0A2627] text-white/90 rounded-[32px] p-8 md:p-16 relative overflow-hidden space-y-8 select-none border border-white/5">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#E69F50]/5 blur-[120px] pointer-events-none" />

          <div className="max-w-xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold tracking-[1px] text-[#E69F50] uppercase block">
              GET STARTED TODAY WITH SEAMLESS HELP INDEXING
            </span>
            <h2 className="text-3xl md:text-4xl font-[600] text-white tracking-tight font-sans leading-none">
              Build Smarter Self-Service Experiences
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed font-sans">
              Lower your support overhead, improve documentation alignment, and enable developers to solve challenges instantly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => navigateTo("/signup")}
              className="px-8 py-4 bg-[#E69F50] hover:bg-[#d68e3f] text-[#0D3133] font-mono text-xs font-bold tracking-wider rounded-xl uppercase transition-all shadow cursor-pointer"
            >
              Start Free Trial
            </button>
            <button 
              onClick={() => navigateTo("/contact")}
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold tracking-wider rounded-xl uppercase transition-all cursor-pointer border border-white/10"
            >
              Book Demo
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};

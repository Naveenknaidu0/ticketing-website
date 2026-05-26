import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import PricingStandardPage from "./components/PricingStandardPage";
import PricingPremiumPage from "./components/PricingPremiumPage";
import SignupPage from "./components/SignupPage";
import { SaaSFeaturesPage } from "./components/SaaSFeaturesPage";
import { 
  SaaSPricingPage, 
  SaaSPricingComparePage, 
  SaaSBenefitsPage, 
  SaaSBlogsPage, 
  SaaSContactPage, 
  SaaSLoginPage 
} from "./components/SaaSAdditionalPages";
import { 
  Copy, 
  Check, 
  ArrowRight, 
  Grid, 
  Layout, 
  Type, 
  MousePointer, 
  Layers, 
  Info, 
  Palette, 
  Eye, 
  Maximize2, 
  Minimize2,
  MoveRight,
  Sparkles,
  Command,
  Compass,
  FileCode,
  Sliders,
  Scaling,
  HelpCircle,
  ExternalLink,
  Smartphone,
  Tablet,
  Monitor,
  Star,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Home,
  ChevronRight,
  Lock,
  X
} from "lucide-react";

import {
  Server,
  TrendingUp,
  Rocket,
  Clock,
  Brain,
  Search,
  FileText,
  BarChart3,
  ShieldAlert,
  CheckCircle2,
  Workflow,
  Activity,
  Calendar,
  User,
  Paperclip,
  Plus,
  Send,
  Users,
  BookOpen,
  Mic,
  Award,
  Smile,
  Percent
} from "lucide-react";

// Types for our design tokens structure
interface ColorToken {
  id: string;
  name: string;
  hex: string;
  usage: string;
  variable: string;
  tailwindClass: string;
  category: "brand" | "accent" | "neutral" | "sage" | "bg";
}

interface TypographyToken {
  id: string;
  name: string;
  spec: {
    font: string;
    weight: string;
    size: string;
    lineHeight: string;
    spacing?: string;
    color: string;
    maxWidth?: string;
  };
  sample: string;
  cssClass: string;
}

export default function App() {
  // Navigation active tab for specification exploration
  const [activeTab, setActiveTab] = useState<string>("hero");
  
  // Sticky header scroll behavior tracker
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
      setShowBackToTop(window.scrollY > 300);
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Custom SPA Routing State
  const [currentPath, setCurrentPath] = useState<string>(() => {
    // Graceful fallback for SSR/dynamic hosting
    if (typeof window !== "undefined") {
      return window.location.pathname || "/";
    }
    return "/";
  });

  // Pricing Toggle Period ("monthly" | "yearly")
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly");

  // Custom Upgrade Modal State for Standard restriction triggers
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState<boolean>(false);

  // Signup Flow State Variables
  const [signupForm, setSignupForm] = useState({
    fullName: "",
    teamName: "",
    email: "",
    subdomain: "",
    agreed: false
  });
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [selectedSignupPlan, setSelectedSignupPlan] = useState<"standard" | "premium">("premium");

  // FAQ interactive states
  const [faqSearchQuery, setFaqSearchQuery] = useState("");
  const [expandedFaqIndices, setExpandedFaqIndices] = useState<Record<number, boolean>>({});

  // Contact form state variables
  const [contactName, setContactName] = useState("");
  const [contactCompany, setContactCompany] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactTeamSize, setContactTeamSize] = useState("1-10");
  const [contactMessage, setContactMessage] = useState("");
  const [contactDemoRequested, setContactDemoRequested] = useState(false);
  const [contactFormSubmitted, setContactFormSubmitted] = useState(false);
  const [contactSubmitLoading, setContactSubmitLoading] = useState(false);

  // URL location popstate syncer
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname || "/");
    };
    
    window.addEventListener("popstate", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
    };
  }, []);

  // SEO Dynamic Tab Title & Metadata Description manager
  useEffect(() => {
    if (typeof document === "undefined") return;
    let title = "REALTIX | AI Ticketing & Incident Reporting Platform";
    let desc = "Manage tickets, automate workflows, monitor incidents, and improve support operations through REALTIX.";
    
    if (currentPath.startsWith("/features")) {
      title = "REALTIX | Features & Incident Workflows";
      desc = "Explore enterprise-grade SLA automation, AI ticket triage, and live analytics designed to protect support desk productivity.";
    } else if (currentPath === "/pricing") {
      title = "Pricing Plans | REALTIX Support Platform";
      desc = "Clear, scalable support plans built for engineering-centric service teams. Try free for 14 days.";
    } else if (currentPath === "/benefits") {
      title = "Enterprise Benefits | REALTIX";
      desc = "See why modern operations teams trust REALTIX for SOC-2 compliant ticket resolution and live dashboard reporting.";
    } else if (currentPath === "/blogs") {
      title = "Operations & Support Engineering Blog | REALTIX";
      desc = "Expert guides, architecture templates, and on-call blueprints built directly by system reliability engineers.";
    } else if (currentPath === "/contact") {
      title = "Contact REALTIX Support Operations";
      desc = "Get in touch with the REALTIX engineering and operations team for service queries, SLA consultation, and sandbox setups.";
    }
    
    document.title = title;
    
    // Smoothly update document meta description tag
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", desc);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = desc;
      document.head.appendChild(meta);
    }
  }, [currentPath]);

  // Soft internal routing helper
  const navigateTo = (path: string) => {
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [typedSample, setTypedSample] = useState<string>("");
  const [gridOverlayActive, setGridOverlayActive] = useState<boolean>(false);
  const [simulatedDevice, setSimulatedDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [btnHovered, setBtnHovered] = useState<boolean>(false);

  // States for interactive numeric counters on the Homepage Hero tab
  const [openTicketsVal, setOpenTicketsVal] = useState(0);
  const [criticalIncidentsVal, setCriticalIncidentsVal] = useState(0);
  const [l1TicketsVal, setL1TicketsVal] = useState(0);
  const [slaBreachesVal, setSlaBreachesVal] = useState(0);
  const [agentWorkloadVal, setAgentWorkloadVal] = useState(0);
  const [csatScoreVal, setCsatScoreVal] = useState(0);
  const [averageResolutionVal, setAverageResolutionVal] = useState(0);

  // States for interactive numeric counters in Trusted Metrics Section
  const [metricUptime, setMetricUptime] = useState(0);
  const [metricResolution, setMetricResolution] = useState(0);
  const [metricTickets, setMetricTickets] = useState(0);
  const [metricCsat, setMetricCsat] = useState(0);
  const [metricWorkload, setMetricWorkload] = useState(0);

  // States for interactive Ticket Management Walkthrough
  const [b1Subject, setB1Subject] = useState("Database replication delay in cluster-us-east");
  const [b1Priority, setB1Priority] = useState("High");
  const [b1Category, setB1Category] = useState("Infrastructure");
  const [b1Description, setB1Description] = useState("Seeing intermittent connection timeouts over the primary SQL replication link. Latency currently exceeding 1500m.");
  const [b1AssignedAgent, setB1AssignedAgent] = useState("Marcus Vance");
  const [b1TicketsList, setB1TicketsList] = useState<Array<{ id: string; subject: string; priority: string; status: string }>>([
    { id: "T-1021", subject: "SAML SSO Auth Failure", priority: "Critical", status: "Open" },
    { id: "T-1022", subject: "Billing webhooks fail", priority: "High", status: "Assigned" }
  ]);
  const [b1SuccessMessage, setB1SuccessMessage] = useState<string | null>(null);

  const [b2ActiveStage, setb2ActiveStage] = useState<string>("In Progress");
  const [b2CustomSubject, setB2CustomSubject] = useState("Kubernetes Replication Latency: replica limits saturated on us-east namespace pool.");
  const [b2Confidence, setB2Confidence] = useState(98);
  const [b3SelectedNode, setB3SelectedNode] = useState<string>("parent");
  const [b4Filter, setB4Filter] = useState<string>("All");

  // WEEK_DATA for Incident Reporting Analytics
  const WEEK_DATA = [
    { week: "W1", count: 14, l1: 4, l2: 6, l3: 4, escalated: 6, resolutionTime: 5.1 },
    { week: "W2", count: 19, l1: 5, l2: 8, l3: 6, escalated: 8, resolutionTime: 4.8 },
    { week: "W3", count: 22, l1: 7, l2: 9, l3: 6, escalated: 11, resolutionTime: 4.5 },
    { week: "W4", count: 18, l1: 4, l2: 10, l3: 4, escalated: 7, resolutionTime: 4.3 },
    { week: "W5", count: 26, l1: 9, l2: 11, l3: 6, escalated: 14, resolutionTime: 4.2 },
    { week: "W6", count: 24, l1: 8, l2: 10, l3: 6, escalated: 12, resolutionTime: 4.2 }
  ];

  // Interactive AI Automation Showcase Section constants and states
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

    // Simulated parsing delay mimicking realistic deep learning agent tasks
    setTimeout(() => {
      setAiIsAnalyzing(false);
      // Sequentially activate dashboard indicator logs at 450ms intervals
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

  // States and constants for the Incident Reporting Analytics Section
  const [incActiveCard, setIncActiveCard] = useState<number>(0); // 0: Priority, 1: Escalation, 2: Resolution, 3: Analytics
  const [incSelectedWeek, setIncSelectedWeek] = useState<number>(5); // Default to Week 6
  const [incHoveredPriority, setIncHoveredPriority] = useState<string | null>(null);
  const [incLiveAlerts, setIncLiveAlerts] = useState<number>(4);
  const [incSelectedMetricCard, setIncSelectedMetricCard] = useState<number | null>(null);

  // Animated numbers counters state
  const [incCountCritical, setIncCountCritical] = useState<number>(0);
  const [incCountEscalated, setIncCountEscalated] = useState<number>(0);
  const [incCountResolution, setIncCountResolution] = useState<number>(0); // 42 means 4.2h
  const [incCountSla, setIncCountSla] = useState<number>(0);

  // Triggering smooth numerical counter growth transitions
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

  // States for Knowledge Center & Self-Service Portal Section
  const [kcSearchQuery, setKcSearchQuery] = useState<string>("");
  const [kcIsVoiceActive, setKcIsVoiceActive] = useState<boolean>(false);
  const [kcActiveCard, setKcActiveCard] = useState<number>(0); // 0: Articles, 1: Categories, 2: Forums, 3: AI
  const [kcSelectedCategory, setKcSelectedCategory] = useState<string>("All");
  const [kcIsSearching, setKcIsSearching] = useState<boolean>(false);
  const [kcShowAiSuggestions, setKcShowAiSuggestions] = useState<boolean>(true);
  const [kcVoiceTimerId, setKcVoiceTimerId] = useState<any>(null);

  // Simulated Voice Activation function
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

  // Helper function to build breadcrumb items dynamically based on currentPath
  const getBreadcrumbs = () => {
    const parts = currentPath.split("/").filter(p => p && p !== "home");
    const items = [{ label: "Home", path: "/" }];

    if (parts.length === 0) {
      return items;
    }

    let accumulatedPath = "";
    parts.forEach((part) => {
      accumulatedPath += `/${part}`;
      
      let label = part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, " ");
      
      if (accumulatedPath === "/features") {
        label = "Features";
      } else if (accumulatedPath === "/features/ticket-management") {
        label = "Ticket Management";
      } else if (accumulatedPath === "/features/ai-ticket-intelligence") {
        label = "AI Ticket Intelligence";
      } else if (accumulatedPath === "/features/incident-reporting") {
        label = "Incident Reporting";
      } else if (accumulatedPath === "/features/knowledge-center") {
        label = "Knowledge Center";
      } else if (accumulatedPath === "/features/dashboard-analytics") {
        label = "Dashboard Analytics";
      } else if (accumulatedPath === "/features/sla-automation") {
        label = "SLA Automation";
      } else if (accumulatedPath === "/pricing") {
        label = "Pricing";
      } else if (accumulatedPath === "/pricing/standard") {
        label = "Standard Plan";
      } else if (accumulatedPath === "/pricing/premium") {
        label = "Premium Plan";
      } else if (accumulatedPath === "/pricing/compare") {
        label = "Compare Plans";
      } else if (accumulatedPath === "/benefits") {
        label = "Benefits";
      } else if (accumulatedPath === "/blogs") {
        label = "Blogs";
      } else if (accumulatedPath === "/contact") {
        label = "Contact Us";
      } else if (accumulatedPath === "/login") {
        label = "Login";
      } else if (accumulatedPath === "/signup") {
        label = "Sign Up";
      }

      items.push({ label, path: accumulatedPath });
    });

    return items;
  };

  // States for Analytics Dashboard Section
  const [anActiveCard, setAnActiveCard] = useState<number>(0); // 0: Workload, 1: CSAT, 2: Leaderboard, 3: Operational Reporting
  const [anTickets, setAnTickets] = useState<number>(0);
  const [anResolved, setAnResolved] = useState<number>(0);
  const [anAvgRes, setAnAvgRes] = useState<number>(0);
  const [anCsat, setAnCsat] = useState<number>(0);

  // Animate counters upward on component mount
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1500; // 1.5 seconds smooth counting animation
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      setAnTickets(Math.floor(progress * 482));
      setAnResolved(Math.floor(progress * 126));
      // Format to 1 decimal place
      const avgVal = progress * 3.2;
      setAnAvgRes(Math.round(avgVal * 10) / 10);
      setAnCsat(Math.floor(progress * 92));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  useEffect(() => {
    if (activeTab === "hero") {
      setOpenTicketsVal(0);
      setCriticalIncidentsVal(0);
      setL1TicketsVal(0);
      setSlaBreachesVal(0);
      setAgentWorkloadVal(0);
      setCsatScoreVal(0);
      setAverageResolutionVal(0);
      setMetricUptime(0);
      setMetricResolution(0);
      setMetricTickets(0);
      setMetricCsat(0);
      setMetricWorkload(0);
      
      const startTime = performance.now();
      const duration = 1200; // 1.2s animate speed
      
      let animationId: number;
      const animate = (time: number) => {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = progress * (2 - progress); // outQuad cubic-bezier-like curve
        
        setOpenTicketsVal(Math.floor(ease * 482));
        setCriticalIncidentsVal(Math.floor(ease * 14));
        setL1TicketsVal(Math.floor(ease * 25));
        setSlaBreachesVal(Math.floor(ease * 7));
        setAgentWorkloadVal(Math.floor(ease * 78));
        setCsatScoreVal(Math.floor(ease * 92));
        setAverageResolutionVal(parseFloat((ease * 3.2).toFixed(1)));

        setMetricUptime(parseFloat((ease * 99.9).toFixed(1)));
        setMetricResolution(Math.floor(ease * 50));
        setMetricTickets(Math.floor(ease * 100));
        setMetricCsat(Math.floor(ease * 95));
        setMetricWorkload(Math.floor(ease * 30));
        
        if (progress < 1) {
          animationId = requestAnimationFrame(animate);
        }
      };
      animationId = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationId);
    }
  }, [activeTab]);

  // Copy helper
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Handler for creating tickets in Block 1 of Ticket Walkthrough
  const handleSubmitTicket = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!b1Subject.trim()) return;
    
    setB1SuccessMessage(`Success! Ticket created and assigned to ${b1AssignedAgent}.`);
    
    const newId = `T-${1023 + b1TicketsList.length}`;
    const newTicket = {
      id: newId,
      subject: b1Subject,
      priority: b1Priority,
      status: "Open"
    };
    
    setB1TicketsList([newTicket, ...b1TicketsList]);
    
    // Reset subject field back to default suggestion or keep it empty
    setB1Subject("");
    
    setTimeout(() => {
      setB1SuccessMessage(null);
    }, 4000);
  };

  // Color Tokens Data
  const colorTokens: ColorToken[] = [
    {
      id: "brand-teal",
      name: "Primary Brand Teal",
      hex: "#0D3133",
      usage: "Navigation, Headlines, Footer, Dark sections, Primary text",
      variable: "var(--color-brand-teal)",
      tailwindClass: "text-brand-teal / bg-brand-teal",
      category: "brand"
    },
    {
      id: "accent-orange",
      name: "Accent Orange",
      hex: "#E69F50",
      usage: "Primary CTA, Active states, Highlights, Progress indicators, Badges (Use Sparingly: 10-15% maximum)",
      variable: "var(--color-accent-orange)",
      tailwindClass: "text-accent-orange / bg-accent-orange",
      category: "accent"
    },
    {
      id: "neutral-border",
      name: "Neutral",
      hex: "#E2E0DC",
      usage: "Borders, Dividers, Input borders, Table structures",
      variable: "var(--color-neutral-border)",
      tailwindClass: "border-neutral-border",
      category: "neutral"
    },
    {
      id: "brand-sage",
      name: "Sage",
      hex: "#73847B",
      usage: "Secondary text, Descriptions, Icon colors, Labels",
      variable: "var(--color-brand-sage)",
      tailwindClass: "text-brand-sage",
      category: "sage"
    },
    {
      id: "bg-primary",
      name: "Background Primary",
      hex: "#FFFFFF",
      usage: "Default screen container canvas",
      variable: "var(--color-bg-primary)",
      tailwindClass: "bg-white",
      category: "bg"
    },
    {
      id: "bg-secondary",
      name: "Background Secondary",
      hex: "#FAFAF9",
      usage: "Off-white blocks, feed layouts, subtle grouping cards",
      variable: "var(--color-bg-secondary)",
      tailwindClass: "bg-[#FAFAF9]",
      category: "bg"
    },
    {
      id: "bg-dark",
      name: "Background Dark",
      hex: "#071E1F",
      usage: "Deep cinematic layouts, hero sections, premium footer base",
      variable: "var(--color-bg-dark)",
      tailwindClass: "bg-[#071E1F]",
      category: "bg"
    }
  ];

  // Typography Tokens Data
  const typographyTokens: TypographyToken[] = [
    {
      id: "hero-heading",
      name: "Hero Heading",
      spec: {
        font: "Inter",
        weight: "600 (Semibold)",
        size: "56px (3.5rem)",
        lineHeight: "1.05",
        spacing: "-2% (-0.02em)",
        color: "#0D3133",
        maxWidth: "720px"
      },
      sample: "AI-driven real estate modeling built on enterprise trust.",
      cssClass: "realtix-hero-heading"
    },
    {
      id: "main-heading",
      name: "Main Heading",
      spec: {
        font: "Inter",
        weight: "600 (Semibold)",
        size: "44px (2.75rem)",
        lineHeight: "1.1",
        color: "#0D3133"
      },
      sample: "Engineering the future of smart asset transactions.",
      cssClass: "realtix-main-heading"
    },
    {
      id: "section-heading",
      name: "Section Heading",
      spec: {
        font: "Inter",
        weight: "600 (Semibold)",
        size: "36px (2.25rem)",
        lineHeight: "1.2",
        color: "#0D3133"
      },
      sample: "Designed for premium global compliance standards.",
      cssClass: "realtix-section-heading"
    },
    {
      id: "subheading",
      name: "Subheading",
      spec: {
        font: "Inter",
        weight: "500 (Medium)",
        size: "24px (1.5rem)",
        lineHeight: "1.5",
        color: "#73847B"
      },
      sample: "A quiet, highly reliable framework supporting real-world operations with extreme precision.",
      cssClass: "realtix-subheading"
    },
    {
      id: "body",
      name: "Body Text",
      spec: {
        font: "Inter",
        weight: "400 (Regular)",
        size: "16px (1rem)",
        lineHeight: "1.7",
        color: "#73847B"
      },
      sample: "Leverage standard high-durability modern architecture built for investment-grade real estate analytics. Every endpoint is engineered to execute transactions securely while minimizing visual clutter.",
      cssClass: "realtix-body"
    },
    {
      id: "label",
      name: "Label & Small Status",
      spec: {
        font: "Inter",
        weight: "500 (Medium)",
        size: "14px (0.875rem)",
        lineHeight: "1.4",
        color: "#0D3133"
      },
      sample: "ACTIVE SYSTEM ENGINE",
      cssClass: "realtix-label"
    }
  ];

  return (
    <div className="min-h-screen realtix-bg-system-polished text-[#0D3133] selection:bg-[#E69F50]/20 selection:text-[#0D3133] font-sans antialiased relative overflow-x-hidden">
      
      {/* Symmetrical grid layout texture on base canvas to ensure high-fidelity modern alignment */}
      <div className="absolute inset-0 realtix-grid-texture opacity-30 pointer-events-none z-0" />

      {/* Visual background Grid helper based on specs */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-300 z-50 ${gridOverlayActive ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-[1240px] mx-auto h-full px-5 md:px-20 grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-full bg-[#E69F50]/5 border-x border-[#E69F50]/10 flex items-start justify-center pt-4">
              <span className="text-[10px] font-mono text-[#E69F50] px-1 bg-white/90 rounded border border-[#E69F50]/20">Col {i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative top soft mesh background in viewport to deliver AdamsBridge look */}
      <div className="absolute top-0 left-0 right-0 h-[640px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-250px] right-[-150px] w-[500px] h-[500px] rounded-full bg-[#1F5B60]/5 blur-[120px]" />
        <div className="absolute top-[100px] left-[-200px] w-[600px] h-[600px] rounded-full bg-[#73847B]/5 blur-[150px]" />
        <div className="absolute top-[300px] right-[25%] w-[400px] h-[400px] rounded-full bg-[#E69F50]/3 blur-[140px]" />
      </div>

      <header className={`sticky top-0 z-40 transition-all duration-300 flex items-center border-b relative ${
        scrolled 
          ? 'h-[72px] bg-white/95 backdrop-blur-[30px] border-[#E2E0DC]/80 shadow-[0_2px_15px_rgba(0,0,0,0.04)]' 
          : 'h-[80px] bg-white/85 backdrop-blur-[20px] border-[#E2E0DC]/50'
      }`}>
        {/* Subtle scroll progress indicator at top */}
        <div 
          className="absolute top-0 left-0 h-[3px] bg-[#E69F50] transition-all duration-150 z-50 pointer-events-none" 
          style={{ width: `${scrollProgress}%` }} 
        />
        <div className="max-w-[1240px] w-full mx-auto px-6 flex items-center justify-between">
          
          {/* LEFT SIDE: Logo & Redirection to Home */}
          <div className={`flex items-center gap-3 cursor-pointer select-none group transition-transform duration-300 ${scrolled ? 'scale-95' : 'scale-100'}`} onClick={() => navigateTo("/")}>
            <div className="w-9 h-9 bg-[#0D3133] rounded-[9px] flex items-center justify-center text-white font-semibold text-lg tracking-wider group-hover:scale-105 group-hover:bg-[#E69F50] transition-all">
              R
            </div>
            <div>
              <span className="font-semibold text-lg tracking-tight text-[#0D3133] group-hover:text-[#E69F50] transition-colors font-sans">REALTIX</span>
            </div>
          </div>

          {/* CENTER NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-[36px]">
            {[
              { label: "Features", path: "/features" },
              { label: "Pricing", path: "/pricing" },
              { label: "Benefits", path: "/benefits" },
              { label: "Blogs", path: "/blogs" },
              { label: "Contact Us", path: "/contact" }
            ].map((link) => {
              const isActive = currentPath === link.path || currentPath.startsWith(link.path + "/");
              return (
                <button
                  key={link.path}
                  onClick={() => navigateTo(link.path)}
                  className={`relative text-[15px] font-[500] font-sans transition-all duration-300 pb-1 cursor-pointer ${
                    isActive ? "text-[#E69F50]" : "text-[#0D3133] hover:text-[#E69F50]"
                  } group`}
                >
                  <span className="font-sans">{link.label}</span>
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-[#E69F50] transition-transform duration-300 w-full origin-bottom-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </button>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">
            {/* Grid helper toggler retained so user can examine high-fidelity spacing rules */}
            <button
              id="grid-toggle-btn"
              onClick={() => setGridOverlayActive(!gridOverlayActive)}
              className={`p-2 rounded-lg border text-xs transition-all flex items-center gap-1.5 ${
                gridOverlayActive 
                  ? 'bg-[#E69F50]/10 border-[#E69F50]/40 text-[#E69F50]' 
                  : 'bg-white border-[#E2E0DC] text-[#73847B] hover:text-[#0D3133] '
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span className="hidden xl:inline font-mono">Grid On</span>
            </button>

            <button
              onClick={() => navigateTo("/login")}
              className="text-[15px] font-[500] text-[#0D3133] hover:text-[#E69F50] transition-all cursor-pointer font-sans"
            >
              Login
            </button>
            <button
              onClick={() => navigateTo("/signup")}
              className="h-[44px] px-5 text-xs font-semibold font-mono uppercase tracking-wider text-white bg-[#E69F50] hover:bg-[#d48c3b] transition-all active:scale-95 rounded-lg cursor-pointer"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE EXPANDED MENU DRAWER (FOR SUPER RESPONSIVE DESIGN) */}
      <div className="lg:hidden w-full bg-[#071E1F] text-white/80 py-3.5 px-6 border-b border-[#1F5B60]/20 flex justify-center items-center gap-4 text-xs font-mono select-none overflow-x-auto">
        <span className="text-[#E69F50] uppercase font-bold">Menu:</span>
        <span className="hover:text-white cursor-pointer" onClick={() => navigateTo("/features")}>Features</span>
        <span>•</span>
        <span className="hover:text-white cursor-pointer" onClick={() => navigateTo("/pricing")}>Pricing</span>
        <span>•</span>
        <span className="hover:text-white cursor-pointer" onClick={() => navigateTo("/benefits")}>Benefits</span>
        <span>•</span>
        <span className="hover:text-white cursor-pointer" onClick={() => navigateTo("/blogs")}>Blogs</span>
        <span>•</span>
        <span className="hover:text-white cursor-pointer" onClick={() => navigateTo("/contact")}>Contact</span>
      </div>

      <main className="max-w-[1240px] mx-auto px-6 py-6 relative z-10">
        {/* REAL-TIME BREADCRUMB NAVIGATION */}
        {currentPath !== "/" && currentPath !== "/home" && (
          <nav id="realtix-breadcrumb-nav" className="flex items-center gap-2 text-xs mb-8 py-2.5 px-4 bg-white/70 backdrop-blur-md rounded-xl border border-[#E2E0DC]/50 w-fit select-none animate-fade-in shadow-[0_2px_12px_rgba(13,49,51,0.02)]">
            {getBreadcrumbs().map((crumb, idx, arr) => {
              const isLast = idx === arr.length - 1;
              return (
                <React.Fragment key={crumb.path}>
                  {idx > 0 && <ChevronRight className="w-3 h-3 text-[#73847B]/50 shrink-0" />}
                  {isLast ? (
                    <span className="text-[#0D3133] font-bold tracking-tight px-1 font-sans">
                      {crumb.label}
                    </span>
                  ) : (
                    <button
                      onClick={() => navigateTo(crumb.path)}
                      className="text-[#73847B] hover:text-[#E69F50] transition-all flex items-center gap-1.5 cursor-pointer font-sans font-medium"
                    >
                      {idx === 0 && <Home className="w-3.5 h-3.5 text-[#0D3133]/70 shrink-0" />}
                      <span>{crumb.label}</span>
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {currentPath === "/pricing/standard" ? (
          <PricingStandardPage navigateTo={navigateTo} billingPeriod={billingPeriod} setBillingPeriod={setBillingPeriod} onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)} />
        ) : currentPath === "/pricing/premium" ? (
          <PricingPremiumPage navigateTo={navigateTo} billingPeriod={billingPeriod} setBillingPeriod={setBillingPeriod} />
        ) : currentPath === "/signup" ? (
          <SignupPage navigateTo={navigateTo} selectedSignupPlan={selectedSignupPlan} setSelectedSignupPlan={setSelectedSignupPlan} signupForm={signupForm} setSignupForm={setSignupForm} signupSuccess={signupSuccess} setSignupSuccess={setSignupSuccess} />
        ) : (
          <div>
            {/* MULTI-PAGE ROUTING SYSTEM CONTROLLER */}
            {(() => {
              if (currentPath === "/" || currentPath === "/home") {
                return (
                  <div className="space-y-[100px] animate-fade-in text-[#0D3133]">
                    {/* HOMEPAGE HERO CONTAINER */}
              <div className="w-full min-h-[920px] rounded-[32px] border border-white/10 relative overflow-hidden shadow-[0_30px_100px_rgba(7,30,31,0.5)] bg-gradient-to-r from-[#0D3133] via-[#164347] to-[#1F5B60] transition-all duration-300">
              
              {/* Subtle grid texture overlay at 3% opacity inside hero container */}
              <div className="absolute inset-0 realtix-grid-texture-dark opacity-[0.03] pointer-events-none z-0" />

              {/* Background Decorations (subtle particles, gradient circles, tiny line patterns, geometer blocks at 5% opacity) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-5">
                {/* Floating circle 1 */}
                <div className="absolute top-[15%] left-[10%] w-24 h-24 rounded-full border border-white/15 animate-float-slow" />
                {/* Floating circle 2 */}
                <div className="absolute bottom-[20%] right-[35%] w-16 h-16 rounded-full border border-white/25 animate-float-medium" />
                {/* Horizontal line pattern segment */}
                <div className="absolute top-[40%] left-[5%] w-32 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                {/* Vertical line pattern segment */}
                <div className="absolute top-[10%] right-[45%] w-[1px] h-40 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                {/* Tiny square indicator */}
                <div className="absolute bottom-[40%] left-[45%] w-4 h-4 border border-white/20 rotate-45 animate-float-slower" />
                {/* Tiny triangle shape */}
                <div className="absolute top-[65%] right-[20%] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-white/40 rotate-[32deg] animate-float-slow" />
              </div>

              {/* Soft Mesh Gradient Auroras: Orange glow (12%) and White glow (4%) and Soft Blur Circles */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {/* Hot Orange Mesh glow at right center (rgba(230,159,80,.12)) */}
                <div className="absolute top-[25%] -right-[10%] w-[680px] h-[680px] rounded-full bg-[#E69F50] opacity-[0.12] blur-[150px]" />
                {/* Soft White glow at top left (rgba(255,255,255,.04)) */}
                <div className="absolute -top-[15%] -left-[10%] w-[600px] h-[600px] rounded-full bg-white opacity-[0.04] blur-[130px]" />
                {/* Complementary subtle blur accent circle */}
                <div className="absolute bottom-[10%] left-[25%] w-[450px] h-[450px] rounded-full bg-white opacity-[0.02] blur-[100px]" />
              </div>

              {/* LAYOUT CONTAINER: Width 1240px symmetric, padding top 120px and bottom 100px, vertical aligned center */}
              <div className="max-w-[1240px] mx-auto px-6 lg:px-12 min-h-[920px] flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8 relative z-10 pt-[120px] pb-[100px]">
                
                {/* LEFT COLUMN: 45% Space on wide desktops */}
                <div className="w-full lg:w-[45%] flex flex-col justify-center space-y-6 md:space-y-8 animate-fade-up">
                  
                  {/* Badge Label: Background rgba(15, 255,255..08), Border 1px, Radius 999, Padding 10px 16px */}
                  <div className="self-start inline-flex items-center gap-2.5 bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 rounded-full px-4 py-2.5 transition-all duration-300">
                    <Sparkles className="w-4 h-4 text-[#E69F50] animate-pulse" />
                    <span className="text-white text-xs md:text-sm font-medium tracking-wide">
                      AI-powered Ticketing Platform
                    </span>
                  </div>

                  {/* HERO TITLE: Semibold (600), 64px, line height 1.05, tracking -2%, white */}
                  <h1 className="text-white text-[38px] md:text-[52px] lg:text-[64px] font-[600] tracking-[-0.02em] leading-[1.05] max-w-[700px]">
                    Ticketing & Incident Reporting Platform
                  </h1>

                  {/* SUBTITLE: Size 18px, Line-height 1.7, Color White 75%, Max-width 580px */}
                  <p className="text-white/75 text-base md:text-[18px] font-normal leading-[1.7] max-w-[580px] font-sans">
                    Manage support tickets, automate workflows, monitor critical incidents, and improve team productivity built directly on a reliable service core.
                  </p>

                  {/* CTA BUTTONS CONTAINER */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-6 pt-2">
                    <div className="flex flex-col items-center sm:items-start gap-1.5">
                      <button
                        onClick={() => navigateTo("/signup")}
                        onMouseEnter={() => setBtnHovered(true)}
                        onMouseLeave={() => setBtnHovered(false)}
                        className="h-[54px] w-full sm:w-auto px-8 bg-[#E69F50] text-[#0D3133] font-semibold text-sm md:text-base rounded-[14px] shadow-[0_4px_16px_rgba(230,159,80,0.25)] hover:shadow-[0_8px_24px_rgba(230,159,80,0.4)] transition-all duration-300 transform hover:scale-[1.03] flex items-center justify-center gap-2 cursor-pointer group"
                      >
                        <span>Start Free Trial</span>
                        <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${btnHovered ? 'translate-x-1.5' : ''}`} />
                      </button>
                      <span className="text-white/60 text-xs font-mono font-medium tracking-wide">
                        No credit card required
                      </span>
                    </div>

                    <div className="flex flex-col items-center sm:items-start gap-1.5">
                      <button 
                        onClick={() => navigateTo("/contact")}
                        className="h-[54px] w-full sm:w-auto px-8 bg-transparent border border-white/20 hover:border-white/40 text-white font-medium text-sm md:text-base rounded-[14px] hover:bg-white/[0.08] hover:scale-[1.03] transition-all duration-300 flex items-center justify-center cursor-pointer"
                      >
                        Book Demo
                      </button>
                      <span className="text-white/60 text-xs font-mono font-medium tracking-wide font-sans">
                        30-minute guided walkthrough
                      </span>
                    </div>
                  </div>

                  {/* TRUST ROW */}
                  <div className="pt-6 border-t border-white/10 space-y-4">
                    <p className="text-white/50 text-xs md:text-sm font-medium uppercase tracking-wider font-mono">
                      Trusted by IT teams and support teams
                    </p>
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 opacity-70">
                      {/* Logo 1: VERCEL-like */}
                      <div className="flex items-center gap-1.5 text-white whitespace-nowrap">
                        <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
                          <path d="M12 2L2 22h20L12 2z" />
                        </svg>
                        <span className="font-bold tracking-tight text-sm font-sans">VERCEL</span>
                      </div>
                      {/* Logo 2: LINEAR-like */}
                      <div className="flex items-center gap-1.5 text-white whitespace-nowrap">
                        <svg className="w-5 h-5 text-contain fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" />
                          <circle cx="12" cy="12" r="4" fill="currentColor" />
                        </svg>
                        <span className="font-bold tracking-tight text-sm font-sans">LINEAR</span>
                      </div>
                      {/* Logo 3: STRIPE-like */}
                      <div className="flex items-center gap-1.5 text-white whitespace-nowrap">
                        <span className="font-black tracking-tighter text-base font-serif italic text-white">stripe</span>
                      </div>
                      {/* Logo 4: HUBSPOT-like */}
                      <div className="flex items-center gap-1.5 text-white whitespace-nowrap">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2a10 10 0 1010 10 10 10 0 00-10-10zm4.5 13a4.5 4.5 0 11.5-6.17l-1.38 1.38a2.52 2.52 0 10-.61 3.42l1.38 1.38z" />
                        </svg>
                        <span className="font-bold tracking-tight text-sm font-sans">HUBSPOT</span>
                      </div>
                      {/* Logo 5: ACME CORP */}
                      <div className="flex items-center gap-1.5 text-white whitespace-nowrap">
                        <span className="font-mono font-bold tracking-widest text-xs">ACME.CO</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* RIGHT COLUMN: 55% space containing Premium interactive dashboard mockup and floating cards */}
                <div className="w-full lg:w-[55%] flex items-center justify-center relative min-h-[580px] lg:min-h-[620px]">
                  
                  {/* MAIN DASHBOARD CARD: Glassmorphism layout */}
                  <div className="w-full max-w-[500px] h-auto bg-white/[0.07] backdrop-blur-[20px] rounded-[24px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)] relative overflow-hidden p-6 z-10 transition-transform duration-500 hover:scale-[1.01]">
                    
                    {/* Dashboard Header Bar */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[11px] font-mono text-white/60 tracking-wider uppercase">
                          REALTIX IT Operations Portal
                        </span>
                      </div>
                      <button 
                        onClick={() => {
                          // Interactive re-trigger count simulation
                          setActiveTab("overview");
                          setTimeout(() => setActiveTab("hero"), 50);
                        }}
                        className="text-[10px] font-mono text-[#E69F50] hover:text-white bg-white/5 hover:bg-white/10 px-2 py-1 rounded transition-all border border-white/5 uppercase"
                      >
                        Reset Counters
                      </button>
                    </div>

                    {/* Dynamic Widgets Layout */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      
                      {/* Widget 1: Open Tickets */}
                      <div className="bg-white/[0.04] border border-white/5 rounded-xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-white/50">
                            Open Tickets
                          </span>
                          <span className="text-emerald-400 font-mono text-xs font-semibold bg-emerald-400/10 px-1.5 py-0.5 rounded">
                            +12%
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl md:text-3xl font-semibold font-sans text-white tracking-tight">
                            {openTicketsVal}
                          </span>
                        </div>
                        {/* Dynamic Mini Line Sparkline Chart */}
                        <div className="pt-2 h-8 w-full flex items-center justify-start overflow-hidden">
                          <svg className="w-full h-8 overflow-visible" viewBox="0 0 100 30">
                            <path
                              d="M 0,25 Q 15,10 30,22 T 60,12 T 90,8"
                              fill="none"
                              stroke="#E69F50"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              className="transition-all duration-1000 ease-out"
                              style={{
                                strokeDasharray: 120,
                                strokeDashoffset: openTicketsVal > 0 ? 0 : 120,
                              }}
                            />
                            {/* Animated glowing sparkline peak dot */}
                            {openTicketsVal > 100 && (
                              <circle cx="90" cy="8" r="3" fill="#E69F50" className="animate-ping" />
                            )}
                          </svg>
                        </div>
                      </div>

                      {/* Widget 2: Critical Incidents */}
                      <div className="bg-white/[0.04] border border-white/5 rounded-xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-white/50">
                            Critical Incidents
                          </span>
                          <span className="text-orange-400 font-mono text-xs font-semibold bg-orange-400/10 px-1.5 py-0.5 rounded">
                            -8%
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl md:text-3xl font-semibold font-sans text-white tracking-tight text-orange-400">
                            {criticalIncidentsVal}
                          </span>
                        </div>
                        <div className="text-[10px] text-white/40 font-mono tracking-wide pt-1">
                          ● 4 Automated Fixes Active
                        </div>
                      </div>

                    </div>

                    {/* Secondary Row Widgets */}
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      
                      {/* L1 Tickets */}
                      <div className="bg-white/[0.03] border border-white/5 rounded-xl p-3 text-center space-y-1">
                        <span className="text-[9px] uppercase font-mono tracking-wider text-white/40 block">
                          L1 Queues
                        </span>
                        <span className="text-lg md:text-xl font-semibold font-sans text-white block">
                          {l1TicketsVal}
                        </span>
                      </div>

                      {/* SLA Breaches */}
                      <div className="bg-white/[0.03] border border-white/5 rounded-xl p-3 text-center space-y-1">
                        <span className="text-[9px] uppercase font-mono tracking-wider text-white/40 block">
                          SLA Breaches
                        </span>
                        <span className="text-lg md:text-xl font-semibold font-sans text-red-400 block">
                          {slaBreachesVal}
                        </span>
                      </div>

                      {/* Average Resolution */}
                      <div className="bg-white/[0.03] border border-white/5 rounded-xl p-3 text-center space-y-1">
                        <span className="text-[9px] uppercase font-mono tracking-wider text-white/40 block">
                          Avg Resolution
                        </span>
                        <span className="text-sm md:text-base font-semibold font-sans text-white block pt-1">
                          {averageResolutionVal} Hrs
                        </span>
                      </div>

                    </div>

                    {/* Complex CSAT Circular Graph & Agent Workload */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
                      
                      {/* CSAT Circular Graph Widget */}
                      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 flex items-center justify-between gap-2">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-white/50 block">
                            CSAT Score
                          </span>
                          <span className="text-lg md:text-xl font-bold font-sans text-white block">
                            {csatScoreVal}%
                          </span>
                          <span className="text-[9px] font-mono text-emerald-400 block font-semibold">
                            Enterprise Target
                          </span>
                        </div>
                        {/* Smooth Circular SVG Gauge Progress */}
                        <div className="w-14 h-14 relative flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle cx="28" cy="28" r="22" stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="transparent" />
                            <circle 
                              cx="28" 
                              cy="28" 
                              r="22" 
                              stroke="#E69F50" 
                              strokeWidth="4" 
                              fill="transparent" 
                              strokeDasharray={138} 
                              strokeDashoffset={138 - (138 * csatScoreVal) / 100}
                              strokeLinecap="round"
                              className="transition-all duration-1000 ease-out" 
                            />
                          </svg>
                          <span className="absolute text-[9px] font-mono text-white/80 font-bold">
                            {csatScoreVal}%
                          </span>
                        </div>
                      </div>

                      {/* Agent Workload progress loader */}
                      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 flex flex-col justify-center space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-white/50">
                            Queue Cap
                          </span>
                          <span className="text-xs font-mono font-bold text-white">
                            {agentWorkloadVal}%
                          </span>
                        </div>
                        {/* Progress Bar with glow */}
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[#E69F50] to-orange-400 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${agentWorkloadVal}%` }}
                          />
                        </div>
                        <span className="text-[9px] font-mono text-white/40 block">
                          7 Active On-duty Agents
                        </span>
                      </div>

                    </div>

                  </div>

                  {/* FLOATING CARDS: Layered with 3D Slow Floating keyframe effects, 95% opacity, glass-effect */}
                  
                  {/* FLOATING CARD 1: AI Summary Generated */}
                  <div className="absolute top-[-10%] left-[-15%] sm:left-[-10%] w-[200px] sm:w-[240px] bg-white/[0.09] backdrop-blur-md rounded-xl border border-white/15 p-3.5 shadow-xl animate-float-slow opacity-95 hover:translate-y-[-4px] transition-transform duration-300 z-20">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1 bg-[#E69F50]/20 rounded text-xs">
                        <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
                      </div>
                      <span className="text-[10px] font-bold text-white tracking-wide uppercase font-mono">
                        AI Incident Summary
                      </span>
                    </div>
                    <p className="text-[11px] text-white/85 leading-relaxed font-sans font-normal">
                      Resolved latency spike on Kubernetes api-cluster. Auto-rebooted node pool 2B. System green.
                    </p>
                  </div>

                  {/* FLOATING CARD 2: Critical Incident Alert */}
                  <div className="absolute right-[-15%] sm:right-[-10%] top-[10%] w-[180px] sm:w-[220px] bg-white/[0.09] backdrop-blur-md rounded-xl border border-red-500/20 p-3.5 shadow-xl animate-float-medium opacity-95 hover:translate-y-[-4px] transition-transform duration-300 z-20">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                      <span className="text-[10px] font-bold text-red-300 tracking-wide uppercase font-mono">
                        Critical Incident
                      </span>
                    </div>
                    <p className="text-[11px] text-white/80 leading-normal font-sans">
                      Primary DB secondary channel replica timeout. Latency 2300ms.
                    </p>
                  </div>

                  {/* FLOATING CARD 3: New Ticket Assigned */}
                  <div className="absolute left-[-15%] sm:left-[-12%] bottom-[5%] w-[190px] sm:w-[230px] bg-white/[0.09] backdrop-blur-md rounded-xl border border-white/10 p-3.5 shadow-xl animate-float-slower opacity-95 hover:translate-y-[-4px] transition-transform duration-300 z-20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-white/60 tracking-wide uppercase font-mono">
                        Ticket #1049
                      </span>
                      <span className="text-[9px] font-mono text-[#E69F50] bg-[#E69F50]/10 px-1 py-0.5 rounded font-bold">
                        P1 HIGH
                      </span>
                    </div>
                    <p className="text-[11px] text-white/80 leading-relaxed font-sans">
                      Inbound routing loops detected on server switch backbone cluster.
                    </p>
                  </div>

                  {/* FLOATING CARD 4: SLA Warning */}
                  <div className="absolute right-[-10%] sm:right-[0%] bottom-[-10%] w-[180px] sm:w-[210px] bg-white/[0.09] backdrop-blur-md rounded-xl border border-orange-500/20 p-3.5 shadow-xl animate-float-slow opacity-95 hover:translate-y-[-4px] transition-transform duration-300 z-20">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E69F50] animate-ping" />
                      <span className="text-[10px] font-bold text-[#E69F50] tracking-wide uppercase font-mono">
                        SLA Breach Alert
                      </span>
                    </div>
                    <p className="text-[11px] text-white/80 leading-normal font-sans">
                      Customer Tier AAA SLA expires in 12 min. Urgent triage required.
                    </p>
                  </div>

                </div>

              </div>
            </div>

            {/* SECTION 1: TRUSTED METRICS */}
            <section id="trusted-metrics-section" className="w-full bg-white text-[#0D3133] pt-[55px] pb-[55px] md:pt-[65px] md:pb-[65px] lg:pt-[74px] lg:pb-[74px] px-6 lg:px-12 rounded-[32px] mt-12 border border-[#E2E0DC]/60 relative z-10 overflow-hidden">
              <div className="max-w-[1240px] mx-auto">
                
                {/* Heading Group */}
                <div className="mb-8 space-y-4">
                  <span className="text-[14px] font-[500] tracking-[1px] text-[#E69F50] uppercase font-sans block">
                    Performance Metrics
                  </span>
                  <h2 className="text-[32px] md:text-[40px] font-[600] text-[#0D3133] leading-tight max-w-[700px] tracking-tight">
                    Deliver Faster Support Experiences
                  </h2>
                  <p className="text-[18px] leading-[1.7] text-[#73847B] font-[400] max-w-[580px]">
                    Measure performance and gain visibility across support operations.
                  </p>
                </div>

                {/* Metrics Grid - 5 columns on desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  
                  {/* Card 1: Platform Availability */}
                  <div className="bg-white/85 border border-[#E2E0DC]/70 rounded-[18px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.06)] transition-all duration-300 transform group">
                    <div className="h-12 w-full flex items-center justify-between mb-4">
                      <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 transition-transform group-hover:scale-110 duration-300">
                        <Server className="w-5 h-5" />
                      </div>
                      {/* Compact circular uptime mini SVG */}
                      <div className="relative w-8 h-8 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="16" cy="16" r="12" stroke="#E2E0DC" strokeWidth="2.5" fill="none" className="opacity-40" />
                          <circle 
                            cx="16" 
                            cy="16" 
                            r="12" 
                            stroke="#10B981" 
                            strokeWidth="2.5" 
                            fill="none" 
                            strokeDasharray="75" 
                            strokeDashoffset={75 - (75 * (metricUptime || 99.9)) / 100} 
                            strokeLinecap="round" 
                            className="transition-all duration-1000 ease-out" 
                          />
                        </svg>
                        <div className="absolute w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <span className="text-3xl font-[600] text-[#0D3133] tracking-tight block font-sans">
                        {metricUptime}%
                      </span>
                      <p className="text-sm font-medium text-[#73847B] leading-snug">
                        Platform Availability
                      </p>
                    </div>
                  </div>

                  {/* Card 2: Faster Resolution */}
                  <div className="bg-white/85 border border-[#E2E0DC]/70 rounded-[18px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.06)] transition-all duration-300 transform group">
                    <div className="h-12 w-full flex items-center justify-between mb-4">
                      <div className="p-2.5 bg-orange-50 rounded-xl text-[#E69F50] transition-transform group-hover:-translate-y-1 duration-300">
                        <Rocket className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-orange-500 font-mono font-bold">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>FAST</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {/* Progress line indicator */}
                      <div className="w-full h-1.5 bg-[#E2E0DC]/40 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#E69F50] rounded-full transition-all duration-1000 ease-out" 
                          style={{ width: `${metricResolution || 50}%` }} 
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-3xl font-[600] text-[#0D3133] tracking-tight block font-sans">
                          {metricResolution}%
                        </span>
                        <p className="text-sm font-medium text-[#73847B] leading-snug">
                          Faster Resolution
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Tickets Processed */}
                  <div className="bg-white/85 border border-[#E2E0DC]/70 rounded-[18px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.06)] transition-all duration-300 transform group">
                    <div className="h-12 w-full flex items-center justify-between mb-4">
                      <div className="p-2.5 bg-[#0D3133]/5 rounded-xl text-[#0D3133] transition-transform group-hover:scale-115 duration-300">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-[#73847B] bg-[#E2E0DC]/30 px-1.5 py-0.5 rounded font-bold uppercase">Volume</span>
                    </div>

                    <div className="space-y-2">
                      {/* Stack structure representation */}
                      <div className="flex gap-1 w-full h-[6px] items-center">
                        <div className="h-[4px] bg-[#0D3133]/60 rounded-full w-[80%]" />
                        <div className="h-[4px] bg-[#0D3133]/30 rounded-full w-[40%]" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-3xl font-[600] text-[#0D3133] tracking-tight block font-sans">
                          {metricTickets}K+
                        </span>
                        <p className="text-sm font-medium text-[#73847B] leading-snug">
                          Tickets Processed
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Customer Satisfaction */}
                  <div className="bg-white/85 border border-[#E2E0DC]/70 rounded-[18px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.06)] transition-all duration-300 transform group">
                    <div className="h-12 w-full flex items-center justify-between mb-4">
                      <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 transition-transform group-hover:rotate-12 duration-300">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-emerald-600 font-bold">EXCELLENT</span>
                    </div>

                    <div className="space-y-2">
                      {/* Gauge horizontal indicator line */}
                      <div className="w-full h-1.5 bg-[#E2E0DC]/40 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out" 
                          style={{ width: `${metricCsat || 95}%` }} 
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-3xl font-[600] text-[#0D3133] tracking-tight block font-sans">
                          {metricCsat}%
                        </span>
                        <p className="text-sm font-medium text-[#73847B] leading-snug">
                          Customer Satisfaction
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 5: Reduced Workload */}
                  <div className="bg-white/85 border border-[#E2E0DC]/70 rounded-[18px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.06)] transition-all duration-300 transform group">
                    <div className="h-12 w-full flex items-center justify-between mb-4">
                      <div className="p-2.5 bg-[#E69F50]/10 rounded-xl text-[#E69F50] transition-transform group-hover:translate-y-[-2px] duration-300">
                        <Workflow className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-[#0D3133] font-bold bg-[#E69F50]/10 px-1.5 rounded uppercase">AI OK</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-1 items-center font-mono text-[9px] text-[#73847B]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Routing optimized</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-3xl font-[600] text-[#0D3133] tracking-tight block font-sans">
                          {metricWorkload}%
                        </span>
                        <p className="text-sm font-medium text-[#73847B] leading-snug">
                          Reduced Workload
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SECTION 2: MAJOR FEATURE CARDS */}
            <section id="major-features-section" className="w-full bg-[#FAFAF9] text-[#0D3133] pt-[78px] pb-[78px] md:pt-[90px] md:pb-[90px] lg:pt-[100px] lg:pb-[100px] px-6 lg:px-12 rounded-[32px] mt-12 border border-[#E2E0DC]/60 relative z-10">
              <div className="max-w-[1240px] mx-auto">
                
                {/* Heading Group */}
                <div className="mb-8 space-y-4">
                  <span className="text-xs md:text-sm font-[600] tracking-[1px] text-[#E69F50] uppercase font-mono block">
                    Core Capabilities
                  </span>
                  <h2 className="text-[32px] md:text-[40px] font-[600] text-[#0D3133] leading-tight max-w-[800px] tracking-tight">
                    Everything Needed To Run Modern Service Operations
                  </h2>
                  <p className="text-base md:text-[18px] leading-[1.7] text-[#73847B] font-[400] max-w-[640px]">
                    Manage tickets, automate workflows, gain insights, and improve team productivity from one platform.
                  </p>
                </div>

                {/* Feature Card Layout: Grid 3 columns on desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  
                  {/* CARD 1: Smart Ticket Management */}
                  <div id="feat-smart-tickets" onClick={() => navigateTo("/features/ticket-management")} className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full">
                    <div className="space-y-6">
                      {/* High-fidelity SVG Interface Illustration */}
                      <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-[#73847B] border-b border-[#E2E0DC]/40 pb-2">
                          <span>Workflow Pipeline</span>
                          <span className="text-[#E69F50] font-bold">Active</span>
                        </div>
                        {/* Floating Pipeline Blocks */}
                        <div className="grid grid-cols-3 gap-2 py-2">
                          <div className="bg-white border border-[#E2E0DC]/70 rounded-md p-1.5 flex flex-col gap-1 shadow-sm">
                            <span className="text-[8px] font-mono font-bold text-[#E69F50]">NEW</span>
                            <div className="w-8 h-1 bg-[#0D3133]/20 rounded" />
                            <div className="w-12 h-1 bg-[#0D3133]/10 rounded" />
                          </div>
                          <div className="bg-[#0D3133] rounded-md p-1.5 flex flex-col gap-1 shadow-sm text-white">
                            <span className="text-[8px] font-mono font-bold text-white/80">IN PROGRESS</span>
                            <div className="w-10 h-1 bg-white/40 rounded" />
                            <div className="w-6 h-1 bg-white/20 rounded" />
                          </div>
                          <div className="bg-emerald-50 border border-emerald-100 rounded-md p-1.5 flex flex-col gap-1 shadow-sm">
                            <span className="text-[8px] font-mono font-bold text-emerald-600">SOLVED</span>
                            <div className="w-8 h-1 bg-emerald-200 rounded" />
                            <div className="w-10 h-1 bg-emerald-100 rounded" />
                          </div>
                        </div>
                        {/* Connected line visual */}
                        <div className="absolute top-[52%] left-[31%] w-[12px] h-[2px] bg-[#E2E0DC]" />
                        <div className="absolute top-[52%] left-[65%] w-[12px] h-[2px] bg-[#E2E0DC]" />
                      </div>

                      {/* Text Group */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133] transition-transform group-hover:translate-y-[-3px] duration-300">
                            <Layout className="w-4 h-4" />
                          </div>
                          <h3 className="text-xl font-[600] text-[#0D3133] font-sans">
                            Smart Ticket Management
                          </h3>
                        </div>
                        <p className="text-sm text-[#73847B] leading-relaxed">
                          Create, assign, merge and manage support tickets efficiently with absolute visual flow.
                        </p>
                      </div>
                    </div>

                    {/* CTA Explore Trigger */}
                    <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  {/* CARD 2: AI Ticket Intelligence */}
                  <div id="feat-ai-intel" onClick={() => navigateTo("/features/ai-ticket-intelligence")} className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full">
                    <div className="space-y-6">
                      {/* High-fidelity AI SVG Interface Illustration */}
                      <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex items-center justify-center">
                        {/* Radial glowing patterns of AI Intelligence */}
                        <div className="absolute w-24 h-24 rounded-full bg-[#E69F50]/10 animate-ping duration-[2000ms]" />
                        <div className="absolute w-12 h-12 rounded-full bg-[#0D3133]/5 flex items-center justify-center z-10 border border-white">
                          <Brain className="w-6 h-6 text-[#E69F50]" />
                        </div>
                        {/* Connecting nodes visual */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                          <line x1="20" y1="20" x2="50" y2="50" stroke="#E2E0DC" strokeWidth="1.5" strokeDasharray="3" />
                          <line x1="80" y1="20" x2="50" y2="50" stroke="#E2E0DC" strokeWidth="1.5" strokeDasharray="3" />
                          <line x1="15" y1="75" x2="50" y2="50" stroke="#E2E0DC" strokeWidth="1.5" strokeDasharray="3" />
                          <line x1="85" y1="75" x2="50" y2="50" stroke="#E2E0DC" strokeWidth="1.5" strokeDasharray="3" />
                          {/* Small decorative node dots */}
                          <circle cx="20" cy="20" r="4" fill="#0D3133" />
                          <circle cx="80" cy="20" r="4" fill="#E69F50" />
                          <circle cx="15" cy="75" r="4" fill="#E69F50" />
                          <circle cx="85" cy="75" r="4" fill="#0D3133" />
                        </svg>
                      </div>

                      {/* Text Group */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133] transition-transform group-hover:translate-y-[-3px] duration-300">
                            <Brain className="w-4 h-4" />
                          </div>
                          <h3 className="text-xl font-[600] text-[#0D3133] font-sans">
                            AI Ticket Intelligence
                          </h3>
                        </div>
                        <p className="text-sm text-[#73847B] leading-relaxed">
                          Generate instantaneous automated summary write-ups, custom recommendations, and resolution paths.
                        </p>
                      </div>
                    </div>

                    {/* CTA Explore Trigger */}
                    <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  {/* CARD 3: Incident Reporting */}
                  <div id="feat-incident-reporting" onClick={() => navigateTo("/features/incident-reporting")} className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full">
                    <div className="space-y-6">
                      {/* Heatmap & SLA Illustration */}
                      <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[9px] uppercase font-mono tracking-wider text-[#73847B]">
                          <span>Incident Latency Graph</span>
                          <span className="text-red-500 font-bold">P1 CRITICAL</span>
                        </div>
                        {/* Horizontal Priority heat map blocks and SLA line */}
                        <div className="space-y-1.5 py-1">
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className="text-red-500 font-bold bg-red-50 px-1 py-0.5 rounded">L1 DB SPIKE</span>
                            <span className="text-[#0D3133] font-bold">98.2% SLA Left</span>
                          </div>
                          {/* Horizontal segment progress */}
                          <div className="w-full h-2 bg-[#E2E0DC] rounded-full overflow-hidden relative">
                            <div className="h-full bg-gradient-to-r from-red-500 via-[#E69F50] to-[#E69F50] rounded-full animate-pulse" style={{ width: "85%" }} />
                          </div>
                          {/* Indicators */}
                          <div className="flex justify-between text-[8px] font-mono text-[#73847B]">
                            <span>Triage Node</span>
                            <span>Resolution Queue 4B</span>
                          </div>
                        </div>
                      </div>

                      {/* Text Group */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133] transition-transform group-hover:translate-y-[-3px] duration-300">
                            <ShieldAlert className="w-4 h-4" />
                          </div>
                          <h3 className="text-xl font-[600] text-[#0D3133] font-sans">
                            Incident Reporting
                          </h3>
                        </div>
                        <p className="text-sm text-[#73847B] leading-relaxed">
                          Monitor enterprise critical incidents with direct priority tiering and detailed escalation pathways.
                        </p>
                      </div>
                    </div>

                    {/* CTA Explore Trigger */}
                    <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  {/* CARD 4: Knowledge Center */}
                  <div id="feat-knowledge" onClick={() => navigateTo("/features/knowledge-center")} className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full">
                    <div className="space-y-6">
                      {/* Search & Article Interface Mockup */}
                      <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                        {/* Mini search item */}
                        <div className="w-full h-8 bg-white rounded-lg border border-[#E2E0DC] px-2.5 flex items-center justify-between text-[11px] text-[#73847B]">
                          <div className="flex items-center gap-1.5">
                            <Search className="w-3.5 h-3.5" />
                            <span>Search "Active Directory configuration..."</span>
                          </div>
                          <span className="font-mono text-[9px] bg-[#FAFAF9] px-1 rounded border">⌘K</span>
                        </div>
                        {/* Suggested Category Tiles */}
                        <div className="flex items-center gap-2 py-1">
                          <span className="text-[9px] font-mono bg-[#0D3133]/5 text-[#0D3133] px-2 py-1 rounded font-bold">
                            # SSO Auth
                          </span>
                          <span className="text-[9px] font-mono bg-[#E69F50]/10 text-[#E69F50] px-2 py-1 rounded font-bold">
                            # API Token Setup
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-[#73847B] border-t border-[#E2E0DC]/40 pt-1.5">
                          📚 432 articles resolved customer cases directly.
                        </div>
                      </div>

                      {/* Text Group */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133] transition-transform group-hover:translate-y-[-3px] duration-300">
                            <Search className="w-4 h-4" />
                          </div>
                          <h3 className="text-xl font-[600] text-[#0D3133] font-sans">
                            Knowledge Center
                          </h3>
                        </div>
                        <p className="text-sm text-[#73847B] leading-relaxed">
                          Equip support teams with collaborative, robust, search-optimized articles and internal runbooks.
                        </p>
                      </div>
                    </div>

                    {/* CTA Explore Trigger */}
                    <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  {/* CARD 5: Dashboard Analytics */}
                  <div id="feat-analytics" onClick={() => navigateTo("/features/dashboard-analytics")} className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full">
                    <div className="space-y-6">
                      {/* Financial dashboard analytics visual elements */}
                      <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[9px] uppercase font-mono tracking-wider text-[#73847B]">
                          <span>Workload Stats tracker</span>
                          <span className="text-emerald-500 font-bold bg-emerald-50 px-1.5 rounded">+4.2% CSAT</span>
                        </div>
                        {/* Mini Bar Chart Vector SVG */}
                        <div className="h-16 w-full flex items-end justify-between gap-1.5 px-2">
                          <div className="flex-1 bg-[#E2E0DC]/60 rounded-t-sm h-[30%]" />
                          <div className="flex-1 bg-[#E2E0DC]/60 rounded-t-sm h-[45%]" />
                          <div className="flex-1 bg-[#0D3133]/80 rounded-t-sm h-[85%] relative">
                            <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E69F50]" />
                          </div>
                          <div className="flex-1 bg-[#E2E0DC]/60 rounded-t-sm h-[55%]" />
                          <div className="flex-1 bg-[#E2E0DC]/60 rounded-t-sm h-[70%]" />
                          <div className="flex-1 bg-[#E69F50] rounded-t-sm h-[80%]" />
                        </div>
                      </div>

                      {/* Text Group */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133] transition-transform group-hover:translate-y-[-3px] duration-300">
                            <BarChart3 className="w-4 h-4" />
                          </div>
                          <h3 className="text-xl font-[600] text-[#0D3133] font-sans">
                            Dashboard Analytics
                          </h3>
                        </div>
                        <p className="text-sm text-[#73847B] leading-relaxed">
                          Examine granular active queues, average metrics, customer trends, and workloads in real time.
                        </p>
                      </div>
                    </div>

                    {/* CTA Explore Trigger */}
                    <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  {/* CARD 6: SLA Automation */}
                  <div id="feat-sla" onClick={() => navigateTo("/features/sla-automation")} className="bg-white rounded-[22px] p-8 border border-[#E2E0DC]/60 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(13,49,51,0.08)] transition-all duration-300 flex flex-col justify-between group cursor-pointer h-full">
                    <div className="space-y-6">
                      {/* Clock layout illustration with notification flows */}
                      <div className="w-full h-[140px] bg-[#FAFAF9] rounded-xl border border-[#E2E0DC]/50 p-4 relative overflow-hidden flex items-center justify-between">
                        <div className="flex-1 flex flex-col gap-1 z-10">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-[#73847B]">Automated SLA Runbook</span>
                          <span className="text-[12px] font-bold text-[#0D3133]">Trigger Slack Alert</span>
                          <span className="text-[8px] font-mono text-emerald-600 font-bold bg-emerald-50 self-start px-1 rounded uppercase">Completed</span>
                        </div>
                        {/* Chronometer styled visual with countdown dial timer */}
                        <div className="relative w-16 h-16 flex items-center justify-center bg-white border border-[#E2E0DC] rounded-full shadow-sm">
                          <Clock className="w-8 h-8 text-[#E69F50] animate-pulse" />
                          {/* Dial marker */}
                          <div className="absolute w-[2px] h-6 bg-[#0D3133] origin-bottom top-2 left-[31px]" />
                        </div>
                      </div>

                      {/* Text Group */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-[#0D3133]/5 rounded-lg text-[#0D3133] transition-transform group-hover:translate-y-[-3px] duration-300">
                            <Clock className="w-4 h-4" />
                          </div>
                          <h3 className="text-xl font-[600] text-[#0D3133] font-sans">
                            SLA Automation
                          </h3>
                        </div>
                        <p className="text-sm text-[#73847B] leading-relaxed">
                          Adhere strictly to target contract durations with programmatic escalations and automatic state triggers.
                        </p>
                      </div>
                    </div>

                    {/* CTA Explore Trigger */}
                    <div className="pt-6 mt-6 border-t border-[#E2E0DC]/40 flex items-center justify-between text-sm font-semibold text-[#0D3133]">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 text-[#E69F50] transition-transform duration-300 transform group-hover:translate-x-1.5" />
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Detailed sections are previewed on their respective subpages to follow SaaS guidelines. */}
            {false && (
              <>
                {/* SECTION 3: TICKET MANAGEMENT WALKTHROUGH */}
                <section id="ticket-walkthrough-section" className="w-full bg-white text-[#0D3133] pt-[78px] pb-[78px] md:pt-[90px] md:pb-[90px] lg:pt-[100px] lg:pb-[100px] px-6 lg:px-12 relative overflow-hidden">
              
              {/* Elegant background decoration elements (Subtle gradient circles, floating patterns at ~5% opacity) */}
              <div className="absolute top-[10%] left-[-100px] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[#E69F50]/10 to-transparent blur-[120px] pointer-events-none opacity-40 animate-pulse duration-[8000ms]" />
              <div className="absolute bottom-[10%] right-[-100px] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#0D3133]/5 to-transparent blur-[140px] pointer-events-none opacity-40 animate-pulse duration-[10000ms]" />
              
              {/* Subtle mesh/grid pattern overlay at 5% opacity */}
              <div className="absolute inset-0 realtix-grid-texture opacity-[0.03] pointer-events-none" />

              <div className="max-w-[1240px] mx-auto relative z-10">
                
                {/* Section Header */}
                <div className="mb-8 space-y-4">
                  <span className="text-[14px] font-[500] tracking-[1px] text-[#E69F50] uppercase font-sans block">
                    TICKET MANAGEMENT
                  </span>
                  <h2 className="text-[42px] font-[600] text-[#0D3133] tracking-tight leading-tight max-w-[700px] font-sans">
                    Manage Tickets From Creation To Resolution
                  </h2>
                  <p className="text-[18px] leading-[1.7] text-[#73847B] font-[400] max-w-[700px] font-sans">
                    Streamline every stage of support operations from ticket creation to closure with complete visibility and workflow control.
                  </p>
                </div>

                {/* Alternating Content Blocks with 80px gap on desktop */}
                <div className="space-y-[64px]">

                  {/* BLOCK 1: Create Tickets Instantly */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[48px] items-center">
                    
                    {/* Left Panel: Text content */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="inline-flex items-center gap-2 bg-[#E69F50]/10 text-[#E69F50] px-3 py-1 rounded-full text-xs font-semibold font-mono">
                        <span>STAGE 01</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#E69F50] animate-pulse" />
                      </div>
                      <h3 className="text-[32px] font-[600] text-[#0D3133] tracking-tight leading-tight font-sans">
                        Create Tickets Instantly
                      </h3>
                      <p className="text-base text-[#73847B] leading-relaxed font-sans">
                        Allow agents and users to create support requests through multiple channels. Capture accurate payloads upfront to expedite the triage process.
                      </p>
                      
                      {/* Feature Bullet Checklist */}
                      <ul className="space-y-3 pt-2">
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Manual Ticket Creation</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Portal Ticket Creation</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Email-to-Ticket Integration</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>File Attachments &amp; Payload Capture</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Secure Internal Private Notes</span>
                        </li>
                      </ul>

                      <div className="pt-4">
                        <button className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#0D3133] hover:bg-[#164347] active:bg-[#071E1F] text-white rounded-xl text-sm font-semibold transition-all duration-300 w-full sm:w-auto shadow-sm group">
                          <span>Explore Ticketing</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>

                    {/* Right Panel: Screen mockup */}
                    <div className="lg:col-span-7">
                      <div className="bg-white/80 p-1 rounded-[24px] border border-[#E2E0DC]/60 shadow-[0px_25px_70px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 relative group overflow-hidden">
                        
                        {/* Realistic Header Menu */}
                        <div className="bg-[#FAF9F6] px-6 py-3.5 rounded-t-[20px] border-b border-[#E2E0DC]/70 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-400" />
                            <span className="w-3 h-3 rounded-full bg-yellow-400" />
                            <span className="w-3 h-3 rounded-full bg-green-400" />
                          </div>
                          <span className="text-xs font-mono font-medium text-[#73847B]">New Ticket Portal — REALTIX Engine v2</span>
                          <div className="w-6" />
                        </div>

                        {/* Interactive UI Screen */}
                        <div className="bg-white p-6 sm:p-8 space-y-6">
                          
                          {/* Success alert */}
                          {b1SuccessMessage && (
                            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 transition-all">
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                              <span className="flex-1">{b1SuccessMessage}</span>
                            </div>
                          )}

                          <form onSubmit={(e) => { e.preventDefault(); handleSubmitTicket(); }} className="space-y-4">
                            {/* Subject & Category Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-[#0D3133] uppercase font-mono block">Ticket Subject</label>
                                <input 
                                  type="text" 
                                  value={b1Subject}
                                  onChange={(e) => setB1Subject(e.target.value)}
                                  placeholder="e.g. Postgres DB pool timeout"
                                  className="w-full text-sm border border-[#E2E0DC] rounded-lg px-3 py-2 text-[#0D3133] focus:outline-none focus:ring-2 focus:ring-[#E69F50]/50 placeholder-[#73847B]/50 transition-all font-sans bg-transparent" 
                                  required
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-[#0D3133] uppercase font-mono block">Category</label>
                                <select 
                                  value={b1Category}
                                  onChange={(e) => setB1Category(e.target.value)}
                                  className="w-full text-sm border border-[#E2E0DC] bg-white rounded-lg px-3 py-2 text-[#0D3133] focus:outline-none focus:ring-2 focus:ring-[#E69F50]/50 transition-all font-sans cursor-pointer"
                                >
                                  <option value="Infrastructure">Infrastructure</option>
                                  <option value="Billing Security">Billing &amp; API Integration</option>
                                  <option value="SaaS Account">SaaS Portal &amp; Provisioning</option>
                                  <option value="SSO Auth">SAML SSO Authentication</option>
                                </select>
                              </div>
                            </div>

                            {/* Priority Selection */}
                            <div className="space-y-1.5">
                              <label className="text-xs font-semibold text-[#0D3133] uppercase font-mono block">Priority Tier</label>
                              <div className="grid grid-cols-4 gap-2">
                                {["Low", "Medium", "High", "Critical"].map((p) => {
                                  const isActive = b1Priority === p;
                                  const colorMap: Record<string, string> = {
                                    Low: "border-[#E2E0DC] text-[#73847B] bg-slate-50",
                                    Medium: "border-[#E2E0DC] text-blue-600 bg-blue-50/50",
                                    High: "border-[#E69F50] text-[#E69F50] bg-[#E69F50]/10",
                                    Critical: "border-red-400 text-red-600 bg-red-50",
                                  };
                                  return (
                                    <button
                                      key={p}
                                      type="button"
                                      onClick={() => setB1Priority(p)}
                                      className={`border text-[11px] sm:text-xs font-mono py-1.5 rounded-lg font-bold transition-all ${
                                        isActive ? `${colorMap[p]} border-2 scale-[1.03] shadow-sm` : "border-[#E2E0DC] text-[#73847B] hover:bg-slate-50"
                                      }`}
                                    >
                                      {p.toUpperCase()}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-1.5">
                              <label className="text-xs font-semibold text-[#0D3133] uppercase font-mono block">Description Payload</label>
                              <textarea 
                                value={b1Description} 
                                onChange={(e) => setB1Description(e.target.value)}
                                rows={2}
                                className="w-full text-sm border border-[#E2E0DC] rounded-lg px-3 py-2 text-[#0D3133] focus:outline-none focus:ring-2 focus:ring-[#E69F50]/50 placeholder-[#73847B]/50 transition-all font-sans bg-transparent"
                                placeholder="Describe the error trace or customer problem..."
                              />
                            </div>

                            {/* File attachments mockup & Assign Agent */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                              
                              {/* Attachments Section */}
                              <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-[#0D3133] uppercase font-mono block">Attachments</label>
                                <div className="border border-dashed border-[#E2E0DC] rounded-lg p-2 flex items-center justify-between bg-slate-50/60 hover:bg-slate-50 transition-colors">
                                  <div className="flex items-center gap-1.5 font-sans min-w-0">
                                    <Paperclip className="w-3.5 h-3.5 text-[#E69F50] flex-shrink-0" />
                                    <span className="text-[11px] text-[#73847B] truncate font-mono">cluster-us-east-replica.log</span>
                                  </div>
                                  <span className="text-[9px] text-[#73847B] font-mono whitespace-nowrap bg-white border border-[#E2E0DC] px-1 py-0.5 rounded ml-2 shadow-2xs">1.2 MB</span>
                                </div>
                              </div>

                              {/* Assign Agent selector */}
                              <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-[#0D3133] uppercase font-mono block">Assignee</label>
                                <div className="flex items-center gap-2 border border-[#E2E0DC] rounded-lg px-2 py-1.5 bg-white">
                                  <div className="w-6 h-6 rounded-full bg-[#0D3133]/10 flex items-center justify-center text-[10px] font-bold text-[#0D3133] font-mono">
                                    MV
                                  </div>
                                  <select 
                                    value={b1AssignedAgent}
                                    onChange={(e) => setB1AssignedAgent(e.target.value)}
                                    className="bg-transparent text-xs font-sans text-[#0D3133] font-semibold focus:outline-none flex-1 cursor-pointer"
                                  >
                                    <option value="Marcus Vance">Marcus Vance (Ops)</option>
                                    <option value="Elena Rostova">Elena Rostova (Dev)</option>
                                    <option value="Austin Finch">Austin Finch (SRE)</option>
                                  </select>
                                </div>
                              </div>

                            </div>

                            {/* Submit Button */}
                            <div className="pt-2">
                              <button 
                                type="submit"
                                className="w-full bg-[#E69F50] hover:bg-[#D58F40] text-white py-3 rounded-lg text-xs tracking-[1px] font-mono font-bold uppercase transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <Plus className="w-4 h-4" />
                                <span>Submit Ticket Report</span>
                              </button>
                            </div>

                          </form>

                          {/* Real-time Submissions Queue */}
                          <div className="border-t border-[#E2E0DC]/60 pt-4 space-y-2">
                            <span className="text-[10px] font-mono uppercase font-bold text-[#73847B] block">Realtime Submissions Queue ({b1TicketsList.length})</span>
                            <div className="max-h-[95px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                              {b1TicketsList.map((t) => (
                                <div key={t.id} className="flex items-center justify-between text-xs bg-[#FAF9F6]/80 px-3 py-2 rounded-lg border border-[#E2E0DC]/50 animate-fade-in">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="font-mono font-bold text-[#E69F50] flex-shrink-0">{t.id}</span>
                                    <span className="text-[#0D3133] font-medium truncate">{t.subject}</span>
                                  </div>
                                  <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                                      t.priority === "Critical" ? "bg-red-50 text-red-600" : "bg-[#E69F50]/10 text-[#E69F50]"
                                    }`}>
                                      {t.priority.toUpperCase()}
                                    </span>
                                    <span className="text-[10px] font-bold text-[#73847B]">· Open</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      </div>
                    </div>

                  </div>

                  {/* BLOCK 2: Track Ticket Journey */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[48px] items-center">
                    
                    {/* Left Panel: Screen mockup */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <div className="bg-white/80 p-1 rounded-[24px] border border-[#E2E0DC]/60 shadow-[0px_25px_70px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 relative group overflow-hidden">
                        
                        {/* Windows Bar Header */}
                        <div className="bg-[#FAF9F6] px-6 py-3.5 rounded-t-[20px] border-b border-[#E2E0DC]/70 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-400" />
                            <span className="w-3 h-3 rounded-full bg-yellow-400" />
                            <span className="w-3 h-3 rounded-full bg-green-400" />
                          </div>
                          <span className="text-xs font-mono font-medium text-[#73847B]">Live Ticket Journey Tracker — T-1021</span>
                          <div className="flex items-center gap-1 bg-[#0D3133]/5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold text-[#0D3133]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                            <span>LIVE SYNC</span>
                          </div>
                        </div>

                        {/* Workflow board area */}
                        <div className="bg-white p-6 sm:p-8 space-y-6">
                          
                          {/* Linear / Monday-style workflow pipeline step buttons */}
                          <div className="grid grid-cols-6 gap-1 bg-[#FAF9F6] p-1.5 rounded-xl border border-[#E2E0DC]/50">
                            {["Open", "Assigned", "In Progress", "Pending", "Resolved", "Closed"].map((stage) => {
                              const isCurrent = b2ActiveStage === stage;
                              const stageColors: Record<string, string> = {
                                Open: "bg-amber-500 text-white shadow-xs",
                                Assigned: "bg-blue-500 text-white shadow-xs",
                                "In Progress": "bg-[#0D3133] text-white shadow-xs",
                                Pending: "bg-[#E69F50] text-white shadow-xs",
                                Resolved: "bg-emerald-500 text-white shadow-xs",
                                Closed: "bg-slate-500 text-white shadow-xs"
                              };
                              return (
                                <button
                                  key={stage}
                                  type="button"
                                  onClick={() => setb2ActiveStage(stage)}
                                  className={`text-[9px] sm:text-[10px] font-mono font-bold py-1.5 rounded-lg transition-all text-center cursor-pointer ${
                                    isCurrent 
                                      ? `${stageColors[stage]} border border-white/10 scale-[1.03]` 
                                      : "text-[#73847B] hover:bg-[#E2E0DC]/30"
                                  }`}
                                >
                                  {stage}
                                </button>
                              );
                            })}
                          </div>

                          {/* Spotlighted Ticket Details at Selected State */}
                          <div className="bg-slate-50/60 border border-[#E2E0DC]/50 rounded-xl p-5 space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-xs text-[#E69F50] bg-[#E69F50]/10 px-2 py-0.5 rounded">T-1021</span>
                                <h4 className="text-sm font-bold text-[#0D3133] font-sans">SAML SSO Authentication Failure</h4>
                              </div>
                              <span className="text-[10px] font-mono bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded uppercase">P1 CRITICAL</span>
                            </div>

                            <p className="text-xs text-[#73847B] leading-relaxed">
                              SSO service endpoint returned <code className="bg-white px-1 py-0.5 text-red-600 border rounded font-mono text-[10px]">Error 502 Bad Gateway</code> for users trying to authenticate via Okta integration.
                            </p>

                            {/* Ticket State Stats */}
                            <div className="grid grid-cols-3 gap-3 pt-2 text-center border-t border-[#E2E0DC]/40">
                              <div className="space-y-1">
                                <span className="text-[9px] uppercase font-mono text-[#73847B] block">Current Stage</span>
                                <span className="text-xs font-bold text-[#0D3133] font-sans flex items-center justify-center gap-1">
                                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                  {b2ActiveStage}
                                </span>
                              </div>
                              <div className="space-y-1 border-l border-[#E2E0DC]/40">
                                <span className="text-[9px] uppercase font-mono text-[#73847B] block">Time Elapsed</span>
                                <span className="text-xs font-mono font-bold text-[#0D3133]">14m 32s</span>
                              </div>
                              <div className="space-y-1 border-l border-[#E2E0DC]/40">
                                <span className="text-[9px] uppercase font-mono text-[#73847B] block">SLA Target Left</span>
                                <span className="text-xs font-mono font-bold text-emerald-600">45m (94.2%)</span>
                              </div>
                            </div>
                          </div>

                          {/* Audit activity feed inside walkthrough tracker */}
                          <div className="space-y-3.5">
                            <span className="text-[10px] font-mono uppercase font-bold text-[#73847B] block">Workflow Logs / Audit Trail</span>
                            
                            <div className="space-y-2.5 font-sans">
                              {/* Open stage item */}
                              <div className="flex gap-3 text-xs leading-relaxed">
                                <span className="font-mono text-[10px] text-[#73847B] w-14 pt-0.5">10:12 AM</span>
                                <div className="flex flex-col gap-1 flex-1 relative pl-4 border-l border-amber-400">
                                  <div className="absolute top-1 left-[-4.5px] w-2.5 h-2.5 bg-amber-400 rounded-full border border-white" />
                                  <span className="text-[#0D3133] font-semibold">User created ticket via Client Portal</span>
                                  <p className="text-[#73847B] text-[11px]">System assigned tags: #authentication #okta-sso</p>
                                </div>
                              </div>

                              {/* In Progress stage item */}
                              <div className="flex gap-3 text-xs leading-relaxed">
                                <span className="font-mono text-[10px] text-[#73847B] w-14 pt-0.5">10:14 AM</span>
                                <div className={`flex flex-col gap-1 flex-1 relative pl-4 border-l ${["In Progress", "Pending", "Resolved", "Closed"].includes(b2ActiveStage) ? "border-emerald-500" : "border-[#E2E0DC]"}`}>
                                  <div className={`absolute top-1 left-[-4.5px] w-2.5 h-2.5 rounded-full border border-white ${["In Progress", "Pending", "Resolved", "Closed"].includes(b2ActiveStage) ? "bg-emerald-500" : "bg-slate-200"}`} />
                                  <span className="text-[#0D3133] font-semibold">Programmatic Escalation Triggered</span>
                                  <p className="text-[#73847B] text-[11px]">SLA warning logic notified Slack channel SRE-Alerts-Tier-1</p>
                                </div>
                              </div>

                              {/* Active highlighted step */}
                              <div className="flex gap-3 text-xs leading-relaxed">
                                <span className="font-mono text-[10px] text-[#73847B] w-14 pt-0.5">10:15 AM</span>
                                <div className="flex flex-col gap-1 flex-1 relative pl-4">
                                  <div className="absolute top-1 left-[-4.5px] w-2.5 h-2.5 bg-[#0D3133] rounded-full border border-white animate-pulse" />
                                  <span className="text-[#0D3133] font-semibold">Assigned automatically to Marcus Vance</span>
                                  <p className="text-[#73847B] text-[11px]">Active state updated automatically to: <span className="font-semibold text-[#E69F50]">{b2ActiveStage}</span></p>
                                </div>
                              </div>
                            </div>

                          </div>

                        </div>
                      </div>
                    </div>

                    {/* Right Panel: Text content */}
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
                      <div className="inline-flex items-center gap-2 bg-[#0D3133]/10 text-[#0D3133] px-3 py-1 rounded-full text-xs font-semibold font-mono">
                        <span>STAGE 02</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0D3133] animate-pulse" />
                      </div>
                      <h3 className="text-[32px] font-[600] text-[#0D3133] tracking-tight leading-tight font-sans">
                        Track Ticket Journey
                      </h3>
                      <p className="text-base text-[#73847B] leading-relaxed font-sans">
                        Monitor ticket progress from creation through final resolution. Keep agents aligned and customers updated automatically as milestones are completed.
                      </p>
                      
                      {/* Bullet point features */}
                      <ul className="space-y-3 pt-2">
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Interactive Status Boards</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Comprehensive Audit Trail Logs</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Programmatic State Synchronization</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Milestone Metrics &amp; Live Counter Displays</span>
                        </li>
                      </ul>

                      {/* Info Notice card */}
                      <div className="p-4 bg-slate-50 border border-[#E2E0DC]/60 rounded-xl text-xs text-[#73847B] flex items-start gap-2.5 font-sans leading-relaxed">
                        <Info className="w-4 h-4 text-[#E69F50] flex-shrink-0 mt-0.5" />
                        <span>Interactive Demo: Click on the pipeline blocks (assigned, in progress, resolved) inside the screenshot card to test the live updates.</span>
                      </div>
                    </div>

                  </div>

                  {/* BLOCK 3: Organize Complex Requests */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[48px] items-center">
                    
                    {/* Left Panel: Text content */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="inline-flex items-center gap-2 bg-[#E69F50]/10 text-[#E69F50] px-3 py-1 rounded-full text-xs font-semibold font-mono">
                        <span>STAGE 03</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#E69F50] animate-pulse" />
                      </div>
                      <h3 className="text-[32px] font-[600] text-[#0D3133] tracking-tight leading-tight font-sans">
                        Organize Complex Requests
                      </h3>
                      <p className="text-base text-[#73847B] leading-relaxed font-sans">
                        Structure and manage related requests efficiently. Define strict hierarchies to handle high-severity infrastructure failovers by cascading issues instantly.
                      </p>
                      
                      {/* Checklist */}
                      <ul className="space-y-3 pt-2">
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Merge redundant tickets gracefully</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Split compound tickets into discrete tickets</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Define Parent-Child cascades &amp; task dependencies</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Enforce Task Ownership with designated SLA due times</span>
                        </li>
                      </ul>

                      {/* Interactive guidance tag */}
                      <div className="p-4 bg-slate-50 border border-[#E2E0DC]/60 rounded-xl text-xs text-[#73847B] flex items-start gap-2.5 font-sans leading-relaxed">
                        <Info className="w-4 h-4 text-[#E69F50] flex-shrink-0 mt-0.5" />
                        <span>Interactive Demo: Click parent or child elements on the diagram to see dependencies and ownership cascading live.</span>
                      </div>
                    </div>

                    {/* Right Panel: Screen mockup */}
                    <div className="lg:col-span-7">
                      <div className="bg-white/80 p-1 rounded-[24px] border border-[#E2E0DC]/60 shadow-[0px_25px_70px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 relative group overflow-hidden">
                        
                        {/* Windows Header bar */}
                        <div className="bg-[#FAF9F6] px-6 py-3.5 rounded-t-[20px] border-b border-[#E2E0DC]/70 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-400" />
                            <span className="w-3 h-3 rounded-full bg-yellow-400" />
                            <span className="w-3 h-3 rounded-full bg-green-400" />
                          </div>
                          <span className="text-xs font-mono font-medium text-[#73847B]">Cascading Relationship Explorer — REALTIX Tree UI</span>
                          <span className="text-[10px] font-mono bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded border border-blue-200 uppercase font-semibold">Tree Active</span>
                        </div>

                        {/* Interactive UI Tree Screen */}
                        <div className="bg-white p-6 sm:p-8 space-y-6 relative">
                          
                          {/* Relationship Tree Connector lines on background */}
                          <div className="absolute inset-0 pointer-events-none opacity-40">
                            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                              <path d="M 120 70 V 160 H 180" fill="none" stroke="#E2E0DC" strokeWidth="2" strokeDasharray="3" />
                              <path d="M 120 70 V 270 H 180" fill="none" stroke="#E2E0DC" strokeWidth="2" strokeDasharray="3" />
                            </svg>
                          </div>

                          <div className="space-y-6 relative z-10 font-sans">
                            
                            {/* Parent level box */}
                            <div className="flex justify-start">
                              <button 
                                type="button"
                                onClick={() => setB3SelectedNode("parent")}
                                className={`w-full max-w-[420px] p-4 text-left rounded-xl border transition-all cursor-pointer ${
                                  b3SelectedNode === "parent"
                                    ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md scale-[1.01]"
                                    : "bg-white text-[#0D3133] border-[#E2E0DC] hover:bg-slate-50"
                                }`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                                    b3SelectedNode === "parent" ? "bg-white/20 text-white" : "bg-[#0D3133]/10 text-[#0D3133]"
                                  }`}>PARENT TICKET</span>
                                  <span className="text-[10px] font-mono font-bold text-red-500">P1 CASCADING INCIDENT</span>
                                </div>
                                <h4 className="text-sm font-semibold mb-1">US-EAST Databases Master Nodes Failure</h4>
                                <div className="flex items-center justify-between text-[11px] opacity-80 pt-1.5 border-t border-white/20">
                                  <span>Owner: Ops Tier-3 Pipeline</span>
                                  <span>SLA Deadline: Urgent</span>
                                </div>
                              </button>
                            </div>

                            {/* Subtask level A (Child 1) */}
                            <div className="flex justify-end">
                              <button 
                                type="button"
                                onClick={() => setB3SelectedNode("child1")}
                                className={`w-full max-w-[340px] p-4 text-left rounded-xl border transition-all cursor-pointer ${
                                  b3SelectedNode === "child1"
                                    ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md scale-[1.01]"
                                    : "bg-white text-[#0D3133] border-[#E2E0DC] hover:bg-slate-50"
                                }`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                                    b3SelectedNode === "child1" ? "bg-white/20 text-white" : "bg-[#E69F50]/10 text-[#E69F50]"
                                  }`}>SUBTASK TICKET 3A</span>
                                  <span className="text-[10px] font-mono font-bold text-emerald-500">AUTO-TRIAGED</span>
                                </div>
                                <h4 className="text-xs sm:text-sm font-semibold mb-1">Verify Secondary Sync Lag (Ready-State)</h4>
                                <div className="flex items-center justify-between text-[11px] opacity-80 pt-1.5 border-t border-[#E2E0DC]/30">
                                  <span>Owner: Austin Finch (SRE)</span>
                                  <span className="text-yellow-500">L3 Dependent</span>
                                </div>
                              </button>
                            </div>

                            {/* Subtask level B (Child 2) */}
                            <div className="flex justify-end">
                              <button 
                                type="button"
                                onClick={() => setB3SelectedNode("child2")}
                                className={`w-full max-w-[340px] p-4 text-left rounded-xl border transition-all cursor-pointer ${
                                  b3SelectedNode === "child2"
                                    ? "bg-[#0D3133] text-white border-[#0D3133] shadow-md scale-[1.01]"
                                    : "bg-white text-[#0D3133] border-[#E2E0DC] hover:bg-slate-50"
                                }`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                                    b3SelectedNode === "child2" ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"
                                  }`}>SUBTASK TICKET 3B</span>
                                  <span className="text-[10px] font-mono font-bold text-amber-500">BLOCKED</span>
                                </div>
                                <h4 className="text-xs sm:text-sm font-semibold mb-1">Re-authenticate DB replication TLS Keys</h4>
                                <div className="flex items-center justify-between text-[11px] opacity-80 pt-1.5 border-t border-[#E2E0DC]/30">
                                  <span>Owner: Marcus Vance (Security)</span>
                                  <span className="text-red-500">P1 Dependent</span>
                                </div>
                              </button>
                            </div>

                            {/* Dynamic detailed notification widget based on screen click state */}
                            <div className="p-4 bg-slate-50 border border-[#E2E0DC] rounded-xl flex flex-col gap-2 transition-all">
                              <div className="flex justify-between items-center border-b border-[#E2E0DC]/40 pb-2">
                                <span className="text-[10px] font-mono uppercase text-[#73847B] font-bold">Cascading Status Inspector</span>
                                <span className="text-[10px] text-[#0D3133] font-mono font-bold">US-EAST Node</span>
                              </div>
                              {b3SelectedNode === "parent" && (
                                <div className="space-y-1 animate-fade-in">
                                  <span className="text-xs font-semibold text-[#0D3133] block">Target Master Cluster US-EAST (Global Parent)</span>
                                  <p className="text-[11px] text-[#73847B] leading-relaxed">Resolving parent ticket resolves are cascade-transmitted to the secondary tickets. Active Block is currently: <span className="font-bold text-red-600">Locked</span></p>
                                </div>
                              )}
                              {b3SelectedNode === "child1" && (
                                <div className="space-y-1 animate-fade-in">
                                  <span className="text-xs font-semibold text-[#0D3133] block">Subtask 3A: Dependent Sync Lag validation</span>
                                  <p className="text-[11px] text-[#73847B] leading-relaxed">Owner Austin Finch handles readiness review. Blockers: None. Cascade action: <span className="font-bold text-emerald-600">Bypass</span></p>
                                </div>
                              )}
                              {b3SelectedNode === "child2" && (
                                <div className="space-y-1 animate-fade-in">
                                  <span className="text-xs font-semibold text-[#0D3133] block">Subtask 3B: TLS Keys authorization block</span>
                                  <p className="text-[11px] text-[#73847B] leading-relaxed font-sans">Blocked by network infrastructure firewall failure. Ticket hierarchy prevents closure until Parent is triage verified. status: <span className="font-bold text-amber-500">High Risk</span></p>
                                </div>
                              )}
                            </div>

                          </div>

                        </div>
                      </div>
                    </div>

                  </div>

                  {/* BLOCK 4: Gain Complete Visibility */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[48px] items-center">
                    
                    {/* Left Panel: Screen mockup */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <div className="bg-white/80 p-1 rounded-[24px] border border-[#E2E0DC]/60 shadow-[0px_25px_70px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 relative group overflow-hidden">
                        
                        {/* Windows Bar Header */}
                        <div className="bg-[#FAF9F6] px-6 py-3.5 rounded-t-[20px] border-b border-[#E2E0DC]/70 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-400" />
                            <span className="w-3 h-3 rounded-full bg-yellow-400" />
                            <span className="w-3 h-3 rounded-full bg-green-400" />
                          </div>
                          <span className="text-xs font-mono font-medium text-[#73847B]">Audit logs &amp; SLA Compliance Dashboard</span>
                          <span className="text-[10px] font-mono text-emerald-600 bg-emerald-100/60 px-2 py-0.5 rounded border border-emerald-300 font-bold uppercase">100% Audit Complete</span>
                        </div>

                        {/* Interactive Timeline Area */}
                        <div className="bg-white p-6 sm:p-8 space-y-6">
                          
                          {/* Filter Tabs */}
                          <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E0DC] pb-4">
                            {["All", "Agent Actions", "SLA Warnings", "System Automation"].map((f) => {
                              const isActive = b4Filter === f;
                              return (
                                <button
                                  key={f}
                                  type="button"
                                  onClick={() => setB4Filter(f)}
                                  className={`text-xs font-mono py-1 px-3 rounded-lg border transition-all cursor-pointer ${
                                    isActive
                                      ? "bg-[#0D3133] text-white border-[#0D3133] shadow-xs"
                                      : "bg-white text-[#73847B] border-[#E2E0DC] hover:bg-slate-50"
                                  }`}
                                >
                                  {f}
                                </button>
                              );
                            })}
                          </div>

                          {/* Dynamic timeline items list based on active filter */}
                          <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                            
                            {/* Feed Item 1 */}
                            {(b4Filter === "All" || b4Filter === "Agent Actions") && (
                              <div className="flex items-start gap-4 text-xs font-sans animate-fade-in">
                                <div className="w-8 h-8 rounded-full bg-[#E69F50]/10 text-[#E69F50] flex items-center justify-center font-bold text-[10px] border border-[#E69F50]/20 flex-shrink-0 mt-0.5">
                                  MV
                                </div>
                                <div className="space-y-1 flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[#0D3133] font-bold">Marcus Vance (Ops Level-3)</span>
                                    <span className="font-mono text-[9px] text-[#73847B]">2m ago</span>
                                  </div>
                                  <p className="text-[#73847B]">Uploaded logs file <code className="bg-slate-50 px-1 py-0.5 border rounded font-mono text-[10px]">database_logs_replica_v2.log</code> to the parent ticket reports directory.</p>
                                  <span className="inline-block text-[9px] font-mono bg-blue-50 text-blue-700 px-1 rounded font-bold uppercase">T-1021 DB Cascade</span>
                                </div>
                              </div>
                            )}

                            {/* Feed Item 2 */}
                            {(b4Filter === "All" || b4Filter === "SLA Warnings") && (
                              <div className="flex items-start gap-4 text-xs font-sans animate-fade-in">
                                <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-[10px] border border-red-200 flex-shrink-0 mt-0.5">
                                  SLA
                                </div>
                                <div className="space-y-1 flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[#0D3133] font-bold">SLA Breach Warning Trigger</span>
                                    <span className="font-mono text-[9px] text-[#73847B]">12m ago</span>
                                  </div>
                                  <p className="text-[#73847B]">Escalated Level-1 ticket to Marcus Vance's urgent triage bucket due to response threshold nearing 15 minutes.</p>
                                  <span className="inline-block text-[9px] font-mono bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-bold uppercase">Critical SLA Threshold</span>
                                </div>
                              </div>
                            )}

                            {/* Feed Item 3 */}
                            {(b4Filter === "All" || b4Filter === "System Automation") && (
                              <div className="flex items-start gap-4 text-xs font-sans animate-fade-in">
                                <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#0D3133] flex items-center justify-center font-bold text-[10px] border border-emerald-200 flex-shrink-0 mt-0.5">
                                  SYS
                                </div>
                                <div className="space-y-1 flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[#0D3133] font-bold">REALTIX Programmatic Rule Engine</span>
                                    <span className="font-mono text-[9px] text-[#73847B]">25m ago</span>
                                  </div>
                                  <p className="text-[#73847B]">Outbound webhooks successfully dispatched recovery state notifications to team Slack channel <code className="bg-slate-100 p-0.5 rounded text-slate-800 font-mono text-[10.5px]">#sre-alerts-prod</code>.</p>
                                  <span className="inline-block text-[9px] font-mono bg-emerald-50 text-emerald-700 px-1 rounded font-bold uppercase">Slack Notification Hook</span>
                                </div>
                              </div>
                            )}

                            {/* Feed Item 4 */}
                            {(b4Filter === "All" || b4Filter === "Agent Actions") && (
                              <div className="flex items-start gap-4 text-xs font-sans animate-fade-in">
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-[10px] border border-blue-200 flex-shrink-0 mt-0.5">
                                  ER
                                </div>
                                <div className="space-y-1 flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[#0D3133] font-bold">Elena Rostova (Dev Expert)</span>
                                    <span className="font-mono text-[9px] text-[#73847B]">45m ago</span>
                                  </div>
                                  <p className="text-[#73847B]">Re-verified OAuth handshake parameters on child SAML tickets block to resolve external service timeout problems.</p>
                                  <span className="inline-block text-[9px] font-mono bg-[#E2E0DC]/40 text-[#0D3133] px-1 rounded font-bold uppercase">SSO Authorization Audit</span>
                                </div>
                              </div>
                            )}

                          </div>

                        </div>
                      </div>
                    </div>

                    {/* Right Panel: Text content */}
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
                      <div className="inline-flex items-center gap-2 bg-[#0D3133]/10 text-[#0D3133] px-3 py-1 rounded-full text-xs font-semibold font-mono">
                        <span>STAGE 04</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0D3133] animate-pulse" />
                      </div>
                      <h3 className="text-[32px] font-[600] text-[#0D3133] tracking-tight leading-tight font-sans">
                        Gain Complete Visibility
                      </h3>
                      <p className="text-base text-[#73847B] leading-relaxed font-sans">
                        Keep track of every ticket interaction and activity. Retain legally defensible audit histories and work logs to facilitate incident postmortems effortlessly.
                      </p>
                      
                      {/* Features Bullet Checklist */}
                      <ul className="space-y-3 pt-2">
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Work logs recording exact agent efforts</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Complete history tracking for auditing purposes</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>Subsecond Activity Timelines</span>
                        </li>
                        <li className="flex items-start gap-2.5 text-sm text-[#0D3133] font-medium font-sans">
                          <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                          <span>SLA alert tracking &amp; failure traces logs</span>
                        </li>
                      </ul>

                      {/* Info Notice card */}
                      <div className="p-4 bg-slate-50 border border-[#E2E0DC]/60 rounded-xl text-xs text-[#73847B] flex items-start gap-2.5 font-sans leading-relaxed">
                        <Info className="w-4 h-4 text-[#E69F50] flex-shrink-0 mt-0.5" />
                        <span>Interactive Demo: Click the category filters (Agent Actions, SLA Warnings, System Automation) above the activity log to filter events dynamically.</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 4: AI AUTOMATION SHOWCASE */}
            <section id="ai-automation-section" className="w-full text-white pt-[72px] pb-[72px] md:pt-[72px] md:pb-[72px] px-6 lg:px-12 relative overflow-hidden bg-gradient-to-r from-[#071E1F] via-[#0D3133] to-[#164347]">
              
              {/* Massive background radial ambient glow overlays (Orange and white blur circles) */}
              <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] rounded-full bg-[#E69F50] opacity-[0.06] blur-[150px] pointer-events-none" />
              <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-white opacity-[0.03] blur-[130px] pointer-events-none" />
              
              {/* Laser path pattern lines at 5% opacity */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
              <div className="absolute left-[30%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
              
              {/* Fine system grid mesh at 6% */}
              <div className="absolute inset-0 realtix-grid-texture-dark opacity-6 pointer-events-none z-0" />

              <div className="max-w-[1240px] mx-auto relative z-10">
                
                {/* Section Header */}
                <div className="mb-8 space-y-4 animate-fade-in text-left">
                  <span className="inline-block px-4 py-1.5 bg-white/8.5 border border-white/10 rounded-full text-xs font-mono font-semibold text-[#E69F50] uppercase tracking-wider">
                    AI AUTOMATION
                  </span>
                  <h2 className="text-[44px] font-[600] text-white tracking-tight leading-tight max-w-[700px] font-sans">
                    Let AI Reduce Manual Work
                  </h2>
                  <p className="text-[18px] leading-[1.7] text-white/75 font-[400] max-w-[700px] font-sans">
                    Automate repetitive tasks, summarize conversations, prioritize tickets, and help teams resolve issues faster with deep contextual awareness.
                  </p>
                </div>

                {/* Main Grid: LEFT Capability Cards (45%), RIGHT Workspace (55%) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[48px] items-stretch">
                  
                  {/* Left Side: Staggered Capability Cards */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    
                    {[
                      {
                        stepId: 0,
                        title: "AI Summary Generation",
                        description: "Automatically convert multi-thread conversations into concise, human-readable summaries.",
                        icon: FileText,
                        badge: "Summary"
                      },
                      {
                        stepId: 1,
                        title: "AI Prioritization",
                        description: "Predict business urgency and dynamically escalate critical incidents using vector similarity.",
                        icon: Sliders,
                        badge: "Prioritization"
                      },
                      {
                        stepId: 2,
                        title: "Auto Categorization",
                        description: "Map unstructured ingress payloads, emails, and chats into correct routing queues automatically.",
                        icon: Layers,
                        badge: "Routing"
                      },
                      {
                        stepId: 3,
                        title: "Personalized Suggestions",
                        description: "Instantly surface related system runbooks, resolving KB manuals, and recommended SRE teams.",
                        icon: Brain,
                        badge: "Knowledge Match"
                      }
                    ].map((card) => {
                      const isMatchingCurrentPreset = aiActivePresetId === card.stepId;
                      return (
                        <div 
                          key={card.stepId}
                          onClick={() => triggerAiTriage(card.stepId)}
                          className={`group p-6 rounded-[18px] border transition-all duration-300 cursor-pointer text-left relative overflow-hidden backdrop-blur-md ${
                            isMatchingCurrentPreset 
                              ? "bg-white/[0.08] border-[#E69F50] shadow-[0_0_30px_rgba(230,159,80,0.18)] translate-x-2"
                              : "bg-white/[0.03] border-white/10 hover-glass hover:-translate-y-1.5 hover:scale-[1.01] hover:border-white/20 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)]"
                          }`}
                        >
                          {/* Decorative subtle background gradient for active states */}
                          {isMatchingCurrentPreset && (
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#E69F50]/15 to-transparent rounded-bl-full pointer-events-none" />
                          )}

                          <div className="flex items-start gap-4">
                            {/* Icon block container */}
                            <div className={`p-3 rounded-xl transition-colors ${
                              isMatchingCurrentPreset ? "bg-[#E69F50] text-white" : "bg-white/5 text-slate-300 group-hover:bg-[#E69F50]/10 group-hover:text-[#E69F50]"
                            }`}>
                              <card.icon className="w-5 h-5" />
                            </div>

                            <div className="space-y-1.5 flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-base font-semibold text-white tracking-tight">{card.title}</h4>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/5 uppercase shrink-0">
                                  {card.badge}
                                </span>
                              </div>
                              <p className="text-xs text-white/70 leading-relaxed font-sans">
                                {card.description}
                              </p>
                              
                              <div className="pt-2 flex items-center gap-1.5 text-[11px] font-mono">
                                <span className={isMatchingCurrentPreset ? "text-[#E69F50] font-bold" : "text-white/40 group-hover:text-[#E69F50] transition-colors"}>
                                  {isMatchingCurrentPreset ? "● Run Active Showcase" : "○ Click to run demo simulation"}
                                </span>
                                {isMatchingCurrentPreset && <Sparkles className="w-3 h-3 text-[#E69F50] animate-pulse" />}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                  </div>

                  {/* Right Side: Copious AI System Dashboard & Actions Tracker */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    
                    {/* Dark Glassmorphism Screenshot Frame */}
                    <div className="w-full h-full bg-white/[0.02] border border-white/10 rounded-[24px] shadow-[0px_25px_70px_rgba(0,0,0,0.4)] overflow-hidden backdrop-blur-xl flex flex-col justify-between p-1 hover:border-white/15 transition-all duration-300">
                      
                      {/* Dashboard Window Header Bar */}
                      <div className="bg-black/25 px-6 py-4 rounded-t-[20px] border-b border-white/10 flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-red-400/80" />
                          <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                          <span className="w-3 h-3 rounded-full bg-green-400/80" />
                          <span className="text-xs font-mono font-semibold text-white/50 ml-3 uppercase tracking-wider">REALTIX Cognitive Processing Suite</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-bold uppercase animate-pulse flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                            <span>CORES OK</span>
                          </span>
                          <span className="bg-[#E69F50]/15 text-[#E69F50] font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[#E69F50]/20">
                            GPT-4o/Gemini
                          </span>
                        </div>
                      </div>

                      {/* Main Interactive Workspace Surface Area */}
                      <div className="p-6 sm:p-8 space-y-6 flex-1 bg-gradient-to-b from-transparent to-black/30">
                        
                        {/* INPUT PANEL: Interactive query submit box */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-xs font-mono text-white/60">
                            <span>INGRESS WEBHOOK / EMAIL BODY PAYLOAD</span>
                            <span>CHAR COUNTER: {aiInputText.length}</span>
                          </div>
                          
                          <div className="bg-black/40 border border-white/10 rounded-xl p-3 flex items-center justify-between gap-3 shadow-inner hover:border-white/20 transition-all">
                            <input 
                              type="text"
                              value={aiInputText}
                              onChange={(e) => setAiInputText(e.target.value)}
                              placeholder="Type a custom ticket error trigger here..."
                              className="bg-transparent text-sm text-white font-sans flex-1 focus:outline-none placeholder-white/30"
                              disabled={aiIsAnalyzing}
                            />
                            
                            <button 
                              type="button"
                              onClick={() => {
                                // Dynamically infer a mock preset on typing
                                const lower = aiInputText.toLowerCase();
                                let targetPresetIndex = 0;
                                if (lower.includes("sso") || lower.includes("saml") || lower.includes("access") || lower.includes("denied")) {
                                  targetPresetIndex = 1;
                                } else if (lower.includes("billing") || lower.includes("double") || lower.includes("charged") || lower.includes("invoice")) {
                                  targetPresetIndex = 2;
                                } else if (lower.includes("webhook") || lower.includes("cpu") || lower.includes("spike")) {
                                  targetPresetIndex = 3;
                                }
                                triggerAiTriage(targetPresetIndex);
                              }}
                              className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer select-none ${
                                aiIsAnalyzing 
                                  ? "bg-white/10 text-white/50 cursor-not-allowed" 
                                  : "bg-[#E69F50] hover:bg-[#D58F40] text-white shadow-sm hover:scale-[1.03]"
                              }`}
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>{aiIsAnalyzing ? "Analyzing" : "Analyze Payload"}</span>
                            </button>
                          </div>

                          {/* Interactive preset selector pills */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                            <span className="text-[10px] font-mono font-semibold text-[#E69F50]/80 uppercase block pr-1">Try Presets:</span>
                            {AI_PRESETS.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => triggerAiTriage(p.id)}
                                className={`text-[10.5px] font-sans px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                                  aiActivePresetId === p.id 
                                    ? "bg-white/15 text-white border-white/30 font-semibold"
                                    : "bg-white/5 text-white/50 border-white/5 hover:bg-white/10 hover:text-white"
                                }`}
                              >
                                {p.id === 0 ? "Outlook Drop" : p.id === 1 ? "SAML SSO" : p.id === 2 ? "Double Invoicing" : "CPU Webhook"}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* AI COGNITIVE PROCESSING NETWORK VISUAL */}
                        <div className="py-4 border-y border-white/5 relative bg-white/[0.01] rounded-xl overflow-hidden min-h-[90px] flex flex-col justify-center items-center text-center">
                          {aiIsAnalyzing ? (
                            <div className="space-y-3 animate-fade-in w-full px-4">
                              <div className="flex justify-center items-center gap-4">
                                <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-ping" />
                                <div className="flex gap-1.5 items-center justify-center">
                                  <div className="w-1.5 h-5 bg-[#E69F50] rounded-full animate-bounce delay-100" />
                                  <div className="w-1.5 h-7 bg-[#E69F50] rounded-full animate-bounce delay-200" />
                                  <div className="w-1.5 h-5 bg-[#E69F50] rounded-full animate-bounce delay-300" />
                                </div>
                                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
                              </div>
                              <div className="font-mono text-[10px] tracking-[1.5px] text-[#E69F50]/90 uppercase font-bold blink leading-normal">
                                VECTORIZING TOKEN DICTIONARY &amp; INFERRING KEP-LEVEL PRIORITIES...
                              </div>
                              
                              {/* Glowing digital pipeline line */}
                              <div className="w-full max-w-[320px] mx-auto h-[2px] bg-white/10 rounded-full overflow-hidden relative">
                                <div className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-transparent via-[#E69F50] to-transparent w-20 animate-slide" />
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-1.5 py-1.5 animate-fade-in">
                              <div className="flex items-center justify-center gap-2 text-emerald-400">
                                <CheckCircle2 className="w-4.5 h-4.5" />
                                <span className="text-xs font-bold font-mono uppercase tracking-wider">Semantic Processing Chain Steady</span>
                              </div>
                              <p className="text-[11px] text-white/50 max-w-[450px] mx-auto">
                                Tokenized weights aligned. Auto execution sequence mapped against historical agent resolutions logs.
                              </p>
                            </div>
                          )}
                        </div>

                        {/* OUTPUT PANEL: Displaying parsed values matching presets */}
                        <div className="space-y-4">
                          <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest block font-bold">AUTOMATION EXTRACTION REPORT</span>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            {/* Summary output with sparkle indicator */}
                            <div className="bg-black/25 border border-white/5 rounded-xl p-4.5 flex flex-col justify-between h-full min-h-[105px] hover:border-white/10 transition-colors">
                              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                                <span className="text-[9.5px] font-mono text-white/40 uppercase font-bold tracking-wider">Gen-AI Conversational Summary</span>
                                <Sparkles className="w-3.5 h-3.5 text-[#E69F50]" />
                              </div>
                              <p className="text-[12.5px] text-white/90 leading-relaxed font-sans pt-2">
                                {aiStepCompleted >= 1 ? AI_PRESETS[aiActivePresetId].summary : <span className="text-white/20 italic font-mono text-xs">Waiting for tokenizer...</span>}
                              </p>
                            </div>

                            {/* Classification output grids */}
                            <div className="grid grid-cols-2 gap-2">
                              
                              {/* Predicted Category */}
                              <div className="bg-black/25 border border-white/5 rounded-xl p-3 flex flex-col justify-between hover:border-white/10 transition-colors">
                                <span className="text-[9px] font-mono text-white/40 uppercase font-bold">Category</span>
                                <span className={`text-[12.5px] font-bold tracking-tight block ${aiStepCompleted >= 2 ? "text-white" : "text-white/15"}`}>
                                  {aiStepCompleted >= 2 ? AI_PRESETS[aiActivePresetId].category : "--"}
                                </span>
                              </div>

                              {/* Predicted Priority badge */}
                              <div className="bg-black/25 border border-white/5 rounded-xl p-3 flex flex-col justify-between hover:border-white/10 transition-colors">
                                <span className="text-[9px] font-mono text-white/40 uppercase font-bold">Priority urgent</span>
                                <div>
                                  {aiStepCompleted >= 3 ? (
                                    <span className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                                      AI_PRESETS[aiActivePresetId].priority === "Critical" 
                                        ? "bg-red-500/20 text-red-300 border border-red-500/30" 
                                        : AI_PRESETS[aiActivePresetId].priority === "High" 
                                        ? "bg-[#E69F50]/20 text-[#E69F50] border border-[#E69F50]/30"
                                        : AI_PRESETS[aiActivePresetId].priority === "Medium"
                                        ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                        : "bg-slate-500/20 text-slate-300 border border-slate-500/30"
                                    }`}>
                                      {AI_PRESETS[aiActivePresetId].priority}
                                    </span>
                                  ) : (
                                    <span className="text-white/15 text-xs font-mono">--</span>
                                  )}
                                </div>
                              </div>

                              {/* Target Dispatch SLA Agent team */}
                              <div className="bg-black/25 border border-white/5 rounded-xl p-3 flex flex-col justify-between hover:border-white/10 transition-colors">
                                <span className="text-[9px] font-mono text-white/40 uppercase font-bold">Assigned Queue</span>
                                <span className={`text-[11px] font-semibold truncate block ${aiStepCompleted >= 5 ? "text-white" : "text-white/15"}`}>
                                  {aiStepCompleted >= 5 ? AI_PRESETS[aiActivePresetId].agent : "--"}
                                </span>
                              </div>

                              {/* Recommended Article */}
                              <div className="bg-black/25 border border-white/5 rounded-xl p-3 flex flex-col justify-between hover:border-white/10 transition-colors">
                                <span className="text-[9px] font-mono text-white/40 uppercase font-bold">KB Reference Match</span>
                                <span className={`text-[11px] font-semibold truncate block ${aiStepCompleted >= 4 ? "text-[#E69F50]" : "text-white/15"}`}>
                                  {aiStepCompleted >= 4 ? AI_PRESETS[aiActivePresetId].article : "--"}
                                </span>
                              </div>

                            </div>

                          </div>

                          {/* Confidence Rating Score */}
                          <div className="bg-black/30 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center font-mono font-bold text-xs text-[#E69F50]">
                                {aiStepCompleted >= 1 ? `${AI_PRESETS[aiActivePresetId].confidence}%` : "0%"}
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-xs font-bold text-white block">AI Cognitive Confidence Rating</span>
                                <p className="text-[10px] text-white/40">Probability weight deduced over cumulative historical operations logs</p>
                              </div>
                            </div>
                            
                            {/* Confidence bar meter */}
                            <div className="w-full sm:w-[200px] h-2 bg-white/10 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-[#E69F50] to-emerald-400 transition-all duration-1000" 
                                style={{ width: aiStepCompleted >= 1 ? `${AI_PRESETS[aiActivePresetId].confidence}%` : "0%" }}
                              />
                            </div>
                          </div>

                        </div>

                      </div>

                      {/* Bottom Deck: FLOATING PIPELINE STATUS CARDS (Sequential lighting logic) */}
                      <div className="bg-black/40 p-4 rounded-b-[20px] border-t border-white/10">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/30 block mb-3 pl-2">Sequence Handshake Timeline Tracker</span>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                          {[
                            { step: 1, label: "AI Summary Generated" },
                            { step: 2, label: "Category Assigned" },
                            { step: 3, label: "Priority Updated" },
                            { step: 4, label: "Knowledge Match Found" },
                            { step: 5, label: "Suggested Resolution Sent" }
                          ].map((log) => {
                            const isDone = aiStepCompleted >= log.step;
                            return (
                              <div 
                                key={log.step}
                                className={`p-2.5 rounded-lg border transition-all duration-300 flex items-center gap-2 ${
                                  isDone 
                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.12)]" 
                                    : "bg-white/[0.02] border-white/5 text-white/20"
                                }`}
                              >
                                <div className={`w-4 h-4 rounded-full flex items-center justify-center font-mono text-[9px] font-bold ${
                                  isDone ? "bg-emerald-500 text-black" : "bg-white/5 text-white/30"
                                }`}>
                                  {isDone ? "✓" : log.step}
                                </div>
                                <span className="text-[10.5px] font-sans font-medium leading-none tracking-tight truncate">
                                  {log.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 5: INCIDENT REPORTING ANALYTICS */}
            <section id="incident-reporting-analytics-section" className="w-full text-[#0D3133] pt-[78px] pb-[78px] md:pt-[90px] md:pb-[90px] lg:pt-[100px] lg:pb-[100px] px-6 lg:px-12 relative overflow-hidden bg-[#FAFAF9]">
              
              {/* Soft blurred ambient light circle overlays (Orange and Teal blend) */}
              <div className="absolute top-[15%] right-[5%] w-[500px] h-[500px] rounded-full bg-[#E69F50]/6 blur-[120px] pointer-events-none z-0" />
              <div className="absolute bottom-[15%] left-[5%] w-[450px] h-[450px] rounded-full bg-[#164347]/4 blur-[100px] pointer-events-none z-0" />
              
              {/* Microscopic dot lattice background pattern at 4% opacity */}
              <div 
                className="absolute inset-0 pointer-events-none z-0" 
                style={{ 
                  backgroundImage: "radial-gradient(#0D3133 1px, transparent 1px)", 
                  backgroundSize: "24px 24px",
                  opacity: 0.04
                }} 
              />
              
              <div className="max-w-[1240px] mx-auto relative z-10">
                
                {/* Section Header */}
                <div className="mb-8 space-y-4 animate-fade-in text-left">
                  <span className="inline-block px-4 py-1.5 bg-[#E69F50]/8 border border-[#E69F50]/15 rounded-full text-xs font-mono font-semibold text-[#E69F50] uppercase tracking-wider">
                    INCIDENT REPORTING
                  </span>
                  <h2 className="text-[44px] font-[600] text-[#0D3133] tracking-tight leading-tight max-w-[700px] font-sans">
                    Track Critical Incidents With Better Visibility
                  </h2>
                  <p className="text-[18px] leading-[1.7] text-[#73847B] font-[400] max-w-[720px] font-sans">
                    Monitor high-priority issues with incident analytics, escalation tracking, SLA visibility, and resolution insights to maintain clean MTTR logs automatically.
                  </p>
                </div>

                {/* Main Split Layout: LEFT (Capability Cards 40%), RIGHT (Dashboard 60%) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  
                  {/* Left Side (40% width / lg:col-span-5): Staggered Capability Cards */}
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    {[
                      {
                        id: 0,
                        title: "Priority Tracking",
                        description: "Monitor L1, L2 and L3 ticket priorities in real-time.",
                        icon: Sliders,
                        tag: "Volume"
                      },
                      {
                        id: 1,
                        title: "Escalation Visibility",
                        description: "Track incident escalation routes and approaching SLA breach limits.",
                        icon: ShieldAlert,
                        tag: "SLA Limit"
                      },
                      {
                        id: 2,
                        title: "Resolution Metrics",
                        description: "Analyze resolve speeds, historical postmortems, and core systems uptime trends.",
                        icon: Clock,
                        tag: "MTTR Uptime"
                      },
                      {
                        id: 3,
                        title: "Incident Analytics",
                        description: "Perform root-cause isolation and capture recurring issues before they impact customers.",
                        icon: TrendingUp,
                        tag: "Trend Intelligence"
                      }
                    ].map((card, idx) => {
                      const isFocused = incActiveCard === card.id;
                      return (
                        <div 
                          key={card.id}
                          id={`inc-card-${card.id}`}
                          onClick={() => {
                            setIncActiveCard(card.id);
                            // Adjust targeted weeks for contextual data focus
                            if (card.id === 0) setIncSelectedWeek(5);
                            if (card.id === 1) setIncSelectedWeek(4);
                            if (card.id === 2) setIncSelectedWeek(3);
                            if (card.id === 3) setIncSelectedWeek(2);
                          }}
                          style={{ animationDelay: `${idx * 100}ms` }}
                          className={`group p-6 rounded-[18px] border transition-all duration-300 cursor-pointer text-left relative overflow-hidden backdrop-blur-sm animate-fade-in ${
                            isFocused 
                              ? "bg-white border-[#E69F50] shadow-[0_12px_28px_rgba(230,159,80,0.08)] translate-x-1.5"
                              : "bg-white/70 border-slate-200/60 hover:bg-white hover:-translate-y-1.5 hover:scale-[1.02] hover:border-slate-300 hover:shadow-[0_12px_24px_rgba(0,0,0,0.03)]"
                          }`}
                        >
                          {isFocused && (
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#E69F50]/10 to-transparent rounded-bl-full pointer-events-none" />
                          )}

                          <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-xl transition-colors ${
                              isFocused ? "bg-[#0D3133] text-white" : "bg-[#0D3133]/5 text-[#0D3133] group-hover:bg-[#E69F50]/10 group-hover:text-[#E69F50]"
                            }`}>
                              <card.icon className="w-5 h-5" />
                            </div>

                            <div className="space-y-1 flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-base font-semibold text-[#0D3133] tracking-tight">{card.title}</h4>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-[#73847B] border border-slate-200/60 uppercase shrink-0 font-bold">
                                  {card.tag}
                                </span>
                              </div>
                              <p className="text-sm text-[#73847B] leading-relaxed font-sans font-normal">
                                {card.description}
                              </p>
                              
                              <div className="pt-2 flex items-center gap-1.5 text-[11px] font-mono">
                                <span className={isFocused ? "text-[#E69F50] font-bold animate-pulse" : "text-[#73847B]/50 group-hover:text-[#E69F50] transition-colors font-medium"}>
                                  {isFocused ? "● Focus View Locked" : "○ Focus analytics category"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Side (60% width / lg:col-span-7): Large Analytics Dashboard */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    
                    {/* Glassmorphic dashboard container */}
                    <div className="w-full bg-white/75 border border-slate-200/70 rounded-[24px] shadow-[0px_25px_70px_rgba(0,0,0,0.06)] backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 hover:border-slate-300 transition-all duration-300">
                      
                      {/* Dashboard Window Header Bar */}
                      <div className="flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-5">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                          <span className="text-xs font-mono font-semibold text-slate-400 ml-2 uppercase tracking-wider">REALTIX Operational Telemetry Hub</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 font-mono font-bold uppercase animate-pulse flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-emerald-500 inline-block animate-ping" />
                            <span>Active Stream</span>
                          </span>
                          <span className="text-[11.5px] font-mono font-bold text-[#E69F50] bg-[#E69F50]/5 px-2.5 py-1 rounded-md border border-[#E69F50]/15">
                            SLA Compliance: 98.3%
                          </span>
                        </div>
                      </div>

                      {/* TOP LEVEL METRICS GRID */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                          {
                            id: 0,
                            label: "Critical Incidents",
                            val: incCountCritical > 0 ? WEEK_DATA[incSelectedWeek].count : 0,
                            trend: "+12%",
                            trendVal: "up",
                            sub: "93.4% SLA Target",
                            theme: "amber"
                          },
                          {
                            id: 1,
                            label: "Escalated Issues",
                            val: incCountEscalated > 0 ? WEEK_DATA[incSelectedWeek].escalated : 0,
                            trend: "-6%",
                            trendVal: "down",
                            sub: "L1 / L2 queues",
                            theme: "teal"
                          },
                          {
                            id: 2,
                            label: "Average Resolution",
                            val: incCountResolution > 0 ? `${WEEK_DATA[incSelectedWeek].resolutionTime}h` : "4.2h",
                            trend: "-18%",
                            trendVal: "down",
                            sub: "MTTR Response",
                            theme: "sage"
                          },
                          {
                            id: 3,
                            label: "SLA Breaches",
                            val: incCountSla > 0 ? (WEEK_DATA[incSelectedWeek].l1 - 1) : 0,
                            trend: "Stable",
                            trendVal: "ok",
                            sub: "98.3% compliance",
                            theme: "red"
                          }
                        ].map((tile, idx) => {
                          const isCardFocused = incActiveCard === tile.id;
                          return (
                            <div
                              key={tile.id}
                              onClick={() => setIncActiveCard(tile.id)}
                              className={`p-4 rounded-[16px] border text-left transition-all duration-300 cursor-pointer ${
                                isCardFocused
                                  ? "bg-white border-[#E69F50] shadow-[0_8px_16px_rgba(230,159,80,0.06)] translate-y-[-2px] scale-[1.03]"
                                  : "bg-slate-50/70 border-slate-200/50 hover:bg-white hover:-translate-y-1 hover:shadow-sm"
                              }`}
                            >
                              <span className="text-[9.5px] font-mono text-[#73847B] font-bold block truncate uppercase tracking-widest">{tile.label}</span>
                              <div className="flex items-baseline gap-1 mt-1.5">
                                <span className="text-xl font-bold text-[#0D3133] font-sans tracking-tight">{tile.val}</span>
                                {tile.trendVal === "up" && (
                                  <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-amber-500/10 text-amber-600 border border-amber-500/10 font-bold shrink-0">
                                    {tile.trend}
                                  </span>
                                )}
                                {tile.trendVal === "down" && (
                                  <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-emerald-500/10 text-emerald-600 border border-emerald-500/10 font-bold shrink-0">
                                    {tile.trend}
                                  </span>
                                )}
                                {tile.trendVal === "ok" && (
                                  <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-slate-500/10 text-slate-500 border border-slate-500/10 font-bold shrink-0">
                                    {tile.trend}
                                  </span>
                                )}
                              </div>
                              <span className="text-[9px] text-[#73847B]/80 block mt-1 tracking-tight truncate font-mono">{tile.sub}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* MIDDLE SEGMENT: TREND GRAPH & HEAT MAP GRID */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                        
                        {/* 1. Incident Trend Graph Column (Weekly volume) */}
                        <div className="md:col-span-7 bg-slate-50/50 border border-slate-100 rounded-xl p-5 text-left flex flex-col justify-between relative overflow-hidden group">
                          <div className="flex justify-between items-center mb-3">
                            <div className="space-y-0.5">
                              <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider block">Weekly Count Trend</span>
                              <h5 className="text-sm font-semibold text-[#0D3133]">Incident Operations Volume</h5>
                            </div>
                            <span className="text-[10.5px] font-mono text-[#E69F50] bg-[#E69F50]/5 px-2 py-0.5 rounded border border-[#E69F50]/15">
                              Hover points to cycle weeks
                            </span>
                          </div>

                          {/* Interactive Area Curve SVG Chart */}
                          <div className="relative w-full h-[160px] flex items-center justify-center mt-2">
                            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 160" preserveAspectRatio="none">
                              
                              <defs>
                                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#E69F50" stopOpacity="0.18" />
                                  <stop offset="100%" stopColor="#E69F50" stopOpacity="0.01" />
                                </linearGradient>
                              </defs>

                              {/* Scale grids */}
                              <line x1="10" y1="120" x2="490" y2="120" stroke="#E2E0DC" strokeWidth="0.8" strokeDasharray="4,4" />
                              <line x1="10" y1="80" x2="490" y2="80" stroke="#E2E0DC" strokeWidth="0.8" strokeDasharray="4,4" />
                              <line x1="10" y1="40" x2="490" y2="40" stroke="#E2E0DC" strokeWidth="0.8" strokeDasharray="4,4" />

                              {/* Labels */}
                              <text x="4" y="123" className="text-[8px] font-mono fill-slate-400">10</text>
                              <text x="4" y="83" className="text-[8px] font-mono fill-slate-400">20</text>
                              <text x="4" y="43" className="text-[8px] font-mono fill-slate-400">30</text>

                              {/* Filled Trend Gradient */}
                              <path 
                                d="M 20,160 L 20,120 M 20,120 C 45,110 85,100 110,95 C 135,90 175,80 200,82 C 225,84 265,98 290,95 C 315,92 355,60 380,55 C 405,50 445,58 470,62 L 470,160 Z" 
                                fill="url(#trendGradient)" 
                                className="transition-all duration-300"
                              />

                              {/* Main Spline line */}
                              <path 
                                d="M 20,120 C 45,110 85,100 110,95 C 135,90 175,80 200,82 C 225,84 265,98 290,95 C 315,92 355,60 380,55 C 405,50 445,58 470,62" 
                                fill="none" 
                                stroke="#E69F50" 
                                strokeWidth="2.5" 
                                strokeLinecap="round"
                              />

                              {/* Dynamic Vertical Guideline */}
                              {(() => {
                                const xVal = 20 + incSelectedWeek * 90;
                                return (
                                  <line 
                                    x1={xVal} 
                                    y1="10" 
                                    x2={xVal} 
                                    y2="150" 
                                    stroke="#E69F50" 
                                    strokeWidth="1.2" 
                                    strokeDasharray="3,3" 
                                    className="transition-all duration-300 pointer-events-none"
                                  />
                                );
                              })()}

                              {/* Interaction nodes */}
                              {[
                                { idx: 0, x: 20, y: 120, label: "W1" },
                                { idx: 1, x: 110, y: 95, label: "W2" },
                                { idx: 2, x: 200, y: 82, label: "W3" },
                                { idx: 3, x: 290, y: 95, label: "W4" },
                                { idx: 4, x: 380, y: 55, label: "W5" },
                                { idx: 5, x: 470, y: 62, label: "W6" }
                              ].map((pt) => {
                                const isSelectedPt = incSelectedWeek === pt.idx;
                                return (
                                  <g 
                                    key={pt.idx}
                                    onMouseEnter={() => setIncSelectedWeek(pt.idx)}
                                    className="cursor-pointer"
                                  >
                                    <circle 
                                      cx={pt.x} 
                                      cy={pt.y} 
                                      r={isSelectedPt ? "7" : "4.5"} 
                                      fill={isSelectedPt ? "#E69F50" : "#FFFFFF"} 
                                      stroke={isSelectedPt ? "#FFFFFF" : "#E2E0DC"} 
                                      strokeWidth={isSelectedPt ? "2.5" : "1.8"}
                                      className="transition-all duration-300 drop-shadow-sm" 
                                    />
                                    <circle 
                                      cx={pt.x} 
                                      cy={pt.y} 
                                      r="15" 
                                      fill="transparent" 
                                    />
                                    <text 
                                      x={pt.x} 
                                      y="155" 
                                      textAnchor="middle" 
                                      className={`text-[9.5px] font-mono ${isSelectedPt ? "fill-[#0D3133] font-bold" : "fill-slate-400"}`}
                                    >
                                      {pt.label}
                                    </text>
                                  </g>
                                );
                              })}
                            </svg>

                            {/* Hover Tooltip display card overlay */}
                            <div className="absolute top-[5px] right-[5px] bg-[#0D3133] border border-white/10 text-white px-3 py-2 rounded-lg text-[10px] font-mono shadow-md pointer-events-none min-w-[130px] flex flex-col">
                              <span className="text-[#E69F50] font-bold border-b border-white/15 pb-1">WEEK {incSelectedWeek + 1} METRICS</span>
                              <span className="mt-1.5 flex justify-between gap-2">
                                <span className="text-white/60">Total volume:</span>
                                <span className="font-bold text-white">{WEEK_DATA[incSelectedWeek].count}</span>
                              </span>
                              <span className="flex justify-between gap-2">
                                <span className="text-white/60">Escalated:</span>
                                <span className="font-bold text-white">{WEEK_DATA[incSelectedWeek].escalated}</span>
                              </span>
                              <span className="flex justify-between gap-2">
                                <span className="text-white/60">Mean MTTR:</span>
                                <span className="font-bold text-white">{WEEK_DATA[incSelectedWeek].resolutionTime}h</span>
                              </span>
                            </div>

                          </div>

                        </div>

                        {/* 2. Priority Heat Map Column (L1: Orange, L2: Teal, L3: Sage) */}
                        <div className="md:col-span-5 bg-slate-50/50 border border-slate-100 rounded-xl p-5 text-left flex flex-col justify-between">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider block">Priority Matrix</span>
                            <h5 className="text-sm font-semibold text-[#0D3133]">Priority Heat Map</h5>
                          </div>

                          {/* Matrix distribution blocks */}
                          <div className="space-y-4 my-3">
                            {[
                              { label: "L1 Priority (Orange Accent)", list: [4, 5, 7, 4, 9, 8], color: "bg-[#E69F50]", key: "L1" },
                              { label: "L2 Priority (Teal Accent)", list: [6, 8, 9, 10, 11, 10], color: "bg-[#164347]", key: "L2" },
                              { label: "L3 Priority (Sage Accent)", list: [4, 6, 6, 4, 6, 6], color: "bg-[#73847B]", key: "L3" }
                            ].map((row) => {
                              return (
                                <div key={row.key} className="space-y-1.5">
                                  <div className="flex justify-between text-xs font-mono">
                                    <span className="text-[#0D3133] font-semibold flex items-center gap-1.5">
                                      <span className={`w-2 h-2 rounded-full ${row.color}`} />
                                      {row.key} High/Medium/Low
                                    </span>
                                    <span className="text-[#73847B]/90 font-bold">Vol: {row.list[incSelectedWeek]} cases</span>
                                  </div>
                                  
                                  {/* Grid representation */}
                                  <div className="grid grid-cols-6 gap-1 px-0.5">
                                    {row.list.map((val, stepIdx) => {
                                      const isActiveWeekCell = incSelectedWeek === stepIdx;
                                      
                                      const maxOfThisRow = Math.max(...row.list);
                                      const ratio = val / maxOfThisRow;
                                      const bgOpacity = ratio * 0.8 + 0.15;

                                      return (
                                        <div
                                          key={stepIdx}
                                          onMouseEnter={() => setIncSelectedWeek(stepIdx)}
                                          className={`h-7 rounded-[4px] cursor-pointer transition-all duration-300 relative ${row.color} ${
                                            isActiveWeekCell 
                                              ? "ring-2 ring-emerald-400 ring-offset-1 scale-[1.08] z-10 shadow-sm" 
                                              : "hover:scale-105"
                                          }`}
                                          style={{ opacity: bgOpacity }}
                                        >
                                          <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono text-white font-bold pointer-events-none">
                                            {val}
                                          </span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Matrix Legend indicators */}
                          <div className="flex items-center justify-between text-[8.5px] font-mono text-[#73847B] border-t border-slate-100 pt-2 pb-0.5">
                            <span className="uppercase">Weeks: W1 → W6</span>
                            <span className="uppercase flex items-center gap-1">
                              <span>Low Count</span>
                              <span className="inline-block w-8 h-2 bg-gradient-to-r from-slate-200 to-slate-800 rounded" />
                              <span>High Concentration</span>
                            </span>
                          </div>

                        </div>

                      </div>

                      {/* BOTTOM SEGMENTS: ESCALATION PATHS & RESOLUTION MTTR LIMITS */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        
                        {/* 1. Escalation chart Dynamics */}
                        <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-5 text-left space-y-3">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider block">Routing Dynamics</span>
                            <h5 className="text-sm font-semibold text-[#0D3133]">Department Escalation Performance</h5>
                          </div>

                          <div className="space-y-3 pt-2">
                            {[
                              { label: "Core Platforms & DevOps infra", rate: 84, val: "10m dispatch SLA" },
                              { label: "SAML SSO Security Group", rate: 96, val: "Subsecond failover" },
                              { label: "Outlook Email Hub Desk", rate: 71, val: "Tier 2 auto-route" },
                              { label: "Annual Billing Pipeline Engine", rate: 89, val: "FinOps Audit ready" }
                            ].map((esc, i) => (
                              <div key={i} className="space-y-1 text-xs">
                                <div className="flex justify-between items-center text-slate-705">
                                  <span className="font-sans font-medium">{esc.label}</span>
                                  <span className="font-mono font-bold text-[#0D3133]">{esc.rate}% resolution on first dispatch</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="flex-1 h-1.5 bg-slate-200/50 rounded-full overflow-hidden">
                                    <div 
                                      className="h-full bg-gradient-to-r from-[#164347] to-[#E69F50] rounded-full transition-all duration-1000" 
                                      style={{ width: `${esc.rate}%` }}
                                    />
                                  </div>
                                  <span className="text-[9px] font-mono text-[#73847B] shrink-0 font-bold whitespace-nowrap bg-white px-2 py-0.5 rounded border border-slate-200/60">{esc.val}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 2. Resolution SLA Targets vs Actuals Timeline */}
                        <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-5 text-left space-y-3">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono text-[#73847B] font-bold uppercase tracking-wider block">MTTR Tracking</span>
                            <h5 className="text-sm font-semibold text-[#0D3133]">Resolution SLA Target vs Actuals</h5>
                          </div>

                          <div className="space-y-3.5 pt-2">
                            {[
                              { p: "L1 High (Orange Accent)", target: 2.0, actual: 1.8, barCol: "bg-[#E69F50]" },
                              { p: "L2 Medium (Teal Accent)", target: 4.0, actual: 3.4, barCol: "bg-[#164347]" },
                              { p: "L3 Low (Sage Accent)", target: 8.0, actual: 5.5, barCol: "bg-[#73847B]" }
                            ].map((res, i) => {
                              const targetPercent = (res.target / 10) * 100;
                              const actualPercent = (res.actual / 10) * 100;

                              return (
                                <div key={i} className="space-y-1.5 text-xs">
                                  <div className="flex justify-between font-medium">
                                    <span className="text-slate-707">{res.p} incident category</span>
                                    <span className="font-mono text-[11px] text-[#0D3133] font-bold">MTTR Speed: {res.actual}h vs SLA {res.target}h Limit</span>
                                  </div>

                                  <div className="space-y-1 pl-1 border-l-2 border-slate-200">
                                    {/* SLA Limit Bar */}
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-[8.5px] font-mono text-slate-400 w-11 shrink-0 uppercase font-bold">SLA Limit:</span>
                                      <div className="flex-1 h-1.5 bg-slate-200/40 rounded-full">
                                        <div className="h-full bg-slate-400 opacity-60 rounded-full" style={{ width: `${targetPercent}%` }} />
                                      </div>
                                    </div>
                                    {/* Actual Bar */}
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-[8.5px] font-mono text-[#E69F50] w-11 shrink-0 uppercase font-bold">Resolved:</span>
                                      <div className="flex-1 h-1.5 bg-slate-200/40 rounded-full">
                                        <div className={`h-full ${res.barCol} rounded-full`} style={{ width: `${actualPercent}%` }} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                      </div>

                      {/* BOTTOM DECK: REALTIME OPERATIONS LOG ALERTS INGRESS FEED */}
                      <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-xl text-left space-y-3 relative overflow-hidden">
                        
                        <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block" />
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0D3133]/95">Real-time Operations Audit Ingress Log Alerts Feed</span>
                          </div>
                          <span className="text-[9.5px] font-mono text-slate-400 uppercase font-bold">Staggered Sequence Enabled</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1.5">
                          {[
                            {
                              id: 1,
                              title: "Critical Incident Detected",
                              desc: "#INC-2412: Multi-region database replication latency spikes high.",
                              time: "Just now",
                              type: "critical"
                            },
                            {
                              id: 2,
                              title: "SLA Warning",
                              desc: "#INC-4521: Memory consumption above 92% on primary SSO proxy pool.",
                              time: "2m ago",
                              type: "warning"
                            },
                            {
                              id: 3,
                              title: "Escalation Triggered",
                              desc: "SAML single sign-on lockouts assigned matching Identity SLA policies.",
                              time: "4m ago",
                              type: "escalation"
                            },
                            {
                              id: 4,
                              title: "Resolution Updated",
                              desc: "#INC-1021 SAML single sign-on auth failure resolved on-speed in 1.8h.",
                              time: "10m ago",
                              type: "success"
                            }
                          ].map((alert, logIdx) => {
                            const isSelectedAlert = incActiveCard === logIdx;
                            return (
                              <div
                                key={alert.id}
                                className={`p-3 rounded-lg border text-left transition-all duration-300 flex items-start gap-2.5 ${
                                  isSelectedAlert
                                    ? "bg-white border-[#E69F50] shadow-[0_6px_12px_rgba(230,159,80,0.04)] translate-y-[-2px] scale-[1.01]"
                                    : "bg-white/40 border-slate-200/50 hover:bg-white"
                                }`}
                              >
                                <div className={`w-2.5 h-2.5 mt-1 rounded-full shrink-0 ${
                                  alert.type === "critical"
                                    ? "bg-red-500 animate-pulse"
                                    : alert.type === "warning"
                                    ? "bg-amber-500 animate-pulse"
                                    : alert.type === "escalation"
                                    ? "bg-indigo-500 animate-pulse"
                                    : "bg-emerald-500"
                                }`} />
                                
                                <div className="space-y-0.5 flex-1 min-w-0">
                                  <div className="flex justify-between items-center gap-1">
                                    <span className="text-xs font-semibold text-[#0D3133] block truncate pr-1">{alert.title}</span>
                                    <span className="text-[8.5px] font-mono text-slate-400 uppercase shrink-0 font-bold">{alert.time}</span>
                                  </div>
                                  <p className="text-[10.5px] text-[#73847B] font-sans leading-normal line-clamp-2">
                                    {alert.desc}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 6: KNOWLEDGE CENTER & SELF-SERVICE PORTAL */}
            <section id="knowledge-center-section" className="w-full text-[#0D3133] pt-[78px] pb-[78px] md:pt-[90px] md:pb-[90px] lg:pt-[100px] lg:pb-[100px] px-6 lg:px-12 relative overflow-hidden bg-white">
              
              {/* Soft blurred ambient light circle overlays (Orange and Teal blend) - 5% opacity */}
              <div className="absolute top-[20%] left-[8%] w-[500px] h-[500px] rounded-full bg-[#E69F50]/5 blur-[120px] pointer-events-none z-0" />
              <div className="absolute bottom-[25%] right-[8%] w-[450px] h-[450px] rounded-full bg-[#164347]/5 blur-[100px] pointer-events-none z-0" />
              
              {/* Microscopic dot lattice background pattern at 3% opacity */}
              <div 
                className="absolute inset-0 pointer-events-none z-0" 
                style={{ 
                  backgroundImage: "radial-gradient(#0D3133 1.5px, transparent 1.5px)", 
                  backgroundSize: "32px 32px",
                  opacity: 0.03
                }} 
              />
              
              <div className="max-w-[1240px] mx-auto relative z-10">
                
                {/* Section Header */}
                <div className="mb-8 space-y-4 animate-fade-in text-left">
                  <span className="inline-block px-4 py-1.5 bg-[#E69F50]/8 border border-[#E69F50]/15 rounded-full text-xs font-mono font-semibold text-[#E69F50] uppercase tracking-wider">
                    KNOWLEDGE CENTER
                  </span>
                  <h2 className="text-[44px] font-[600] text-[#0D3133] tracking-tight leading-tight max-w-[700px] font-sans">
                     Help Users Find Answers Faster
                  </h2>
                  <p className="text-[18px] leading-[1.7] text-[#73847B] font-[400] max-w-[720px] font-sans">
                    Provide searchable articles, community discussions, and self-service tools to reduce repetitive support requests.
                  </p>
                </div>

                {/* Main Split Layout: LEFT (Capability Cards 45%), RIGHT (Self-Service Portal Dashboard 55%) */}
                <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
                  
                  {/* Left Side (45% width): Staggered Capability Cards */}
                  <div className="w-full lg:w-[42%] flex-shrink-0 flex flex-col gap-4">
                    {[
                      {
                        id: 0,
                        title: "Searchable Articles",
                        description: "Allow users to instantly search and find relevant support content.",
                        hasDualIcon: true,
                        tag: "Instant Indexing"
                      },
                      {
                        id: 1,
                        title: "Knowledge Categories",
                        description: "Organize content into structured categories for rapid search navigation.",
                        hasDualIcon: false,
                        icon: BookOpen,
                        tag: "Smart Hierarchy"
                      },
                      {
                        id: 2,
                        title: "Community Forums",
                        description: "Enable users to collaborate, raise Q&As, and resolve issues crowdsourced.",
                        hasDualIcon: false,
                        icon: Users,
                        tag: "Peer Network"
                      },
                      {
                        id: 3,
                        title: "AI Search Assistance",
                        description: "Provide intelligent recommendations and prompt-driven support answers.",
                        hasDualIcon: false,
                        icon: Sparkles,
                        tag: "Copilot Assist"
                      }
                    ].map((card, idx) => {
                      const isFocused = kcActiveCard === card.id;
                      return (
                        <div 
                          key={card.id}
                          id={`kc-card-${card.id}`}
                          onClick={() => {
                            setKcActiveCard(card.id);
                            if (card.id === 0) setKcSearchQuery("");
                            if (card.id === 1) setKcSearchQuery("Support");
                            if (card.id === 2) setKcSearchQuery("Help");
                            if (card.id === 3) setKcSearchQuery("VPN Configuration");
                          }}
                          style={{ animationDelay: `${idx * 100}ms` }}
                          className={`group p-6 rounded-[18px] border transition-all duration-300 cursor-pointer text-left relative overflow-hidden backdrop-blur-sm animate-fade-in ${
                            isFocused 
                              ? "bg-white border-[#E69F50] shadow-[0_12px_28px_rgba(230,159,80,0.08)] translate-x-1.5"
                              : "bg-white/50 border-slate-200/50 hover:bg-white hover:-translate-y-1.5 hover:scale-[1.02] hover:border-slate-300 hover:shadow-[0_12px_24px_rgba(0,0,0,0.03)]"
                          }`}
                        >
                          {isFocused && (
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#E69F50]/10 to-transparent rounded-bl-full pointer-events-none" />
                          )}

                          <div className="flex items-start gap-5">
                            <div className={`p-3.5 rounded-xl transition-all duration-300 relative ${
                              isFocused ? "bg-[#0D3133] text-white" : "bg-[#0D3133]/5 text-[#0D3133] group-hover:bg-[#E69F50]/10 group-hover:text-[#E69F50]"
                            }`}>
                              {card.hasDualIcon ? (
                                <div className="relative w-5 h-5 flex items-center justify-center">
                                  <Search className="w-4 h-4 absolute top-0 left-0" />
                                  <FileText className="w-3.5 h-3.5 absolute bottom-0 right-0 opacity-70" />
                                </div>
                              ) : (
                                card.icon && <card.icon className="w-5 h-5" />
                              )}
                            </div>

                            <div className="space-y-1 flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-[17px] font-semibold text-[#0D3133] tracking-tight">{card.title}</h4>
                                <span className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-slate-50 text-[#73847B] border border-slate-200/60 font-bold uppercase shrink-0">
                                  {card.tag}
                                </span>
                              </div>
                              <p className="text-[13.5px] text-[#73847B] leading-relaxed font-sans font-normal">
                                {card.description}
                              </p>
                              
                              <div className="pt-2 flex items-center gap-1.5 text-[11px] font-mono">
                                <span className={isFocused ? "text-[#E69F50] font-bold" : "text-[#73847B]/50 group-hover:text-[#E69F50] transition-colors"}>
                                  {isFocused ? "● Category Active" : "○ Load self-service segment"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Side (55% width): Large Self-Service Portal Dashboard */}
                  <div className="w-full lg:w-[53%] flex-shrink-0 relative">
                    
                    {/* Glassmorphic Portal Core Dashboard Container */}
                    <div className="w-full bg-white/80 border border-slate-200/60 rounded-[24px] shadow-[0px_25px_70px_rgba(0,0,0,0.08)] backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-6 hover:border-slate-300/80 transition-all duration-300 relative overflow-hidden">
                      
                      {/* Subdued ambient glowing halo for the dashboard */}
                      {kcActiveCard === 3 && (
                        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-[#E69F50]/4 blur-[60px] pointer-events-none animate-pulse" />
                      )}

                      {/* Header bar mimicking Linear or Zendesk window portal style */}
                      <div className="flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-5">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#0D3133]/20" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E69F50]/30" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/30" />
                          <span className="text-xs font-mono font-bold text-slate-400 ml-2 uppercase tracking-wider">REALTIX HelpDesk Connect Portal</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {kcIsVoiceActive ? (
                            <span className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-[#E69F50] rounded-full px-2.5 py-0.5 text-[10.5px] font-mono font-bold uppercase animate-pulse">
                              <span className="w-1.5 h-1.5 bg-[#E69F50] rounded-full animate-ping" />
                              Listening Speech...
                            </span>
                          ) : (
                            <span className="bg-[#0D3133]/5 border border-slate-200 text-[#0D3133]/70 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase">
                              Self-Service Hub
                            </span>
                          )}
                        </div>
                      </div>

                      {/* TOP SEARCH AREA */}
                      <div className="space-y-3.5">
                        <div className="relative flex items-center">
                          <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
                          
                          <input
                            type="text"
                            placeholder="Search for help articles..."
                            value={kcSearchQuery}
                            onChange={(e) => {
                              setKcSearchQuery(e.target.value);
                              if (e.target.value) {
                                setKcActiveCard(0);
                              }
                            }}
                            className="w-full bg-slate-50/75 border border-slate-200/80 focus:border-[#E69F50] focus:ring-1 focus:ring-[#E69F50] rounded-xl py-4 pl-12 pr-12 text-[14.5px] text-[#0D3133] font-sans tracking-tight transition-all placeholder:text-slate-400 outline-none hover:bg-slate-50"
                          />

                          {kcSearchQuery && (
                            <button 
                              onClick={() => {
                                setKcSearchQuery("");
                                setKcActiveCard(0);
                              }}
                              className="absolute right-12 text-slate-400 hover:text-[#0D3133] text-xs font-mono font-bold transition-all p-1"
                            >
                              CLEAR
                            </button>
                          )}

                          <button 
                            onClick={triggerVoiceSearch}
                            title="Trigger simulated voice speech indexer"
                            className={`absolute right-3.5 p-2 rounded-lg transition-all duration-300 ${
                              kcIsVoiceActive 
                                ? "bg-amber-500 text-white animate-pulse" 
                                : "text-slate-400 hover:text-[#E69F50] hover:bg-[#E69F50]/5"
                            }`}
                          >
                            <Mic className="w-4 h-4" />
                          </button>
                        </div>

                        {/* POPULAR SEARCHES CHIP BADGES */}
                        <div className="flex flex-wrap gap-2 items-center text-left">
                          <span className="text-[11px] font-mono text-[#73847B] font-bold uppercase tracking-wider select-none pr-1">Popular:</span>
                          {[
                            "Password Reset",
                            "VPN Setup",
                            "Email Troubleshooting",
                            "Account Recovery",
                            "Device Configuration"
                          ].map((chip, step) => {
                            const isCurrentChipSelected = kcSearchQuery === chip;
                            return (
                              <button
                                key={step}
                                onClick={() => {
                                  setKcSearchQuery(chip);
                                  setKcActiveCard(0);
                                }}
                                className={`text-[11.5px] font-sans font-medium px-3 py-1 rounded-lg border transition-all duration-200 ${
                                  isCurrentChipSelected
                                    ? "bg-[#E69F50]/10 text-[#E69F50] border-[#E69F50] shadow-sm transform scale-102"
                                    : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-[#0D3133]/80 hover:text-[#0D3133]"
                                }`}
                              >
                                {chip}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* COMBINED INTERACTIVE CONTENT FEED LISTS */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        
                        {/* 1. ARTICLE CARDS FEED */}
                        <div className="space-y-4 text-left">
                          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                            <span className="text-xs font-mono text-[#73847B] font-bold uppercase tracking-widest flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 text-[#E69F50]" />
                              Portal Articles
                            </span>
                            <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Matches (3)</span>
                          </div>

                          <div className="space-y-3">
                            {[
                              {
                                title: "Password Reset Guide",
                                category: "Account Support",
                                time: "3 min",
                                desc: "Step instructions to securely update and recover corporate SSO key passcodes.",
                                phrase: "Password Reset"
                              },
                              {
                                title: "VPN Configuration Setup",
                                category: "Network Support",
                                time: "5 min",
                                desc: "Configure global network tunnels using secured AnyConnect client profiles.",
                                phrase: "VPN Setup"
                              },
                              {
                                title: "Email Sync Troubleshooting",
                                category: "Email Services",
                                time: "4 min",
                                desc: "Fix connection retry limits, sync folders, and offline mailbox caches.",
                                phrase: "Email Troubleshooting"
                              }
                            ].map((art, artIdx) => {
                              const matchesSearch = !kcSearchQuery || 
                                art.title.toLowerCase().includes(kcSearchQuery.toLowerCase()) || 
                                art.category.toLowerCase().includes(kcSearchQuery.toLowerCase()) || 
                                art.desc.toLowerCase().includes(kcSearchQuery.toLowerCase());

                              return (
                                <div
                                  key={artIdx}
                                  onClick={() => {
                                    setKcSearchQuery(art.phrase);
                                    setKcActiveCard(0);
                                  }}
                                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer text-left ${
                                    matchesSearch 
                                      ? "bg-gradient-to-br from-white to-slate-50/50 border-slate-150 shadow-sm opacity-100 scale-100 hover:scale-[1.03] hover:border-slate-300 hover:bg-white hover:shadow-md"
                                      : "border-slate-100 bg-slate-50/20 opacity-30 mt-1 pointer-events-none hover:scale-100"
                                  }`}
                                  style={{ transitionDelay: `${artIdx * 80}ms` }}
                                >
                                  <div className="flex justify-between items-start gap-2 mb-1">
                                    <span className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-[#0D3133]/5 text-[#0D3133]/80 border border-slate-200/50 font-bold uppercase">
                                      {art.category}
                                    </span>
                                    <span className="text-[10px] font-mono text-slate-400 shrink-0 font-bold">{art.time} read</span>
                                  </div>
                                  <h5 className="text-[13.5px] font-bold text-[#0D3133] leading-snug tracking-tight hover:text-[#E69F50] transition-colors">
                                    {art.title}
                                  </h5>
                                  <p className="text-[11.5px] text-[#73847B] font-sans leading-relaxed mt-1 line-clamp-2">
                                    {art.desc}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* 2. COMMUNITY FORUM PREVIEW */}
                        <div className="space-y-4 text-left">
                          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                            <span className="text-xs font-mono text-[#73847B] font-bold uppercase tracking-widest flex items-center gap-1.5">
                              <Users className="w-3.5 h-3.5 text-[#164347]" />
                              Recent Discussions
                            </span>
                            <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Active Threads</span>
                          </div>

                          <div className="space-y-3">
                            {[
                              {
                                title: "Outlook email issue discussion",
                                replies: 24,
                                tag: "Email Hub",
                                status: "SOLVED"
                              },
                              {
                                title: "VPN setup assistance",
                                replies: 18,
                                tag: "Security",
                                status: "ACTIVE"
                              },
                              {
                                title: "Account access help",
                                replies: 32,
                                tag: "MFA Sync",
                                status: "SOLVED"
                              }
                            ].map((forum, forumIdx) => {
                              const matchesSearch = !kcSearchQuery || 
                                forum.title.toLowerCase().includes(kcSearchQuery.toLowerCase()) || 
                                forum.tag.toLowerCase().includes(kcSearchQuery.toLowerCase());

                              return (
                                <div
                                  key={forumIdx}
                                  onClick={() => {
                                    setKcSearchQuery(forum.title);
                                    setKcActiveCard(2);
                                  }}
                                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer text-left ${
                                    matchesSearch 
                                      ? "bg-gradient-to-br from-white to-slate-50/50 border-slate-150 shadow-sm opacity-100 scale-100 hover:scale-[1.03] hover:border-slate-300 hover:bg-white hover:shadow-md"
                                      : "border-slate-100 bg-slate-50/20 opacity-30 mt-1 pointer-events-none hover:scale-100"
                                  }`}
                                  style={{ transitionDelay: `${forumIdx * 80 + 100}ms` }}
                                >
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">{forum.tag}</span>
                                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                                      forum.status === "SOLVED" 
                                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                                        : "bg-amber-50 text-[#E69F50] border border-amber-100"
                                    }`}>
                                      {forum.status}
                                    </span>
                                  </div>
                                  <h5 className="text-[13.5px] font-bold text-[#0D3133] leading-snug tracking-tight hover:text-[#E69F50] transition-colors line-clamp-2">
                                    {forum.title}
                                  </h5>
                                  <div className="flex items-center gap-1.5 text-[10.5px] text-[#73847B] font-mono mt-2">
                                    <span>💬 {forum.replies} Replies solved</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                      </div>

                      {/* BOTTOM FLOATING NOTIFICATION BANNER LINK */}
                      <div className="p-4 bg-slate-50 rounded-xl text-left border border-slate-100 flex items-center justify-between gap-4 mt-2">
                        <div className="flex items-center gap-3">
                          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shrink-0" />
                          <p className="text-[11.5px] font-mono font-medium text-[#73847B]">
                            Can't find the answer? <span className="text-[#0D3133] font-bold">14 Online Specialists</span> are ready matching SLA parameters instantly.
                          </p>
                        </div>
                        <button className="text-[11px] font-mono font-bold text-[#E69F50] hover:underline flex items-center gap-1 shrink-0 uppercase">
                          Submit Support Ticket →
                        </button>
                      </div>

                    </div>

                    {/* AI SUGGESTION FLOATING CARDS (Absolute stack offset overlay panels) */}
                    <div className="mt-6 lg:mt-0 relative lg:absolute lg:-right-8 xl:-right-12 lg:top-[60px] lg:w-[270px] w-full flex flex-col gap-3.5 z-20 pointer-events-auto">
                      
                      {/* AI Header Line for the Floating Stack - visible only on desktop */}
                      <div className="hidden lg:flex items-center justify-between px-2">
                        <span className="text-[10px] font-mono text-[#E69F50] font-bold uppercase tracking-widest flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#E69F50] animate-pulse" />
                          Live AI Copilot Assist
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#E69F50] animate-ping" />
                      </div>

                      {/* Card 1: Suggested Article Found */}
                      <div className={`p-4 bg-white border rounded-xl transition-all duration-300 relative overflow-hidden group shadow-lg pointer-events-auto ${
                        kcSearchQuery 
                          ? "border-[#E69F50] translate-y-0 scale-100 opacity-100 shadow-[0_8px_24px_rgba(230,159,80,0.1)]" 
                          : "border-slate-200/60 translate-y-1 hover:translate-y-0 scale-98 opacity-95 group-hover:scale-100"
                      }`}>
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#E69F50]/5 to-transparent rounded-bl-full pointer-events-none" />
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 bg-[#E69F50]/10 text-[#E69F50] rounded-lg mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div className="space-y-0.5 text-left flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-1 border-b border-slate-100 pb-1">
                              <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-wider block">Suggested Article Found</span>
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                            </div>
                            <p className="text-[11.5px] font-semibold text-[#0D3133] mt-1 line-clamp-2">
                              {kcSearchQuery ? `Direct instructions matching "${kcSearchQuery}"` : "SSO tokens & recovery guide found in index catalog"}
                            </p>
                            <p className="text-[9.5px] font-mono text-slate-400 mt-0.5">Speed impact: +94% faster MTTR</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 2: Community Match Found */}
                      <div className={`p-4 bg-white border rounded-xl transition-all duration-300 relative overflow-hidden group shadow-lg pointer-events-auto ${
                        kcSearchQuery && kcSearchQuery !== "" 
                          ? "border-[#164347] translate-y-0 scale-100 opacity-100 shadow-[0_8px_24px_rgba(22,67,71,0.08)]" 
                          : "border-slate-200/60 translate-y-1.5 hover:translate-y-0 scale-98 opacity-90 group-hover:scale-100"
                      }`} style={{ transitionDelay: "100ms" }}>
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#164347]/5 to-transparent rounded-bl-full pointer-events-none" />
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 bg-[#164347]/10 text-[#164347] rounded-lg mt-0.5">
                            <Users className="w-3.5 h-3.5" />
                          </div>
                          <div className="space-y-0.5 text-left flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-1 border-b border-slate-100 pb-1">
                              <span className="text-[10px] font-mono font-bold text-[#164347] uppercase tracking-wider block">Community Match Found</span>
                              <span className="text-[9px] font-mono text-[#73847B] font-bold">3 Thread Hits</span>
                            </div>
                            <p className="text-[11.5px] font-semibold text-[#0D3133] mt-1 line-clamp-2">
                              {kcSearchQuery ? `Resolved user threads match config queries` : "Outlook setup threads labeled 'EXPERT CONFIRMED' match passcode"}
                            </p>
                            <p className="text-[9.5px] font-mono text-slate-400 mt-0.5">Peer Verified Solution loops live</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 3: AI Recommendation Generated */}
                      <div className={`p-4 bg-white border rounded-xl transition-all duration-300 relative overflow-hidden group shadow-lg pointer-events-auto ${
                        kcActiveCard === 3 || kcSearchQuery 
                          ? "border-emerald-600 translate-y-0 scale-100 opacity-100 shadow-[0_8px_24px_rgba(16,185,129,0.08)]" 
                          : "border-slate-200/60 translate-y-2 hover:translate-y-0 scale-98 opacity-85 group-hover:scale-100"
                      }`} style={{ transitionDelay: "200ms" }}>
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 bg-emerald-500/10 text-emerald-600 rounded-lg mt-0.5 animate-pulse">
                            <Brain className="w-3.5 h-3.5" />
                          </div>
                          <div className="space-y-0.5 text-left flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-1 border-b border-slate-100 pb-1">
                              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider block">AI Recommend Generation</span>
                              <span className="text-[9.5px] font-mono text-emerald-600 font-bold block animate-bounce">● Live</span>
                            </div>
                            <p className="text-[11.5px] font-semibold text-[#0D3133] mt-1 line-clamp-2">
                              "Clear your AnyConnect cookies and renew connection leases immediately."
                            </p>
                            <p className="text-[9.5px] font-mono text-slate-400 mt-0.5">Confidence probability Match: 98.7%</p>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 7: ANALYTICS DASHBOARD */}
            <section id="analytics-dashboard-section" className="w-full text-[#0D3133] pt-[78px] pb-[78px] md:pt-[90px] md:pb-[90px] lg:pt-[100px] lg:pb-[100px] px-6 lg:px-12 relative overflow-hidden bg-[#FAFAF9]">
              
              {/* Soft blurred ambient light circle overlays (Orange and Teal blend) - 5% opacity */}
              <div className="absolute top-[25%] right-[5%] w-[550px] h-[550px] rounded-full bg-[#E69F50]/5 blur-[130px] pointer-events-none z-0" />
              <div className="absolute bottom-[20%] left-[5%] w-[500px] h-[500px] rounded-full bg-[#164347]/5 blur-[110px] pointer-events-none z-0" />
              
              {/* Microscopic dot lattice background pattern at 3% opacity */}
              <div 
                className="absolute inset-0 pointer-events-none z-0" 
                style={{ 
                  backgroundImage: "radial-gradient(#0D3133 1.5px, transparent 1.5px)", 
                  backgroundSize: "32px 32px",
                  opacity: 0.03
                }} 
              />
              
              <div className="max-w-[1240px] mx-auto relative z-10">
                
                {/* Section Header */}
                <div className="mb-8 space-y-4 animate-fade-in text-left">
                  <span className="inline-block px-4 py-1.5 bg-[#E69F50]/8 border border-[#E69F50]/15 rounded-full text-xs font-mono font-semibold text-[#E69F50] uppercase tracking-wider">
                    ANALYTICS DASHBOARD
                  </span>
                  <h2 className="text-[44px] font-[600] text-[#0D3133] tracking-tight leading-tight max-w-[700px] font-sans">
                    Real-Time Insights Across Teams
                  </h2>
                  <p className="text-[18px] leading-[1.7] text-[#73847B] font-[400] max-w-[720px] font-sans">
                    Track team performance, monitor workloads, measure customer satisfaction, and improve support efficiency through live analytics.
                  </p>
                </div>

                {/* Split Layout: LEFT (Capability Cards 38%), RIGHT (Premium Analytics Dashboard 62%) */}
                <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
                  
                  {/* Left Side: Capability Cards (38% width) */}
                  <div className="w-full lg:w-[38%] flex-shrink-0 flex flex-col gap-4">
                    {[
                      {
                        id: 0,
                        title: "Agent Workload Monitoring",
                        description: "Visualize team workload distribution and identify overloaded agents.",
                        metric: "John, Michael, Sarah, Alex & Priya Statuses",
                        highlight: "Availability tracking enabled"
                      },
                      {
                        id: 1,
                        title: "CSAT Analytics",
                        description: "Track customer feedback, gauge satisfaction trends, and extract reviews.",
                        metric: "92% Positive Avg Satisfaction",
                        highlight: "+2.1% growth this week"
                      },
                      {
                        id: 2,
                        title: "Performance Leaderboards",
                        description: "Measure response times, productivity, resolved volume, and SLA parameters.",
                        metric: "Sarah lead with 148 resolutions",
                        highlight: "SLA response 9m avg"
                      },
                      {
                        id: 3,
                        title: "Operational Reporting",
                        description: "Monitor key business metrics, ticket flows, and volume thresholds.",
                        metric: "482 Live Tickets Queue Index",
                        highlight: "126 Resolved Today"
                      }
                    ].map((card, idx) => {
                      const isActive = anActiveCard === card.id;
                      return (
                        <div
                          key={card.id}
                          onClick={() => setAnActiveCard(card.id)}
                          style={{ animationDelay: `${idx * 100}ms` }}
                          className={`group p-6 rounded-[18px] border transition-all duration-300 cursor-pointer text-left relative overflow-hidden backdrop-blur-sm animate-fade-in ${
                            isActive
                              ? "bg-white border-[#E69F50] shadow-[0_12px_28px_rgba(230,159,80,0.08)] translate-x-1.5"
                              : "bg-white/50 border-slate-200/50 hover:bg-white hover:-translate-y-1.5 hover:scale-[1.02] hover:border-slate-300 hover:shadow-[0_12px_24px_rgba(0,0,0,0.03)]"
                          }`}
                        >
                          {isActive && (
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#E69F50]/10 to-transparent rounded-bl-full pointer-events-none" />
                          )}

                          <div className="flex items-start gap-5">
                            <div className={`p-3.5 rounded-xl transition-all duration-300 ${
                              isActive ? "bg-[#0D3133] text-white" : "bg-[#0D3133]/5 text-[#0D3133] group-hover:bg-[#E69F50]/10 group-hover:text-[#E69F50]"
                            }`}>
                              {card.id === 0 && <BarChart3 className="w-5 h-5" />}
                              {card.id === 1 && <Smile className="w-5 h-5" />}
                              {card.id === 2 && <Award className="w-5 h-5" />}
                              {card.id === 3 && <Activity className="w-5 h-5" />}
                            </div>

                            <div className="space-y-1.5 flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-[17px] font-semibold text-[#0D3133] tracking-tight">{card.title}</h4>
                                <span className={`text-[9px] font-mono px-2 py-0.5 rounded tracking-wider uppercase font-bold shrink-0 ${
                                  isActive ? "bg-[#E69F50]/10 text-[#E69F50] border border-[#E69F50]/15" : "bg-slate-50 text-slate-400 border border-slate-200/50"
                                }`}>
                                  {card.id === 0 && "Workload"}
                                  {card.id === 1 && "Feedback"}
                                  {card.id === 2 && "Rankings"}
                                  {card.id === 3 && "Reporting"}
                                </span>
                              </div>
                              
                              <p className="text-[13.5px] text-[#73847B] leading-relaxed font-sans font-normal">
                                {card.description}
                              </p>

                              <div className="pt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono select-none">
                                <span className={isActive ? "text-[#E69F50] font-bold" : "text-[#73847B]"}>
                                  📊 {card.metric}
                                </span>
                                <span className="text-slate-300">|</span>
                                <span className="text-emerald-600 font-medium font-semibold">
                                  {isActive ? "● Active View" : card.highlight}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Side: Large Premium Analytics Dashboard (62% width) */}
                  <div className="w-full lg:w-[59%] flex-shrink-0 relative">
                    
                    {/* Glassmorphic Dashboard Body */}
                    <div className="w-full bg-white/80 border border-slate-200/60 rounded-[24px] shadow-[0px_25px_70px_rgba(0,0,0,0.08)] backdrop-blur-xl p-6 sm:p-8 flex flex-col gap-8 hover:border-slate-300/80 transition-all duration-300 relative overflow-hidden text-left">
                      
                      {/* Subdued animated glow matching selected item */}
                      <div className={`absolute top-0 right-0 w-[350px] h-[350px] rounded-full blur-[80px] pointer-events-none transition-all duration-700 ${
                        anActiveCard === 0 ? "bg-[#164347]/4" :
                        anActiveCard === 1 ? "bg-[#E69F50]/4" :
                        anActiveCard === 2 ? "bg-amber-500/3" : "bg-emerald-500/3"
                      }`} />

                      {/* Header System Panel Status Line */}
                      <div className="flex flex-wrap gap-4 items-center justify-between border-b border-slate-100 pb-5">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#E69F50]" />
                          <span className="text-xs font-mono font-bold text-[#0D3133] tracking-wide uppercase">REALTIX ANALYTICS DISPATCH DECK</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider animate-pulse">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                            Live Telemetry Stream
                          </span>
                        </div>
                      </div>

                      {/* TOP METRIC ROW (4 Stat Cards) */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                          {
                            label: "Open Tickets",
                            value: anTickets,
                            trend: "+12%",
                            isTrendUp: true,
                            id: 3,
                            prefix: ""
                          },
                          {
                            label: "Resolved Today",
                            value: anResolved,
                            trend: "+9%",
                            isTrendUp: true,
                            id: 3,
                            prefix: ""
                          },
                          {
                            label: "Average Resolution",
                            value: anAvgRes,
                            trend: "3.2 Hrs",
                            isTrendUp: false,
                            id: 2,
                            suffix: " Hours",
                            isDecimal: true
                          },
                          {
                            label: "CSAT Score",
                            value: anCsat,
                            trend: "+2.1%",
                            isTrendUp: true,
                            id: 1,
                            suffix: "%"
                          }
                        ].map((stat, statIdx) => {
                          const isFocused = anActiveCard === stat.id;
                          return (
                            <div
                              key={statIdx}
                              onClick={() => setAnActiveCard(stat.id)}
                              className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                                isFocused
                                  ? "bg-slate-50 border-[#E69F50] shadow-[0_4px_16px_rgba(230,159,80,0.06)] transform scale-[1.02]"
                                  : "bg-white border-slate-200/60 hover:border-slate-300 hover:bg-slate-50/50"
                              }`}
                            >
                              <span className="text-[11px] font-mono font-semibold text-[#73847B] uppercase block mb-1">
                                {stat.label}
                              </span>

                              <div className="flex items-baseline gap-1.5 flex-wrap">
                                <span className="text-[22px] font-bold font-sans text-[#0D3133] tracking-tight">
                                  {stat.value}
                                  {stat.suffix || ""}
                                </span>
                                
                                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                                  stat.isTrendUp 
                                    ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                                    : "bg-[#0D3133]/5 text-[#0D3133]/80 border border-slate-200/50"
                                }`}>
                                  {stat.trend}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* MIDDLE DASHBOARD SECTION (Agent Workload Graph Left, CSAT Gauge Right) */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        {/* LEFT COLUMN: Agent Workload Graph */}
                        <div className={`space-y-4 p-5 rounded-2xl border transition-all duration-300 ${
                          anActiveCard === 0 ? "bg-slate-50 border-[#164347]/30 shadow-sm" : "border-slate-100 bg-white"
                        }`}>
                          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                            <h5 className="text-[13px] font-mono text-[#0D3133] font-bold uppercase tracking-wider flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 bg-[#164347] rounded-sm" />
                              Agent Workload Index
                            </h5>
                            <span className="text-[10px] font-mono text-[#73847B] uppercase font-bold">5 Members</span>
                          </div>

                          <div className="space-y-4 pt-1">
                            {[
                              { name: "John", value: 65, colorClass: "bg-amber-500", label: "High Workload" },
                              { name: "Sarah", value: 40, colorClass: "bg-emerald-500", label: "Normal" },
                              { name: "Michael", value: 95, colorClass: "bg-rose-500", label: "Overloaded" },
                              { name: "Alex", value: 72, colorClass: "bg-amber-500", label: "High Workload" },
                              { name: "Priya", value: 35, colorClass: "bg-emerald-500", label: "Normal" }
                            ].map((agent, aIdx) => {
                              return (
                                <div key={aIdx} className="space-y-1">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-sans font-semibold text-[#0D3133] flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                      {agent.name}
                                    </span>
                                    <div className="flex gap-2 items-center font-mono">
                                      <span className="text-slate-400 font-bold text-[10.5px]">{agent.label}</span>
                                      <span className="text-[#0D3133] font-bold">{agent.value}%</span>
                                    </div>
                                  </div>

                                  {/* Progress bar structure wrapper */}
                                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden relative">
                                    <div 
                                      className={`h-full rounded-full transition-all duration-1000 ${agent.colorClass}`}
                                      style={{ width: `${agent.value}%`, transitionDelay: `${aIdx * 100}ms` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* RIGHT COLUMN: CSAT Dashboard */}
                        <div className={`space-y-4 p-5 rounded-2xl border transition-all duration-300 ${
                          anActiveCard === 1 ? "bg-slate-50 border-[#E69F50]/30 shadow-sm" : "border-slate-100 bg-white"
                        }`}>
                          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                            <h5 className="text-[13px] font-mono text-[#0D3133] font-bold uppercase tracking-wider flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 bg-[#E69F50] rounded-sm animate-pulse" />
                              CSAT Satisfaction Meter
                            </h5>
                            <span className="text-[10px] font-mono text-[#E69F50] uppercase font-bold">LIVE CSAT 92%</span>
                          </div>

                          {/* Gauge representation + Monthly trend */}
                          <div className="flex flex-col gap-4 text-center">
                            
                            <div className="flex items-center justify-center gap-6 py-2">
                              {/* Glowing Radial progress bar around smile */}
                              <div className="relative w-20 h-20 flex items-center justify-center bg-stone-50 rounded-full border border-slate-100 shadow-inner">
                                <svg className="absolute w-20 h-20 -rotate-90">
                                  <circle 
                                    cx="40" 
                                    cy="40" 
                                    r="34" 
                                    stroke="#F1F5F9" 
                                    strokeWidth="6" 
                                    fill="transparent" 
                                  />
                                  <circle 
                                    cx="40" 
                                    cy="40" 
                                    r="34" 
                                    stroke="#E69F50" 
                                    strokeWidth="6" 
                                    fill="transparent" 
                                    strokeDasharray="213"
                                    strokeDashoffset={213 - (213 * anCsat) / 100}
                                    className="transition-all duration-1000 ease-out"
                                  />
                                </svg>
                                <div className="z-10 text-center">
                                  <Smile className="w-7 h-7 text-[#E69F50] mx-auto animate-bounce" />
                                </div>
                              </div>

                              <div className="text-left space-y-1">
                                <span className="text-2xl font-bold font-sans text-[#0D3133] tracking-tight">{anCsat}% Score</span>
                                <div className="flex items-center gap-1.5 text-[11px] text-[#73847B] font-mono font-medium">
                                  <span className="text-emerald-500 font-bold">😄 Excellent</span>
                                  <span>• 124 Satisfied</span>
                                </div>
                              </div>
                            </div>

                            {/* SMILEY INDICATORS DISTRIBUTION CHIPS */}
                            <div className="grid grid-cols-3 gap-2 py-1">
                              {[
                                { emoji: "😄 Positive", percent: "92%", color: "text-emerald-600 bg-emerald-50/50" },
                                { emoji: "🙂 Neutral", percent: "5%", color: "text-slate-500 bg-slate-50" },
                                { emoji: "😐 Negative", percent: "3%", color: "text-rose-500 bg-rose-50/30" }
                              ].map((item, idx) => (
                                <div key={idx} className={`p-2 rounded-xl text-center border border-slate-100 ${item.color}`}>
                                  <span className="text-[11px] block text-slate-500 font-medium">{item.emoji}</span>
                                  <span className="text-xs font-mono font-bold">{item.percent}</span>
                                </div>
                              ))}
                            </div>

                            {/* Mini trend line graph in CSS SVG */}
                            <div className="space-y-1.5 pt-1.5">
                              <span className="text-[10px] font-mono text-[#73847B] block text-left font-bold uppercase">Multi-Month CSAT Recovery Trend</span>
                              <div className="w-full h-11 bg-slate-50/50 border border-slate-100 rounded-lg flex items-end justify-between px-3 py-1 relative">
                                {/* SVG Line */}
                                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                                  <path 
                                    d="M 10 32 Q 50 28, 100 24 T 200 12 T 300 8" 
                                    fill="none" 
                                    stroke="#E69F50" 
                                    strokeWidth="2"
                                    strokeLinecap="round" 
                                    className="transition-all duration-1000"
                                  />
                                  <path 
                                    d="M 10 32 Q 50 28, 100 24 T 200 12 T 300 8 L 300 44 L 10 44 Z" 
                                    fill="url(#gradient-csat)" 
                                    opacity="0.1" 
                                  />
                                  <defs>
                                    <linearGradient id="gradient-csat" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="0%" stopColor="#E69F50" />
                                      <stop offset="100%" stopColor="#ffffff" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                {["Jan", "Feb", "Mar", "Apr", "May"].map((month, mIdx) => (
                                  <span key={mIdx} className="text-[9px] font-mono text-slate-400 font-bold z-10">{month}</span>
                                ))}
                              </div>
                            </div>

                          </div>
                        </div>

                      </div>

                      {/* BOTTOM SECTION: Leaderboard and Agent Availability Panels */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-100 pt-6">
                        
                        {/* LEFT COLUMN: Leaderboard Panel */}
                        <div className={`space-y-3.5 transition-all duration-300 ${
                          anActiveCard === 2 ? "p-4 bg-amber-500/5 rounded-2xl border border-amber-500/15" : ""
                        }`}>
                          <div className="flex justify-between items-center">
                            <h6 className="text-[12px] font-mono text-[#0D3133] font-bold uppercase tracking-wider flex items-center gap-1.5">
                              <Award className="w-4 h-4 text-[#E69F50]" />
                              Performance Leaderboard
                            </h6>
                            <span className="text-[10px] font-mono text-[#73847B] uppercase font-bold">This Week</span>
                          </div>

                          <div className="space-y-2">
                            {[
                              { rank: "#1", name: "Sarah", tickets: "148 Tickets", response: "9min response", csat: "98% CSAT", isGold: true },
                              { rank: "#2", name: "John", tickets: "132 Tickets", response: "12min response", csat: "96% CSAT", isGold: false },
                              { rank: "#3", name: "Alex", tickets: "124 Tickets", response: "15min response", csat: "94% CSAT", isGold: false }
                            ].map((leader, lIdx) => (
                              <div 
                                key={lIdx}
                                className={`flex items-center justify-between p-2.5 rounded-lg border text-xs transition-colors ${
                                  leader.isGold 
                                    ? "bg-amber-50/50 border-amber-200/50 hover:bg-amber-50" 
                                    : "bg-white border-slate-100 hover:border-slate-200"
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono font-bold text-[11px] ${
                                    leader.isGold ? "bg-amber-100 text-[#E69F50]" : "bg-slate-100 text-slate-500"
                                  }`}>
                                    {leader.rank}
                                  </span>
                                  <span className="font-semibold text-[#0D3133]">{leader.name}</span>
                                </div>

                                <div className="flex items-center gap-3 font-mono text-[11px]">
                                  <span className="text-[#0D3133] font-semibold">{leader.tickets}</span>
                                  <span className="text-slate-300">|</span>
                                  <span className="text-[#73847B]">{leader.response}</span>
                                  <span className="text-slate-300">|</span>
                                  <span className="text-emerald-600 font-bold">{leader.csat}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* RIGHT COLUMN: Agent Availability */}
                        <div className="space-y-3.5">
                          <div className="flex justify-between items-center">
                            <h6 className="text-[12px] font-mono text-[#0D3133] font-bold uppercase tracking-wider flex items-center gap-1.5">
                              <Users className="w-4 h-4 text-[#164347]" />
                              Live Availability Console
                            </h6>
                            <span className="text-[10px] font-mono text-[#73847B] uppercase font-bold text-slate-500">Total: 27 Agents</span>
                          </div>

                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { label: "Online", count: 18, colorClass: "bg-emerald-500", textClass: "text-emerald-700", borderClass: "border-emerald-150 bg-emerald-50/30" },
                              { label: "Busy", count: 6, colorClass: "bg-amber-400", textClass: "text-[#E69F50]", borderClass: "border-amber-150 bg-amber-50/20" },
                              { label: "Offline", count: 3, colorClass: "bg-slate-300", textClass: "text-slate-500", borderClass: "border-slate-150 bg-slate-50/40" }
                            ].map((status, sIdx) => (
                              <div 
                                key={sIdx}
                                className={`p-4 rounded-xl border flex flex-col justify-between h-20 text-left transition-all hover:scale-102 ${status.borderClass}`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className={`text-[11px] font-mono font-semibold uppercase ${status.textClass}`}>{status.label}</span>
                                  <span className="relative flex h-2 w-2">
                                    {status.label === "Online" && (
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    )}
                                    {status.label === "Busy" && (
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                    )}
                                    <span className={`relative inline-flex rounded-full h-2 w-2 ${status.colorClass}`}></span>
                                  </span>
                                </div>
                                <span className="text-2xl font-bold font-sans text-[#0D3133] mt-2 block tracking-tight">
                                  {status.count}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>

                    {/* FLOATING INSIGHT CARDS (Absolute stacked layout offset side tabs) */}
                    <div className="mt-6 lg:mt-0 relative lg:absolute lg:-right-8 xl:-right-12 lg:top-[60px] lg:w-[270px] w-full flex flex-col gap-3.5 z-20 pointer-events-auto">
                      
                      {/* Section AI Insight Header - Desktop only */}
                      <div className="hidden lg:flex items-center justify-between px-2">
                        <span className="text-[10px] font-mono text-[#E69F50] font-bold uppercase tracking-widest flex items-center gap-1.5 font-bold">
                          <Activity className="w-3.5 h-3.5 text-[#E69F50] animate-pulse" />
                          Global Incident Signals
                        </span>
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                      </div>

                      {/* Card 1: Workload Alert */}
                      <div className={`p-4 bg-white border rounded-xl transition-all duration-300 relative overflow-hidden group shadow-lg pointer-events-auto ${
                        anActiveCard === 0 
                          ? "border-rose-500 translate-y-0 scale-100 opacity-100 shadow-[0_8px_24px_rgba(244,63,94,0.08)]" 
                          : "border-slate-200/60 translate-y-1 hover:translate-y-0 scale-98 opacity-95 group-hover:scale-100"
                      }`}>
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-rose-500/5 to-transparent rounded-bl-full pointer-events-none" />
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 bg-rose-500/10 text-rose-600 rounded-lg mt-0.5">
                            <ShieldAlert className="w-3.5 h-3.5" />
                          </div>
                          <div className="space-y-0.5 text-left flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-1 border-b border-slate-100 pb-1">
                              <span className="text-[10px] font-mono font-bold text-rose-500 uppercase tracking-wider block">Workload Alert</span>
                              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full text-xs font-bold" />
                            </div>
                            <p className="text-[11.5px] font-semibold text-[#0D3133] mt-1 line-clamp-2 leading-relaxed">
                              Michael is overloaded (95% workload). 4 unresolved tickets in queue.
                            </p>
                            <p className="text-[9.5px] font-mono text-[#73847B] mt-1">Status: Pending Reallocation</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 2: CSAT Increased */}
                      <div className={`p-4 bg-white border rounded-xl transition-all duration-300 relative overflow-hidden group shadow-lg pointer-events-auto ${
                        anActiveCard === 1 
                          ? "border-[#E69F50] translate-y-0 scale-100 opacity-100 shadow-[0_8px_24px_rgba(230,159,80,0.1)]" 
                          : "border-slate-200/60 translate-y-1.5 hover:translate-y-0 scale-98 opacity-90 group-hover:scale-100"
                      }`} style={{ transitionDelay: "100ms" }}>
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#E69F50]/5 to-transparent rounded-bl-full pointer-events-none" />
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 bg-[#E69F50]/10 text-[#E69F50] rounded-lg mt-0.5">
                            <TrendingUp className="w-3.5 h-3.5" />
                          </div>
                          <div className="space-y-0.5 text-left flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-1 border-b border-slate-100 pb-1">
                              <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-wider block">CSAT Increased</span>
                              <span className="text-[9px] font-mono text-emerald-600 font-bold">+2.1%</span>
                            </div>
                            <p className="text-[11.5px] font-semibold text-[#0D3133] mt-1 line-clamp-2 leading-relaxed">
                              +2.1% CSAT increase this week. High customer loyalty feedback.
                            </p>
                            <p className="text-[9.5px] font-mono text-[#73847B] mt-1">Target: SLA Threshold Achieved</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 3: Performance Goal Achieved */}
                      <div className={`p-4 bg-white border rounded-xl transition-all duration-300 relative overflow-hidden group shadow-lg pointer-events-auto ${
                        anActiveCard === 2 
                          ? "border-amber-500 translate-y-0 scale-100 opacity-100 shadow-[0_8px_24px_rgba(245,158,11,0.08)]" 
                          : "border-slate-200/60 translate-y-2 hover:translate-y-0 scale-98 opacity-85 group-hover:scale-100"
                      }`} style={{ transitionDelay: "200ms" }}>
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-bl-full pointer-events-none" />
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 bg-amber-500/10 text-amber-600 rounded-lg mt-0.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                          </div>
                          <div className="space-y-0.5 text-left flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-1 border-b border-slate-100 pb-1">
                              <span className="text-[10px] font-mono font-bold text-amber-600 uppercase tracking-wider block">Goal Met</span>
                              <span className="text-[9px] font-mono text-amber-600 font-bold">Excellent</span>
                            </div>
                            <p className="text-[11.5px] font-semibold text-[#0D3133] mt-1 line-clamp-2 leading-relaxed">
                              Sarah met the sub-10 minute average response time threshold.
                            </p>
                            <p className="text-[9.5px] font-mono text-[#73847B] mt-1">Reward Multiplier Activated</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 4: Response Time Improved */}
                      <div className={`p-4 bg-white border rounded-xl transition-all duration-300 relative overflow-hidden group shadow-lg pointer-events-auto ${
                        anActiveCard === 3 
                          ? "border-emerald-600 translate-y-0 scale-100 opacity-100 shadow-[0_8px_24px_rgba(16,185,129,0.08)]" 
                          : "border-slate-200/60 translate-y-2 hover:translate-y-0 scale-98 opacity-80 group-hover:scale-100"
                      }`} style={{ transitionDelay: "250ms" }}>
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 bg-emerald-500/10 text-emerald-600 rounded-lg mt-0.5">
                            <Clock className="w-3.5 h-3.5 text-emerald-600" />
                          </div>
                          <div className="space-y-0.5 text-left flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-1 border-b border-slate-100 pb-1">
                              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider block">Latency Down</span>
                              <span className="text-[9px] font-mono text-emerald-600 font-bold font-bold">-14%</span>
                            </div>
                            <p className="text-[11.5px] font-semibold text-[#0D3133] mt-1 line-clamp-2 leading-relaxed">
                              Average SLA response latency down by 14% global team-wide.
                            </p>
                            <p className="text-[9.5px] font-mono text-[#73847B] mt-1">Operational impact: Outperforming SLA</p>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

              </div>
            </section>
              </>
            )}

            {/* BENEFITS SECTION */}
            <section id="why-realtix-benefits-section" className="bg-white py-[78px] md:py-[90px] lg:py-[100px] relative overflow-hidden border-t border-[#E2E0DC]/30">
              <div className="absolute inset-0 realtix-grid-texture opacity-20 pointer-events-none" />
              <div className="max-w-[1240px] mx-auto px-6 relative z-10">
                
                {/* Header Badge */}
                <div className="flex justify-center mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-xs font-mono font-semibold uppercase tracking-widest">
                    WHY REALTIX
                  </div>
                </div>

                {/* Section Title */}
                <h2 className="text-[44px] font-semibold text-[#0D3133] text-center tracking-tight leading-tight max-w-[800px] mx-auto mb-2 font-sans">
                  Support Teams Move Faster With REALTIX
                </h2>

                {/* Section Description */}
                <p className="text-[#73847B] text-lg text-center max-w-[650px] mx-auto mb-8 leading-relaxed font-sans">
                  Reduce manual work, improve team efficiency, and create better support experiences through AI-powered workflows.
                </p>

                {/* Benefit Cards Grid (2x2) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  
                  {/* Card 1 */}
                  <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl p-8 flex flex-col justify-between min-h-[420px] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(7,30,31,0.03)] group">
                    <div>
                      <h3 className="text-xl font-semibold text-[#0D3133] mb-3">Reduce Resolution Time</h3>
                      <p className="text-[#73847B] text-sm leading-relaxed mb-6">
                        Speed up issue resolution through intelligent routing, SLA tracking, and ticket automation.
                      </p>
                    </div>
                    
                    {/* Visual Illustration */}
                    <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-amber-500/5 to-transparent border border-amber-500/10 flex items-center justify-center relative overflow-hidden my-4">
                      <div className="absolute inset-0 bg-radial from-amber-500/5 via-transparent to-transparent opacity-50 pointer-events-none" />
                      <svg className="w-full h-full p-4" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M40,120 Q120,40 200,80 T360,40" stroke="#E2E0DC" strokeWidth="2" strokeDasharray="4 4" />
                        <path d="M40,40 Q160,140 240,60 T360,120" stroke="#0D3133" strokeWidth="1.5" opacity="0.15" />
                        <path d="M40,100 C150,20 250,140 360,30" stroke="#E69F50" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
                        <circle r="4" fill="#E69F50">
                          <animateMotion dur="4s" repeatCount="indefinite" path="M40,100 C150,20 250,140 360,30" />
                        </circle>
                        <g transform="translate(180, 50) rotate(-15)">
                          <rect width="32" height="48" rx="8" fill="#0D3133" />
                          <path d="M0,24 L16,0 L32,24 Z" fill="#E69F50" />
                          <circle cx="16" cy="24" r="5" fill="white" />
                          <path d="M8,48 L16,56 L24,48 Z" fill="#EF4444" />
                        </g>
                      </svg>
                    </div>

                    {/* Metric Outcome Badge */}
                    <span className="bg-[#0D3133] text-white font-mono text-xs font-bold px-4 py-2 rounded-xl inline-block mt-4 self-start shadow-sm">
                      50% Faster Resolution
                    </span>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl p-8 flex flex-col justify-between min-h-[420px] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(7,30,31,0.03)] group">
                    <div>
                      <h3 className="text-xl font-semibold text-[#0D3133] mb-3">Improve Team Productivity</h3>
                      <p className="text-[#73847B] text-sm leading-relaxed mb-6">
                        Balance workloads and eliminate repetitive support activities.
                      </p>
                    </div>

                    {/* Visual Illustration */}
                    <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-[#0D3133]/5 to-transparent border border-[#0D3133]/10 flex items-center justify-center relative overflow-hidden my-4">
                      <svg className="w-full h-full p-4" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="80" y1="80" x2="160" y2="80" stroke="#E2E0DC" strokeWidth="2" />
                        <line x1="240" y1="80" x2="320" y2="80" stroke="#0D3133" strokeWidth="2" strokeDasharray="4 4" />
                        <rect x="20" y="55" width="60" height="50" rx="8" fill="white" stroke="#E2E0DC" strokeWidth="1.5" />
                        <text x="50" y="84" textAnchor="middle" fill="#0D3133" fontSize="10" fontWeight="bold">TICKET</text>
                        <rect x="160" y="45" width="80" height="70" rx="12" fill="#0D3133" />
                        <circle cx="200" cy="70" r="12" fill="#E69F50" opacity="0.2" className="animate-ping" />
                        <circle cx="200" cy="70" r="8" fill="#E69F50" />
                        <text x="200" y="102" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">AI PROCESS</text>
                        <rect x="320" y="55" width="60" height="50" rx="8" fill="white" stroke="#E2E0DC" strokeWidth="1.5" />
                        <text x="350" y="84" textAnchor="middle" fill="#0D3133" fontSize="10" fontWeight="bold">AGENT</text>
                      </svg>
                    </div>

                    {/* Metric Outcome Badge */}
                    <span className="bg-[#0D3133] text-white font-mono text-xs font-bold px-4 py-2 rounded-xl inline-block mt-4 self-start shadow-sm">
                      30% Reduced Agent Workload
                    </span>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl p-8 flex flex-col justify-between min-h-[420px] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(7,30,31,0.03)] group">
                    <div>
                      <h3 className="text-xl font-semibold text-[#0D3133] mb-3">Increase Customer Satisfaction</h3>
                      <p className="text-[#73847B] text-sm leading-relaxed mb-6">
                        Deliver faster support and maintain better customer experiences.
                      </p>
                    </div>

                    {/* Visual Illustration */}
                    <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-transparent border border-emerald-500/10 flex items-center justify-center relative overflow-hidden my-4">
                      <svg className="w-full h-full p-4" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M120,110 A80,80 0 0,1 280,110" stroke="#E2E0DC" strokeWidth="8" strokeLinecap="round" />
                        <path d="M120,110 A80,80 0 0,1 270,105" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeDasharray="300" strokeDashoffset="20" />
                        <circle cx="200" cy="95" r="28" fill="#10B981" opacity="0.1" />
                        <text x="200" y="90" textAnchor="middle" fill="#10B981" fontSize="18" fontWeight="bold">95%</text>
                        <text x="200" y="106" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold">SATISFACTION</text>
                        <g transform="translate(60, 40)">
                          <rect width="65" height="28" rx="6" fill="white" stroke="#10B981" strokeWidth="1.5" />
                          <text x="32" y="18" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold">★ 5.0 rating</text>
                        </g>
                        <g transform="translate(280, 50)">
                          <rect width="60" height="28" rx="6" fill="white" stroke="#E2E0DC" strokeWidth="1" />
                          <text x="30" y="18" textAnchor="middle" fill="#73847B" fontSize="9" fontWeight="bold">10k+ reviews</text>
                        </g>
                      </svg>
                    </div>

                    {/* Metric Outcome Badge */}
                    <span className="bg-[#0D3133] text-white font-mono text-xs font-bold px-4 py-2 rounded-xl inline-block mt-4 self-start shadow-sm">
                      95% CSAT
                    </span>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl p-8 flex flex-col justify-between min-h-[420px] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(7,30,31,0.03)] group">
                    <div>
                      <h3 className="text-xl font-semibold text-[#0D3133] mb-3">Scale Without Complexity</h3>
                      <p className="text-[#73847B] text-sm leading-relaxed mb-6">
                        Support growing teams with centralized workflows and reporting.
                      </p>
                    </div>

                    {/* Visual Illustration */}
                    <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-blue-500/5 to-transparent border border-blue-500/5 flex items-center justify-center relative overflow-hidden my-4">
                      <svg className="w-full h-full p-4" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="40" y1="30" x2="360" y2="30" stroke="#E2E0DC" strokeWidth="0.5" />
                        <line x1="40" y1="65" x2="360" y2="65" stroke="#E2E0DC" strokeWidth="0.5" />
                        <line x1="40" y1="100" x2="360" y2="100" stroke="#E2E0DC" strokeWidth="0.5" strokeDasharray="3 3" />
                        <line x1="40" y1="130" x2="360" y2="130" stroke="#0D3133" strokeWidth="1" />
                        <rect x="70" y="90" width="24" height="40" rx="4" fill="#0D3133" opacity="0.3" />
                        <rect x="130" y="70" width="24" height="60" rx="4" fill="#0D3133" opacity="0.5" />
                        <rect x="190" y="50" width="24" height="80" rx="4" fill="#0D3133" opacity="0.7" />
                        <rect x="250" y="40" width="24" height="90" rx="4" fill="#0D3133" />
                        <rect x="310" y="25" width="24" height="105" rx="4" fill="#E69F50" />
                        <path d="M82,100 Q142,75 202,55 T322,30" fill="none" stroke="#E69F50" strokeWidth="2.5" />
                        <circle cx="322" cy="30" r="4" fill="#E69F50" />
                      </svg>
                    </div>

                    {/* Metric Outcome Badge */}
                    <span className="bg-[#0D3133] text-white font-mono text-xs font-bold px-4 py-2 rounded-xl inline-block mt-4 self-start shadow-sm">
                      100K+ Tickets Processed
                    </span>
                  </div>

                </div>
              </div>
            </section>

            {/* PRICING SECTION */}
            <section id="realtix-pricing-section" className="bg-gradient-to-b from-white to-[#FAFAF9] py-[78px] md:py-[90px] lg:py-[100px] relative overflow-hidden border-t border-[#E2E0DC]/30">
              <div className="absolute inset-0 realtix-grid-texture opacity-30 pointer-events-none" />
              <div className="max-w-[1240px] mx-auto px-6 text-center relative z-10">
                
                {/* Header Badge */}
                <div className="flex justify-center mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-xs font-mono font-semibold uppercase tracking-widest">
                    PRICING
                  </div>
                </div>

                {/* Section Title */}
                <h2 className="text-[44px] font-semibold text-[#0D3133] text-center tracking-tight leading-tight max-w-[800px] mx-auto mb-2 font-sans">
                  Simple Pricing Built For Support Teams
                </h2>

                {/* Section Description */}
                <p className="text-[#73847B] text-lg text-center max-w-[650px] mx-auto mb-6 leading-relaxed font-sans">
                  Start with a free trial and scale as your operations grow.
                </p>

                {/* Billing Toggle */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <span className={`text-sm font-medium transition-colors ${billingPeriod === "monthly" ? "text-[#0D3133] font-semibold" : "text-[#73847B]"}`}>Monthly</span>
                  <button 
                    onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "yearly" : "monthly")}
                    className="w-12 h-6 bg-[#0D3133] rounded-full relative p-1 transition-colors duration-300 focus:outline-none cursor-pointer"
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-all duration-300 ${billingPeriod === "yearly" ? "translate-x-6" : ""}`} />
                  </button>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium transition-colors ${billingPeriod === "yearly" ? "text-[#0D3133] font-semibold" : "text-[#73847B]"}`}>Yearly</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold uppercase tracking-wider animate-pulse">Save 30%</span>
                  </div>
                </div>

                {/* Free Trial Banner */}
                <div className="max-w-[550px] mx-auto mb-8 p-4 rounded-2xl bg-[#E69F50]/5 border border-[#E69F50]/15 flex items-center justify-center gap-3 shadow-sm">
                  <span className="text-base text-left">✨</span>
                  <div className="text-left font-sans">
                    <p className="text-[#0D3133] font-bold text-sm">14-Day Free Trial Available</p>
                    <p className="text-xs text-[#73847B]">Start exploring all capabilities with no commitment.</p>
                  </div>
                </div>

                {/* Pricing Cards centered */}
                <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8 max-w-[950px] mx-auto pt-6">
                  
                  {/* Standard Plan Card */}
                  <div className="flex-1 rounded-[28px] p-[42px] border border-[#E2E0DC] bg-white/70 backdrop-blur-xl shadow-[0_25px_70px_rgba(0,0,0,0.04)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col text-left justify-between">
                    <div className="space-y-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-mono font-bold text-[#73847B] uppercase tracking-wider">Plan Level</span>
                          <h3 className="text-2xl font-semibold text-[#0D3133] font-sans mt-0.5">Standard</h3>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-[#73847B] font-sans h-10">Everything needed to manage and track support operations.</p>
                      </div>
                      
                      <div className="py-6 border-y border-slate-150 flex items-baseline gap-2">
                        <span className="text-5xl font-bold font-sans text-[#0D3133] h-12 transition-all duration-300 transform leading-none">
                          {billingPeriod === "yearly" ? "$5" : "$7"}
                        </span>
                        <span className="text-xs font-mono text-[#73847B]">/ user / month</span>
                      </div>

                      <div className="space-y-3.5 pt-2">
                        <span className="text-xs font-mono font-bold text-[#0D3133] uppercase tracking-widest block mb-1">What's Included</span>
                        {[
                          "Manual Ticket Creation",
                          "Email-to-Ticket Integration",
                          "Portal Ticket Creation",
                          "File Attachments",
                          "Operator Work Logs",
                          "Full System Audit Trail",
                          "Automated Queue Queueing",
                          "SLA Tracking Timers",
                          "Basic Support Reports"
                        ].map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-[#E69F50] shrink-0 mt-0.5" />
                            <span className="text-[#73847B]">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 mt-10">
                      <button 
                        onClick={() => {
                          setSelectedSignupPlan("standard");
                          navigateTo("/signup");
                        }}
                        className="w-full py-4 px-6 rounded-xl font-sans font-semibold text-center text-sm bg-[#0D3133] hover:bg-[#164347] text-white cursor-pointer active:scale-98 transition-all duration-200"
                      >
                        Get Started
                      </button>
                      <button 
                        onClick={() => navigateTo("/pricing/standard")}
                        className="w-full py-3.5 px-6 rounded-xl font-sans font-semibold text-center text-sm bg-transparent border border-[#E2E0DC] text-[#0D3133] hover:bg-slate-50 cursor-pointer active:scale-98 transition-all duration-200"
                      >
                        See All Features
                      </button>
                    </div>
                  </div>

                  {/* Premium Plan Card */}
                  <div className="flex-1 rounded-[28px] p-[42px] border-2 border-[#E69F50] bg-[#0D3133] text-white shadow-[0_25px_70px_rgba(230,159,80,0.12)] lg:scale-[1.05] transition-all duration-300 flex flex-col text-left justify-between relative overflow-hidden z-10">
                    <div className="absolute top-4 right-4 bg-[#E69F50] text-[#0D3133] font-mono font-bold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full shadow-sm">
                      Most Popular
                    </div>
                    
                    <div className="space-y-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-mono text-slate-300 uppercase tracking-wider block">Plan Level</span>
                          <h3 className="text-2xl font-semibold text-white font-sans mt-0.5">Premium</h3>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-slate-300 font-sans h-10">Advanced automation, AI, and knowledge capabilities for scaling teams.</p>
                      </div>
                      
                      <div className="py-6 border-y border-white/10 flex items-baseline gap-2">
                        <span className="text-5xl font-bold font-sans text-[#E69F50] h-12 transition-all duration-300 transform leading-none">
                          {billingPeriod === "yearly" ? "$9" : "$11"}
                        </span>
                        <span className="text-xs font-mono text-slate-300">/ user / month</span>
                      </div>

                      <div className="space-y-3.5 pt-2">
                        <span className="text-xs font-mono font-bold text-[#E69F50] uppercase tracking-widest block mb-1">Plus Everything in Standard, And:</span>
                        {[
                          "Artificial Intelligence Engine",
                          "AI Automated Post-Mortem Summaries",
                          "One-click Thread Summarization",
                          "Smart Auto-Draft Suggestions",
                          "Public Onboarding Knowledge Base",
                          "Community Peer Forums Discussions",
                          "Custom Multi-tenant SLA Rules",
                          "Skill-Based Auto Routing Agent"
                        ].map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-[#E69F50] shrink-0 mt-0.5" />
                            <span className="text-slate-200 font-medium">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 mt-10">
                      <button 
                        onClick={() => {
                          setSelectedSignupPlan("premium");
                          navigateTo("/signup");
                        }}
                        className="w-full py-4 px-6 rounded-xl font-sans font-bold text-center text-sm bg-[#E69F50] hover:bg-[#d58e41] text-[#0D3133] cursor-pointer active:scale-98 transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        Get Started
                      </button>
                      <button 
                        onClick={() => navigateTo("/pricing/premium")}
                        className="w-full py-3.5 px-6 rounded-xl font-sans font-semibold text-center text-sm bg-transparent border border-white/20 text-white hover:bg-white/5 cursor-pointer active:scale-98 transition-all duration-200"
                      >
                        See All Features
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section id="realtix-testimonials-section" className="bg-white py-[78px] md:py-[90px] lg:py-[100px] relative overflow-hidden border-t border-[#E2E0DC]/30">
              <div className="absolute inset-0 realtix-grid-texture opacity-[0.15] pointer-events-none" />
              <div className="max-w-[1240px] mx-auto px-6 relative z-10">
                
                {/* Header Badge */}
                <div className="flex justify-center mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-xs font-mono font-semibold uppercase tracking-widest">
                    CUSTOMER STORIES
                  </div>
                </div>

                {/* Section Title */}
                <h2 className="text-[44px] font-semibold text-[#0D3133] text-center tracking-tight leading-tight max-w-[800px] mx-auto mb-2 font-sans">
                  Teams Love Working With REALTIX
                </h2>

                {/* Section Description */}
                <p className="text-[#73847B] text-lg text-center max-w-[650px] mx-auto mb-16 leading-relaxed font-sans">
                  Hear directly from operational managers and support leaders executing high-capacity ticketing queues across global SaaS and infrastructure hosts.
                </p>

                {/* Testimonial Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Card 1 */}
                  <div className="bg-white/60 backdrop-blur-md border border-[#E2E0DC]/60 rounded-3xl p-8 flex flex-col justify-between min-h-[300px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(7,30,31,0.03)] group relative">
                    <div className="space-y-6">
                      {/* Ratings stars */}
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-4 h-4 fill-[#E69F50] text-[#E69F50]" />
                        ))}
                      </div>
                      
                      {/* Review Block */}
                      <p className="text-[#0D3133] text-base leading-relaxed font-sans font-medium">
                        “REALTIX reduced our average resolution time by nearly 45%. The automation rules and routing engines are robust, allowing us to hit SLAs without manual sorting.”
                      </p>
                    </div>

                    {/* Author block */}
                    <div className="flex items-center gap-4 pt-8 border-t border-[#E2E0DC]/40 mt-6">
                      <div className="w-12 h-12 rounded-full bg-[#E69F50]/10 text-[#E69F50] font-sans font-bold text-sm flex items-center justify-center border border-[#E69F50]/20">
                        SJ
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold text-sm text-[#0D3133]">Sarah Johnson</h4>
                        <p className="text-xs text-[#73847B]">IT Operations Manager • TechFlow</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white/60 backdrop-blur-md border border-[#E2E0DC]/60 rounded-3xl p-8 flex flex-col justify-between min-h-[300px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(7,30,31,0.03)] group relative">
                    <div className="space-y-6">
                      {/* Ratings stars */}
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-4 h-4 fill-[#E69F50] text-[#E69F50]" />
                        ))}
                      </div>
                      
                      {/* Review Block */}
                      <p className="text-[#0D3133] text-base leading-relaxed font-sans font-medium">
                        “We deployed client queues in under an hour. The AI thread summaries and smart reply suggestions completely removed repetitive manual draft writing for our L1 support tiers.”
                      </p>
                    </div>

                    {/* Author block */}
                    <div className="flex items-center gap-4 pt-8 border-t border-[#E2E0DC]/40 mt-6">
                      <div className="w-12 h-12 rounded-full bg-[#0D3133]/5 text-[#0D3133] font-sans font-bold text-sm flex items-center justify-center border border-[#0D3133]/15">
                        ML
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold text-sm text-[#0D3133]">Michael Lee</h4>
                        <p className="text-xs text-[#73847B]">Support Lead • CloudOps</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white/60 backdrop-blur-md border border-[#E2E0DC]/60 rounded-3xl p-8 flex flex-col justify-between min-h-[300px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(7,30,31,0.03)] group relative">
                    <div className="space-y-6">
                      {/* Ratings stars */}
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-4 h-4 fill-[#E69F50] text-[#E69F50]" />
                        ))}
                      </div>
                      
                      {/* Review Block */}
                      <p className="text-[#0D3133] text-base leading-relaxed font-sans font-medium">
                        “The detailed analytics dashboards and complete operator audit logs transformed our support process visibility. It's security compliant and structurally beautiful.”
                      </p>
                    </div>

                    {/* Author block */}
                    <div className="flex items-center gap-4 pt-8 border-t border-[#E2E0DC]/40 mt-6">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-800 font-sans font-bold text-sm flex items-center justify-center border border-emerald-500/15">
                        PK
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold text-sm text-[#0D3133]">Priya Kumar</h4>
                        <p className="text-xs text-[#73847B]">Customer Experience Manager • SupportOne</p>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* FAQ SECTION */}
            <section id="realtix-faq-section" className="bg-[#FAFAF9] py-[78px] md:py-[90px] lg:py-[100px] relative overflow-hidden border-t border-[#E2E0DC]/30">
              <div className="absolute inset-0 realtix-grid-texture opacity-[0.10] pointer-events-none" />
              <div className="max-w-[1240px] mx-auto px-6 relative z-10">
                
                {/* Header Badge */}
                <div className="flex justify-center mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-xs font-mono font-semibold uppercase tracking-widest">
                    FAQ
                  </div>
                </div>

                {/* Section Title */}
                <h2 className="text-[44px] font-semibold text-[#0D3133] text-center tracking-tight leading-tight max-w-[800px] mx-auto mb-2 font-sans">
                  Frequently Asked Questions
                </h2>

                {/* Section Description */}
                <p className="text-[#73847B] text-lg text-center max-w-[650px] mx-auto mb-10 leading-relaxed font-sans">
                  Find fast answers regarding email conversions, SLA policies, AI agent copilot access, and platform integrations.
                </p>

                {/* Search Bar */}
                <div className="max-w-[600px] mx-auto mb-16 relative">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-4 h-4 text-[#73847B]" />
                  </div>
                  <input 
                    type="text"
                    value={faqSearchQuery}
                    onChange={(e) => setFaqSearchQuery(e.target.value)}
                    placeholder="Search questions..."
                    className="w-full pl-12 pr-10 py-4 rounded-2xl border border-[#E2E0DC] text-sm text-[#0D3133] bg-white focus:outline-none focus:border-[#E69F50] focus:ring-1 focus:ring-[#E69F50] transition-colors"
                  />
                  {faqSearchQuery && (
                    <button 
                      onClick={() => setFaqSearchQuery("")}
                      className="absolute inset-y-0 right-4 flex items-center text-xs text-[#73847B] hover:text-[#0D3133] font-mono font-bold"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Accordion Questions List */}
                <div className="max-w-[800px] mx-auto space-y-4">
                  {(() => {
                    const rawFaqs = [
                      {
                        q: "Can users create tickets via email?",
                        a: "Yes, REALTIX features bidirectional email-to-ticket conversion. Inbound customer emails are parsed instantly, generating fully formatted ticket nodes while retaining HTML structure and file attachments up to 100MB."
                      },
                      {
                        q: "Can workflows be customized?",
                        a: "Absolutely. Define rule-based conditions, automated escalation paths, group workloads assignment, and customizable auto-responders to adapt REALTIX perfectly to your service queue constraints."
                      },
                      {
                        q: "Does REALTIX support SLA policies?",
                        a: "Yes. Set specific operational SLA timers based on ticket severity levels (L1/L2/L3) and automate active notifications for team leaders when response or resolution countdown thresholds approach breach levels."
                      },
                      {
                        q: "Can tickets be merged?",
                        a: "Yes, users can merge coordinate threads or repeating issues into a singular parent ticket. Historical comments, updates, and chronological audits remain unified for pristine compliance tracking."
                      },
                      {
                        q: "Is AI included?",
                        a: "Intelligent summarization, automatic classification, and Smart Copilot drafts are available, matching advanced LLM capabilities directly within the Premium Elite subscription plans."
                      },
                      {
                        q: "Can I customize branding?",
                        a: "Yes, adapt self-service portals, customized submission wizards, automatic email templates, and private subdomain naming formats to reflect your corporate identity."
                      },
                      {
                        q: "Can I create knowledge articles?",
                        a: "Yes, the platform includes a direct publishing system to build, format, and deploy public knowledge bases and help documentation perfect for onboarding users and optimizing self-solving."
                      },
                      {
                        q: "Can incidents be tracked?",
                        a: "Yes, configure visual sequence logs, system outage alerts, and design post-mortem guides. AI engines instantly summarize chronological activities into coherent summary reports."
                      },
                      {
                        q: "Do mobile apps exist?",
                        a: "REALTIX works as a responsive Progressive Web App. Operators can securely manage, comment, resolve, and inspect active metrics dashboards directly on mobile browsers with no feature degradation."
                      },
                      {
                        q: "Do you provide onboarding?",
                        a: "Yes, our technical onboarding engineers assist with migration, API credential matching, SAML SSO directory setups, and rule-building during custom sandbox windows."
                      }
                    ];

                    const filtered = rawFaqs.filter(item => 
                      item.q.toLowerCase().includes(faqSearchQuery.toLowerCase()) || 
                      item.a.toLowerCase().includes(faqSearchQuery.toLowerCase())
                    );

                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-12 bg-white rounded-2xl border border-[#E2E0DC]/60 p-8 space-y-2">
                          <p className="text-sm text-[#73847B] font-mono uppercase">0 RESULTS FOUND</p>
                          <p className="text-base text-[#0D3133]">No FAQs match your search parameters. Try searching terms like "SLA", "email", "AI", or "branding".</p>
                        </div>
                      );
                    }

                    return filtered.map((item, idx) => {
                      const idKey = rawFaqs.findIndex(f => f.q === item.q);
                      const isExpanded = !!expandedFaqIndices[idKey];
                      return (
                        <div 
                          key={idx} 
                          className="bg-white border border-[#E2E0DC]/60 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:border-[#E2E0DC] hover:shadow-realtix-light text-left"
                        >
                          <button
                            onClick={() => {
                              setExpandedFaqIndices(prev => ({
                                ...prev,
                                [idKey]: !prev[idKey]
                              }));
                            }}
                            className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none transition-colors"
                          >
                            <span className="font-semibold text-base text-[#0D3133] font-sans">
                              {item.q}
                            </span>
                            <span className={`w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-[#E2E0DC]/30 text-[#0D3133] transition-transform duration-300 ${isExpanded ? "rotate-180 bg-[#0D3133] text-white" : ""}`}>
                              <ChevronDown className="w-4 h-4" />
                            </span>
                          </button>
                          
                          <div 
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${
                              isExpanded ? "max-h-[300px] border-t border-[#E2E0DC]/30" : "max-h-0"
                            }`}
                          >
                            <div className="p-6 text-[#73847B] text-sm leading-relaxed bg-[#FAFAF9]/30">
                              {item.a}
                            </div>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>

              </div>
            </section>

            {/* BLOGS SECTION */}
            <section id="realtix-blogs-section" className="bg-white py-[78px] md:py-[90px] lg:py-[100px] relative overflow-hidden border-t border-[#E2E0DC]/30">
              <div className="absolute inset-0 realtix-grid-texture opacity-[0.15] pointer-events-none" />
              <div className="max-w-[1240px] mx-auto px-6 relative z-10">
                
                {/* Header Badge */}
                <div className="flex justify-center mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E69F50]/8 border border-[#E69F50]/15 text-[#E69F50] text-xs font-mono font-semibold uppercase tracking-widest">
                    RESOURCES
                  </div>
                </div>

                {/* Section Title */}
                <h2 className="text-[44px] font-semibold text-[#0D3133] text-center tracking-tight leading-tight max-w-[800px] mx-auto mb-2 font-sans">
                  Latest Insights & Guides
                </h2>

                {/* Section Description */}
                <p className="text-[#73847B] text-lg text-center max-w-[650px] mx-auto mb-8 leading-relaxed font-sans">
                  Deep technical articles on operational efficiency, support diagnostics, queue modeling, and cutting-edge machine learning.
                </p>

                {/* Asymmetric Blog Cards Layout */}
                <div className="space-y-8 text-left">
                  {/* Top Row: 3 Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    
                    {/* Blog Card 1 */}
                    <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl overflow-hidden hover:shadow-realtix-medium transition-all duration-300 group flex flex-col justify-between h-[480px]">
                      <div>
                        {/* Custom SVG thumbnail 1 */}
                        <div className="w-full h-48 relative overflow-hidden bg-[#071E1F]">
                          <svg viewBox="0 0 400 200" fill="none" className="w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500">
                            <path d="M 50 100 Q 150 50 200 120 T 350 100" stroke="#E69F50" strokeWidth="2" opacity="0.3" />
                            <circle cx="200" cy="110" r="45" fill="#E69F50" opacity="0.08" />
                            <rect x="150" y="75" width="100" height="50" rx="10" fill="#0D3133" stroke="#E69F50" strokeWidth="1.5" />
                            <path d="M 170 100 L 230 100" stroke="white" strokeWidth="2" />
                            <path d="M 170 112 L 210 112" stroke="white" strokeWidth="2" opacity="0.6" />
                            <text x="200" y="65" fill="#E69F50" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">AI ENGINE</text>
                            <circle cx="300" cy="60" r="10" fill="#E69F50" />
                          </svg>
                        </div>
                        
                        <div className="p-6 space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase tracking-wider bg-[#E69F50]/8 px-2.5 py-1 rounded border border-[#E69F50]/15">
                              Artificial Intelligence
                            </span>
                            <span className="text-[11px] font-mono text-[#73847B]">5 min read</span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#0D3133] group-hover:text-[#E69F50] transition-colors leading-tight font-sans">
                            How AI Changes Ticketing
                          </h3>
                          <p className="text-xs text-[#73847B] line-clamp-2 leading-relaxed font-sans">
                            Explore how automated analysis loops, smart replies, and chronological thread summarizers optimize helpdesk agent efficiencies.
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-0">
                        <span className="text-xs font-mono font-bold text-[#0D3133] group-hover:text-[#E69F50] flex items-center gap-1.5 transition-colors">
                          Read More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>

                    {/* Blog Card 2 */}
                    <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl overflow-hidden hover:shadow-realtix-medium transition-all duration-300 group flex flex-col justify-between h-[480px]">
                      <div>
                        {/* Custom SVG thumbnail 2 */}
                        <div className="w-full h-48 relative overflow-hidden bg-[#071E1F]">
                          <svg viewBox="0 0 400 200" fill="none" className="w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500">
                            <path d="M 50 150 C 120 130 150 40 350 40" stroke="#063133" strokeWidth="1.5" />
                            <path d="M 50 150 C 120 100 180 80 350 30" stroke="#E69F50" strokeWidth="2" strokeLinecap="round" />
                            <circle cx="350" cy="30" r="5" fill="#E69F50" />
                            <line x1="50" y1="150" x2="350" y2="150" stroke="#73847B" strokeWidth="1" strokeDasharray="4 4" />
                            <text x="60" y="55" fill="#73847B" fontSize="10" fontFamily="monospace">RESOLUTION TIME: -45%</text>
                            <circle cx="200" cy="110" r="3" fill="#E69F50" />
                          </svg>
                        </div>
                        
                        <div className="p-6 space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                              Analytics & Metrics
                            </span>
                            <span className="text-[11px] font-mono text-[#73847B]">4 min read</span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#0D3133] group-hover:text-[#E69F50] transition-colors leading-tight font-sans">
                            Reducing Resolution Time
                          </h3>
                          <p className="text-xs text-[#73847B] line-clamp-2 leading-relaxed font-sans">
                            A diagnostic map modeling automatic agent assign rules, SLA thresholds, and team workload balances to expedite ticket closure.
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-0">
                        <span className="text-xs font-mono font-bold text-[#0D3133] group-hover:text-[#E69F50] flex items-center gap-1.5 transition-colors">
                          Read More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>

                    {/* Blog Card 3 */}
                    <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl overflow-hidden hover:shadow-realtix-medium transition-all duration-300 group flex flex-col justify-between h-[480px]">
                      <div>
                        {/* Custom SVG thumbnail 3 */}
                        <div className="w-full h-48 relative overflow-hidden bg-[#071E1F]">
                          <svg viewBox="0 0 400 200" fill="none" className="w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500">
                            <rect x="120" y="35" width="160" height="30" rx="6" fill="#E69F50" fillOpacity="0.1" stroke="#E69F50" strokeWidth="1.5" />
                            <text x="200" y="53" fill="#E69F50" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">L1 - CRITICAL (SLA: 1hr)</text>
                            
                            <rect x="120" y="80" width="160" height="30" rx="6" fill="#73847B" fillOpacity="0.1" stroke="#73847B" strokeWidth="1" />
                            <text x="200" y="98" fill="#73847B" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">L2 - HIGH (SLA: 4hr)</text>
                            
                            <rect x="120" y="125" width="160" height="30" rx="6" fill="#0D3133" stroke="#1F5B60" strokeWidth="1" />
                            <text x="200" y="143" fill="#73847B" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">L3 - NORMAL (SLA: 24hr)</text>
                          </svg>
                        </div>
                        
                        <div className="p-6 space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                              Best Practices
                            </span>
                            <span className="text-[11px] font-mono text-[#73847B]">6 min read</span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#0D3133] group-hover:text-[#E69F50] transition-colors leading-tight font-sans">
                            L1 vs L2 vs L3 Priority Guide
                          </h3>
                          <p className="text-xs text-[#73847B] line-clamp-2 leading-relaxed font-sans">
                            Define, enforce, and prioritize inbound client requirements to optimize operational targets while maintaining pristine service structures.
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-0">
                        <span className="text-xs font-mono font-bold text-[#0D3133] group-hover:text-[#E69F50] flex items-center gap-1.5 transition-colors">
                          Read More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Bottom Row: 2 Cards Centered */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[820px] mx-auto">
                    
                    {/* Blog Card 4 */}
                    <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl overflow-hidden hover:shadow-realtix-medium transition-all duration-300 group flex flex-col justify-between h-[480px]">
                      <div>
                        {/* Custom SVG thumbnail 4 */}
                        <div className="w-full h-48 relative overflow-hidden bg-[#071E1F]">
                          <svg viewBox="0 0 400 200" fill="none" className="w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500">
                            <circle cx="200" cy="85" r="28" stroke="#E69F50" strokeWidth="2" />
                            <line x1="220" y1="105" x2="250" y2="135" stroke="#E69F50" strokeWidth="3" strokeLinecap="round" />
                            <rect x="140" y="150" width="120" height="15" rx="4" fill="#0D3133" stroke="#73847B" strokeWidth="1" />
                            <text x="200" y="161" fill="white" fontSize="9" textAnchor="middle" fontFamily="monospace">search query...</text>
                          </svg>
                        </div>
                        
                        <div className="p-6 space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                              Self-Service
                            </span>
                            <span className="text-[11px] font-mono text-[#73847B]">3 min read</span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#0D3133] group-hover:text-[#E69F50] transition-colors leading-tight font-sans">
                            Building Better Knowledge Bases
                          </h3>
                          <p className="text-xs text-[#73847B] line-clamp-2 leading-relaxed font-sans">
                            Unlock SEO-onboarding indices, dynamic peer communities, and automated helper tools to decrease incoming ticket queues.
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-0">
                        <span className="text-xs font-mono font-bold text-[#0D3133] group-hover:text-[#E69F50] flex items-center gap-1.5 transition-colors">
                          Read More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>

                    {/* Blog Card 5 */}
                    <div className="bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-3xl overflow-hidden hover:shadow-realtix-medium transition-all duration-300 group flex flex-col justify-between h-[480px]">
                      <div>
                        {/* Custom SVG thumbnail 5 */}
                        <div className="w-full h-48 relative overflow-hidden bg-[#071E1F]">
                          <svg viewBox="0 0 400 200" fill="none" className="w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500">
                            <circle cx="100" cy="100" r="16" fill="#0D3133" stroke="#E2E0DC" strokeWidth="1.5" />
                            <text x="100" y="104" fill="white" fontSize="9" textAnchor="middle" fontWeight="bold">IN</text>
                            <line x1="116" y1="100" x2="184" y2="100" stroke="#E69F50" strokeWidth="2" strokeDasharray="3 3" />
                            <rect x="184" y="80" width="32" height="40" rx="8" fill="#E69F50" />
                            <text x="200" y="104" fill="#071E1F" fontSize="11" textAnchor="middle" fontWeight="bold">⚙</text>
                            <line x1="216" y1="100" x2="284" y2="100" stroke="#E2E0DC" strokeWidth="2" />
                            <circle cx="300" cy="100" r="16" fill="#10B981" />
                            <text x="300" y="104" fill="white" fontSize="9" textAnchor="middle" fontWeight="bold">OUT</text>
                          </svg>
                        </div>
                        
                        <div className="p-6 space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                              Workforce
                            </span>
                            <span className="text-[11px] font-mono text-[#73847B]">4 min read</span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#0D3133] group-hover:text-[#E69F50] transition-colors leading-tight font-sans">
                            Improving Support Productivity
                          </h3>
                          <p className="text-xs text-[#73847B] line-clamp-2 leading-relaxed font-sans">
                            Discover strategies to bypass support fatigue, design workload limits, and balance ticket weights cleanly within automated grids.
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-0">
                        <span className="text-xs font-mono font-bold text-[#0D3133] group-hover:text-[#E69F50] flex items-center gap-1.5 transition-colors">
                          Read More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </section>

            {/* CONTACT SECTION */}
            <section id="realtix-contact-section" className="bg-gradient-to-br from-[#071E1F] to-[#0D3133] py-[78px] md:py-[90px] lg:py-[100px] relative overflow-hidden border-t border-[#1F5B60]/30 text-white">
              {/* Overlay grid mesh at 5% */}
              <div className="absolute inset-0 realtix-grid-texture-dark opacity-10 pointer-events-none" />
              
              {/* Blur accent glow */}
              <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#E69F50] opacity-[0.06] blur-[150px] pointer-events-none" />
              <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white opacity-[0.03] blur-[150px] pointer-events-none" />

              <div className="max-w-[1240px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Column: Coordinates details + custom communication interactive vector */}
                <div className="lg:col-span-5 space-y-8 text-left">
                  <div className="space-y-4">
                    <span className="text-xs font-mono text-[#E69F50] uppercase tracking-widest font-bold block">TALK TO OUR TEAM</span>
                    <h2 className="text-[44px] font-semibold text-white tracking-tight leading-tight font-sans">
                      Start Optimizing Your Customer Care Loops
                    </h2>
                    <p className="text-[#73847B] text-base leading-relaxed">
                      Connect with onboarding experts and standard software architects. Let us configure isolated containers and link your database instances securely.
                    </p>
                  </div>

                  {/* Concrete Contacts */}
                  <div className="space-y-4 pt-6 border-t border-white/10 text-sm">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#E69F50]" />
                      <span>+1 (800) 555-0199 <span className="text-xs text-[#73847B]">(Toll-Free Support Hotline)</span></span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#E69F50]" />
                      <span>operator-onboarding@realtix.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#E69F50]" />
                      <span>742 AdamsBridge Highway, Phase 4, Singapore</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="w-4 h-4 text-[#E69F50] mt-0.5" />
                      <div>
                        <p className="font-semibold">Support availability:</p>
                        <p className="text-xs text-slate-300">24/7/365 Developer hotline &amp; enterprise standby engineering.</p>
                      </div>
                    </div>
                  </div>

                  {/* Communication Illustration SVG */}
                  <div className="pt-6 relative max-w-[380px] hidden md:block">
                    <svg viewBox="0 0 400 200" fill="none" className="w-full bg-[#071E1F]/60 border border-white/10 rounded-2xl p-6">
                      {/* Floating dots representing channels */}
                      <circle cx="100" cy="100" r="32" fill="#E69F50" fillOpacity="0.1" />
                      <path d="M 88 100 Q 100 88 112 100 L 100 112 Z" fill="#E69F50" />
                      
                      <line x1="132" y1="100" x2="268" y2="100" stroke="white" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
                      
                      <g transform="translate(180, 50)" className="animate-bounce" style={{ animationDuration: '3s' }}>
                        <rect width="60" height="25" rx="4" fill="#0D3133" stroke="white" strokeWidth="0.5" />
                        <text x="30" y="15" fill="white" fontSize="8" textAnchor="middle" fontFamily="monospace">Emails sync</text>
                      </g>

                      <g transform="translate(160, 120)" className="animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                        <rect width="70" height="25" rx="4" fill="#093133" stroke="#E69F50" strokeWidth="0.5" />
                        <text x="35" y="15" fill="#E69F50" fontSize="8" textAnchor="middle" fontFamily="monospace">Real-time DB</text>
                      </g>

                      <circle cx="300" cy="100" r="28" fill="white" fillOpacity="0.05" stroke="white" strokeWidth="1" />
                      <text x="300" y="103" fill="white" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">METRICS</text>
                    </svg>
                  </div>
                </div>

                {/* Right Column: Interactive Form */}
                <div className="lg:col-span-7 bg-white rounded-3xl p-8 lg:p-10 border border-white/10 text-[#0D3133] shadow-realtix-heavy">
                  {contactFormSubmitted ? (
                    <div className="text-center py-12 space-y-6">
                      <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
                        <CheckCircle2 className="w-8 h-8 font-bold" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-semibold tracking-tight">Message Received!</h3>
                        <p className="text-sm text-[#73847B] max-w-[420px] mx-auto leading-relaxed">
                          Your support node project parameter details have been dispatched to the REALTIX onboarding team. An expert architect will reach out to <span className="font-bold text-[#0D3133]">{contactEmail}</span> within 2 hours.
                        </p>
                      </div>
                      
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl font-mono text-xs max-w-[400px] mx-auto text-left">
                        <p className="text-[#73847B]">DISPATCH REFERENCE ID</p>
                        <p className="font-bold mt-1 text-sm text-[#0D3133]">
                          TX-ONB-{100000 + Math.floor(Math.random() * 900000)}
                        </p>
                      </div>

                      <button 
                        onClick={() => {
                          setContactFormSubmitted(false);
                          setContactName("");
                          setContactCompany("");
                          setContactEmail("");
                          setContactMessage("");
                          setContactDemoRequested(false);
                        }}
                        className="px-6 py-3 bg-[#0D3133] hover:bg-[#164347] text-white font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all focus:outline-none"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  ) : (
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!contactName || !contactEmail || !contactMessage) {
                          alert("Please fill in the required fields (Name, Email, Message).");
                          return;
                        }
                        setContactSubmitLoading(true);
                        setTimeout(() => {
                          setContactSubmitLoading(false);
                          setContactFormSubmitted(true);
                        }, 1200);
                      }} 
                      className="space-y-5 text-left"
                    >
                      <div className="space-y-1">
                        <h3 className="text-2xl font-semibold tracking-tight text-[#0D3133]">Build Your Custom Node</h3>
                        <p className="text-xs text-[#73847B]">Input your exact workspace requirements below.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Your Full Name *</label>
                          <input 
                            type="text"
                            required
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Marcus Vance"
                            className="w-full text-sm p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Company Name</label>
                          <input 
                            type="text"
                            value={contactCompany}
                            onChange={(e) => setContactCompany(e.target.value)}
                            placeholder="Acme Infrastructure"
                            className="w-full text-sm p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Work Email Address *</label>
                          <input 
                            type="email"
                            required
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="marcus@acme.com"
                            className="w-full text-sm p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Expected Team Size</label>
                          <select 
                            value={contactTeamSize}
                            onChange={(e) => setContactTeamSize(e.target.value)}
                            className="w-full text-sm p-4 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133]"
                          >
                            <option value="1-10">1 - 10 Operators</option>
                            <option value="11-50">11 - 50 Operators</option>
                            <option value="51-200">51 - 200 Operators</option>
                            <option value="201+">201+ Enterprise Level</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Message Details *</label>
                        <textarea 
                          required
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Tell us about your SLA metrics, custom routes requirements, or database integrations..."
                          className="w-full text-sm p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133]"
                        />
                      </div>

                      {/* Checkbox */}
                      <div className="flex items-start gap-2.5 pt-1">
                        <input 
                          type="checkbox"
                          id="contact-demo"
                          checked={contactDemoRequested}
                          onChange={(e) => setContactDemoRequested(e.target.checked)}
                          className="w-4 h-4 text-[#0D3133] border-[#E2E0DC] rounded mt-0.5 cursor-pointer focus:ring-0"
                        />
                        <label htmlFor="contact-demo" className="text-xs text-[#73847B] leading-relaxed cursor-pointer select-none">
                          I want to request a live developer sandbox demonstration with active Spanner database connection vectors.
                        </label>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={contactSubmitLoading}
                        className="w-full py-4 text-center text-xs font-bold font-mono uppercase tracking-wider text-white bg-[#0D3133] hover:bg-[#164347] disabled:opacity-50 focus:outline-none rounded-xl cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2"
                      >
                        {contactSubmitLoading ? (
                          <>
                            <Server className="w-4 h-4 animate-spin" />
                            <span>Broadcasting Credentials...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Dispatch Project Parameters</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>

              </div>
            </section>
          </div>
                );
              }

              if (currentPath.startsWith("/features")) {
                return (
                  <SaaSFeaturesPage
                    currentPath={currentPath}
                    navigateTo={navigateTo}
                    b1Subject={b1Subject}
                    setB1Subject={setB1Subject}
                    b1Priority={b1Priority}
                    setB1Priority={setB1Priority}
                    b1AssignedAgent={b1AssignedAgent}
                    setB1AssignedAgent={setB1AssignedAgent}
                    b1TicketsList={b1TicketsList}
                    setB1TicketsList={setB1TicketsList}
                    b1SuccessMessage={b1SuccessMessage}
                    handleSubmitTicket={handleSubmitTicket}
                    b2CustomSubject={b2CustomSubject}
                    setB2CustomSubject={setB2CustomSubject}
                    b2Confidence={b2Confidence}
                    setB2Confidence={setB2Confidence}
                    faqSearchQuery={faqSearchQuery}
                    setFaqSearchQuery={setFaqSearchQuery}
                    csatScoreVal={csatScoreVal}
                    agentWorkloadVal={agentWorkloadVal}
                    averageResolutionVal={averageResolutionVal}
                  />
                );
              }

              if (currentPath === "/pricing") {
                return (
                  <SaaSPricingPage
                    navigateTo={navigateTo}
                    billingPeriod={billingPeriod}
                    setBillingPeriod={setBillingPeriod}
                  />
                );
              }

              if (currentPath === "/pricing/compare") {
                return (
                  <SaaSPricingComparePage
                    navigateTo={navigateTo}
                    faqSearchQuery={faqSearchQuery}
                    setFaqSearchQuery={setFaqSearchQuery}
                    onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)}
                  />
                );
              }

              if (currentPath === "/benefits") {
                return <SaaSBenefitsPage navigateTo={navigateTo} onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)} />;
              }

              if (currentPath === "/blogs") {
                return <SaaSBlogsPage navigateTo={navigateTo} onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)} />;
              }

              if (currentPath === "/contact") {
                return (
                  <SaaSContactPage
                    navigateTo={navigateTo}
                    contactFormSubmitted={contactFormSubmitted}
                    setContactFormSubmitted={setContactFormSubmitted}
                    contactSubmitLoading={contactSubmitLoading}
                    setContactSubmitLoading={setContactSubmitLoading}
                    contactName={contactName}
                    setContactName={setContactName}
                    contactEmail={contactEmail}
                    setContactEmail={setContactEmail}
                    contactCompany={contactCompany}
                    setContactCompany={setContactCompany}
                    contactTeamSize={contactTeamSize}
                    setContactTeamSize={setContactTeamSize}
                    contactMessage={contactMessage}
                    setContactMessage={setContactMessage}
                  />
                );
              }

              if (currentPath === "/login") {
                return <SaaSLoginPage navigateTo={navigateTo} />;
              }

              return (
                <div className="py-24 text-center space-y-6">
                  <h3 className="text-2xl font-bold">Page Not Found</h3>
                  <button onClick={() => navigateTo("/")} className="px-5 py-2 bg-[#0D3133] text-white rounded-xl cursor-pointer font-sans">Back Home</button>
                </div>
              );
            })()}
          </div>
        )}

        { false && (<>

          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Quick Specs highlights */}
              <div className="lg:col-span-2 space-y-6">
                <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light space-y-6">
                  <div className="border-b border-[#E2E0DC]/60 pb-4">
                    <h3 className="text-xl font-semibold text-[#0D3133]">Architecture Architecture Principles</h3>
                    <p className="text-sm text-[#73847B] mt-1">Foundational principles designed to guide every visual interface of the REALTIX platform.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-[#E69F50] uppercase tracking-wider font-semibold">01 / Quiet Confidence</span>
                      <p className="text-sm text-[#73847B]">
                        Zero gimmick. White space is active. No heavy borders, no colorful glowing trails. Contrast is achieved purely through precise layouts, subtle typography weights, and generous padding.
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-[#E69F50] uppercase tracking-wider font-semibold">02 / Enterprise Trust</span>
                      <p className="text-sm text-[#73847B]">
                        Utilizes Deep Teal (<code className="bg-[#0D3133]/5 px-1.5 py-0.5 rounded text-[11px] font-mono">#0D3133</code>) as the anchor. Emphasizes strict typographic scale and geometric balance to evoke Stripe and Linear standard luxury.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-mono text-[#E69F50] uppercase tracking-wider font-semibold">03 / Controlled Accentuation</span>
                      <p className="text-sm text-[#73847B]">
                        Sparks of Accent Orange (<code className="bg-[#0D3133]/5 px-1.5 py-0.5 rounded text-[11px] font-mono">#E69F50</code>) are reserved specifically for micro active states, critical CTAs, and badges. Must never exceed 15% of any viewport.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-mono text-[#E69F50] uppercase tracking-wider font-semibold">04 / Absolute Scale Precision</span>
                      <p className="text-sm text-[#73847B]">
                        Rigid spacing rulers ensure exact layouts where sections sit <code className="bg-[#0D3133]/5 px-1 py-0.5 rounded text-[11px] font-mono">140px</code> apart, main visual components keep `48px` headings-to-content buffers, and standard templates sit within `24px` margins.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                  <h3 className="text-lg font-semibold text-[#0D3133] mb-4">Design Tokens Cheat Sheet (React/Tailwind Code)</h3>
                  <div className="relative">
                    <pre className="bg-[#071E1F] text-slate-200 text-xs p-5 rounded-xl font-mono overflow-x-auto leading-relaxed border border-[#164347]">
{`// tailwind.config.ts / @theme definitions
@theme {
  --color-brand-teal: #0D3133;
  --color-accent-orange: #E69F50;
  --color-neutral-border: #E2E0DC;
  --color-brand-sage: #73847B;

  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #FAFAF9;
  --color-bg-dark: #071E1F;

  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  --shadow-realtix-light: 0 4px 12px rgba(0,0,0,0.03);
  --shadow-realtix-medium: 0 10px 30px rgba(0,0,0,0.05);
  --shadow-realtix-heavy: 0 20px 60px rgba(0,0,0,0.08);
}`}
                    </pre>
                    <button
                      onClick={() => handleCopy(
`@theme {
  --color-brand-teal: #0D3133;
  --color-accent-orange: #E69F50;
  --color-neutral-border: #E2E0DC;
  --color-brand-sage: #73847B;
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #FAFAF9;
  --color-bg-dark: #071E1F;
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --shadow-realtix-light: 0 4px 12px rgba(0,0,0,0.03);
  --shadow-realtix-medium: 0 10px 30px rgba(0,0,0,0.05);
  --shadow-realtix-heavy: 0 20px 60px rgba(0,0,0,0.08);
}`, "raw-css")}
                      className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all"
                    >
                      {copiedId === "raw-css" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Quick Tokens check */}
              <div className="space-y-6">
                <div className="bg-[#0D3133] text-white p-8 rounded-2xl relative overflow-hidden">
                  <div className="absolute inset-0 realtix-grid-texture-dark opacity-10 pointer-events-none" />
                  <span className="text-[10px] font-mono text-[#E69F50] uppercase tracking-widest font-bold">ADAMSBRIDGE ALIGNMENT</span>
                  <p className="text-xl font-medium mt-3 leading-snug">
                    "Craftsmanship happens in the details, never the complexity."
                  </p>
                  <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                    REALTIX adheres strict attention to visual balance. Buttons are always <code className="bg-white/10 px-1 py-0.5 rounded text-[11px] font-mono">52px</code> high with tailored micro-interactions, avoiding arbitrary border-radius or loose fonts.
                  </p>
                  <div className="border-t border-white/20 pt-4 mt-6 flex items-center justify-between text-xs text-slate-300">
                    <span>Stroke Spec: 1.5px</span>
                    <span>Contrast ratio: Web Pass 7.1</span>
                  </div>
                </div>

                <div className="bg-white p-6 border border-[#E2E0DC]/60 rounded-2xl space-y-4">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-[#0D3133]">Foundation Metrics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-[#E2E0DC]/30">
                      <span className="text-[#73847B]">Max Screen Max-Width</span>
                      <span className="font-mono text-[#0D3133] font-medium">1440px</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-[#E2E0DC]/30">
                      <span className="text-[#73847B]">Content Container width</span>
                      <span className="font-mono text-[#0D3133] font-medium">1240px</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-[#E2E0DC]/30">
                      <span className="text-[#73847B]">Symmetrical Columns</span>
                      <span className="font-mono text-[#0D3133] font-medium">12 Columns (24px gutter)</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-[#E2E0DC]/30">
                      <span className="text-[#73847B]">Card Hover Timing</span>
                      <span className="font-mono text-[#0D3133] font-medium">300ms cubic-bezier</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#73847B]">Button Hover Scale</span>
                      <span className="font-mono text-[#0D3133] font-medium">1.03x scale, +3px offset</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: COLOUR PALETTE */}
          {activeTab === "colors" && (
            <div className="space-y-8">
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <div className="max-w-[800px] mb-8">
                  <h3 className="text-2xl font-semibold mb-2">Primary Brand Palette</h3>
                  <p className="realtix-body">
                    A limited, sophisticated, high-contrast palette. Grounded with rich deep oceanic Teal (#0D3133) and balanced with a professional Sage gray-green (#73847B). Applied cleanly to support highly readable content.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {colorTokens.slice(0, 4).map((token) => (
                    <div key={token.id} className="group relative bg-[#FAFAF9] border border-[#E2E0DC]/60 rounded-xl overflow-hidden shadow-sm transition-all hover:shadow-realtix-medium">
                      
                      {/* Color Bar Preview */}
                      <div 
                        className="h-32 w-full transition-transform duration-300 group-hover:scale-105" 
                        style={{ backgroundColor: token.hex }} 
                      />

                      <div className="p-5 space-y-3">
                        <div>
                          <span className="text-xs text-[#73847B] font-medium block">REALTIX TOKEN</span>
                          <span className="font-semibold text-sm text-[#0D3133]">{token.name}</span>
                        </div>
                        
                        <div className="font-mono text-xs space-y-1.5 pt-2 border-t border-[#E2E0DC]/30">
                          <div className="flex justify-between items-center">
                            <span className="text-[#73847B]">Hex Value</span>
                            <button 
                              onClick={() => handleCopy(token.hex, token.id + "-hex")}
                              className="inline-flex items-center gap-1.5 hover:text-[#E69F50] text-[#0D3133]"
                            >
                              <span>{token.hex}</span>
                              {copiedId === token.id + "-hex" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-[#73847B]">CSS Var</span>
                            <button 
                              onClick={() => handleCopy(token.variable, token.id + "-var")}
                              className="inline-flex items-center gap-1.5 hover:text-[#E69F50] text-[#0D3133] truncate max-w-[120px]"
                              title={token.variable}
                            >
                              <span className="truncate">{token.id}</span>
                              {copiedId === token.id + "-var" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        <p className="text-[12px] text-[#73847B] leading-relaxed pt-1">
                          {token.usage}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Background tokens visual blocks */}
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <h3 className="text-xl font-semibold mb-2">Canvases & Backgrounds</h3>
                <p className="text-sm text-[#73847B] mb-6">REALTIX backgrounds establish precise layers. The canvas transitions dynamically from flat pristine light themes to cinematic depths in dark blocks.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {colorTokens.slice(4).map((token) => (
                    <div 
                      key={token.id} 
                      className={`p-6 rounded-xl border relative shadow-sm transition-all hover:scale-[1.01] ${
                        token.id === "bg-dark" 
                          ? "bg-[#071E1F] text-white border-[#164347]/80" 
                          : token.id === "bg-secondary"
                            ? "bg-[#FAFAF9] text-[#0D3133] border-[#E2E0DC]/50"
                            : "bg-white text-[#0D3133] border-[#E2E0DC]/80"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] font-mono opacity-60">BACKGROUND</span>
                          <h4 className="font-semibold text-sm">{token.name}</h4>
                        </div>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-black/5 border border-white/5">{token.hex}</span>
                      </div>

                      <p className={`text-xs mb-4 leading-relaxed ${token.id === "bg-dark" ? "text-slate-300" : "text-[#73847B]"}`}>
                        {token.usage}
                      </p>

                      <div className="flex justify-between items-center text-xs pt-3 border-t border-black/5 font-mono">
                        <span className="opacity-60">{token.variable}</span>
                        <button
                          onClick={() => handleCopy(token.hex, token.id + "-copy")}
                          className="hover:text-[#E69F50] p-1 rounded hover:bg-black/5"
                        >
                          {copiedId === token.id + "-copy" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Color rules constraint details */}
              <div className="p-6 bg-[#0D3133]/5 rounded-xl border border-[#0D3133]/10 flex flex-col md:flex-row gap-6 items-start justify-between">
                <div className="max-w-[750px]">
                  <h4 className="font-semibold text-sm text-[#0D3133] flex items-center gap-2">
                    <Info className="w-4 h-4 text-[#E69F50]" />
                    Accent Orange Constraint Policy (Max 15% Screen Coverage)
                  </h4>
                  <p className="text-xs text-[#73847B] mt-1.5 leading-relaxed">
                    Orange (#E69F50) acts as an active vector of high-urgency focus. Oversaturating interfaces with accent blocks dilutes the sense of premium enterprise trust. Always keep Orange isolated to highlights, CTA buttons, active state marks, and key micro indicators.
                  </p>
                </div>
                <div className="h-10 w-36 bg-[#E69F50] text-[#0D3133] rounded-lg font-mono text-xs flex items-center justify-center font-bold shadow-sm">
                  15% MAX VIEWPORT
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TYPOGRAPHY */}
          {activeTab === "typography" && (
            <div className="space-y-8">
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <div id="typography-head-desc" className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#E2E0DC]/60 pb-6 mb-8">
                  <div>
                    <h3 className="text-2xl font-semibold">The Inter Spec Guidelines</h3>
                    <p className="realtix-body mt-1">
                      Our system focuses solely on Inter. We avoid heavy weights, bulky styles, and decorative sans-serif scripts.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 bg-[#FAFAF9] px-4 py-2 rounded-xl border border-[#E2E0DC]">
                    <span className="text-xs text-[#73847B]">Input Custom Text to Test headings:</span>
                    <input 
                      type="text" 
                      placeholder="Type custom test string here..." 
                      className="bg-white px-2.5 py-1 text-xs border border-[#E2E0DC] rounded-lg focus:outline-none focus:border-[#0D3133] transition-all min-w-[180px]"
                      value={typedSample}
                      onChange={(e) => setTypedSample(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-10">
                  {typographyTokens.map((token) => (
                    <div key={token.id} className="border-b border-[#E2E0DC]/40 pb-8 last:border-b-0 last:pb-0">
                      
                      {/* Meta information row */}
                      <div className="flex flex-wrap items-center justify-between text-xs font-mono text-[#73847B] mb-3">
                        <div className="flex items-center gap-2">
                          <code className="text-[#0D3133] font-bold text-sm bg-[#0D3133]/5 px-2 py-0.5 rounded">{token.name}</code>
                          <span>•</span>
                          <span>Weight: {token.spec.weight}</span>
                          <span>•</span>
                          <span>Line height: {token.spec.lineHeight}</span>
                          {token.spec.spacing && (
                            <>
                              <span>•</span>
                              <span>Letter spacing: {token.spec.spacing}</span>
                            </>
                          )}
                        </div>
                        <span className="text-xs opacity-65 flex items-center gap-1">
                          Class: <code className="bg-[#FAFAF9] py-0.5 px-2 rounded border">{token.cssClass}</code>
                        </span>
                      </div>

                      {/* Actual visual rendering panel */}
                      <div className="py-4 relative group">
                        <div className={token.cssClass}>
                          {typedSample || token.sample}
                        </div>
                        
                        <button
                          onClick={() => handleCopy(token.cssClass, token.id + "-copy")}
                          className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-white border border-[#E2E0DC] rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-sm hover:text-[#E69F50]"
                          title="Copy class name"
                        >
                          {copiedId === token.id + "-copy" ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Display specs breakdown */}
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 pt-3">
                        <div className="bg-[#FAFAF9] p-3 rounded-lg border border-[#E2E0DC]/30 text-center">
                          <span className="text-[10px] text-[#73847B] block font-mono">FONT FAMILY</span>
                          <span className="text-xs font-semibold text-[#0D3133]">{token.spec.font}</span>
                        </div>
                        <div className="bg-[#FAFAF9] p-3 rounded-lg border border-[#E2E0DC]/30 text-center">
                          <span className="text-[10px] text-[#73847B] block font-mono">WEIGHT</span>
                          <span className="text-xs font-semibold text-[#0D3133]">{token.spec.weight.split(" ")[0]}</span>
                        </div>
                        <div className="bg-[#FAFAF9] p-3 rounded-lg border border-[#E2E0DC]/30 text-center">
                          <span className="text-[10px] text-[#73847B] block font-mono">SIZE</span>
                          <span className="text-xs font-semibold text-[#0D3133]">{token.spec.size.split(" ")[0]}</span>
                        </div>
                        <div className="bg-[#FAFAF9] p-3 rounded-lg border border-[#E2E0DC]/30 text-center">
                          <span className="text-[10px] text-[#73847B] block font-mono">LINE HEIGHT</span>
                          <span className="text-xs font-semibold text-[#0D3133]">{token.spec.lineHeight}</span>
                        </div>
                        <div className="bg-[#FAFAF9] p-3 rounded-lg border border-[#E2E0DC]/30 text-center col-span-2">
                          <span className="text-[10px] text-[#73847B] block font-mono">COLOR VALUE</span>
                          <span className="text-xs font-semibold text-[#0D3133] font-mono">{token.spec.color}</span>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* Strict typography boundaries alert */}
              <div className="p-6 bg-[#E69F50]/5 border border-[#E69F50]/20 rounded-xl flex items-start gap-4">
                <Info className="w-5 h-5 text-[#E69F50] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#0D3133]">Strict Typographical Restrictions</h4>
                  <ul className="list-disc pl-5 text-xs text-[#73847B] mt-1.5 space-y-1.5 leading-relaxed">
                    <li><strong>Never use:</strong> Poppins, Montserrat, or heavy uppercase block fonts.</li>
                    <li><strong>Avoid thick heavy headings:</strong> Heading metrics should stick exactly to the Semibold (600) weights rather than bold (800) or extra bold (900) layers to preserve of AdamsBridge confidence.</li>
                    <li>For numeric, tabular data, or system logs in visual dashboards, fallback always to <strong>JetBrains Mono</strong> to anchor precise mathematical readability.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BUTTON MECHANICS */}
          {activeTab === "buttons" && (
            <div className="space-y-8">
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <div className="max-w-[700px] mb-8">
                  <h3 className="text-2xl font-semibold">REALTIX Button Engine</h3>
                  <p className="realtix-body">
                    Our buttons feature precise micro-movements. The primary orange action triggers a scale of 1.03 with physical elevation shadow. Secondary buttons are elegant transparent outlines mutating elegantly into filled blocks on hover.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  
                  {/* Primary CTA demo block */}
                  <div className="space-y-4 bg-[#FAFAF9] p-8 border border-[#E2E0DC]/60 rounded-xl relative">
                    <span className="text-xs font-mono text-[#E69F50] uppercase tracking-wider font-semibold block mb-2">PRIMARY CTA SPEC</span>
                    
                    <div className="h-28 flex items-center justify-center bg-white rounded-lg border border-[#E2E0DC]/40 shadow-sm">
                      <button
                        onMouseEnter={() => setBtnHovered(true)}
                        onMouseLeave={() => setBtnHovered(false)}
                        className="realtix-btn-primary group"
                      >
                        <span>Start Modeling Assets</span>
                        <ArrowRight className={`w-4 h-4 ml-2 transition-transform duration-[250ms] ${btnHovered ? 'translate-x-[3px]' : 'translate-x-0'}`} />
                      </button>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#E2E0DC]/40">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">HEIGHT</span>
                          <span className="font-medium text-[#0D3133]">52px</span>
                        </div>
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">BG COLOR</span>
                          <span className="font-medium text-[#0D3133]">#E69F50 (Orange)</span>
                        </div>
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">CORNER RADIUS</span>
                          <span className="font-medium text-[#0D3133]">14px</span>
                        </div>
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">HOVER TIMING</span>
                          <span className="font-medium text-[#0D3133]">250ms Smooth</span>
                        </div>
                      </div>

                      <div className="bg-[#071E1F] p-4 rounded-lg font-mono text-[11px] text-slate-300 relative">
                        <p className="text-emerald-400 font-semibold mb-1">// Tailwind Utility Config</p>
                        <code>{`className="h-[52px] px-7 bg-[#E69F50] text-white rounded-[14px] font-medium transition-all duration-250 hover:scale-103 hover:shadow-medium group"`}</code>
                      </div>
                    </div>
                  </div>

                  {/* Secondary Outline demo block */}
                  <div className="space-y-4 bg-[#FAFAF9] p-8 border border-[#E2E0DC]/60 rounded-xl relative">
                    <span className="text-xs font-mono text-[#0D3133] uppercase tracking-wider font-semibold block mb-2">SECONDARY SPEC</span>
                    
                    <div className="h-28 flex items-center justify-center bg-white rounded-lg border border-[#E2E0DC]/40 shadow-sm">
                      <button className="realtix-btn-secondary">
                        <span>Compare Portfolio</span>
                      </button>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#E2E0DC]/40">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">BORDER</span>
                          <span className="font-medium text-[#0D3133]">1.5px Solid #0D3133</span>
                        </div>
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">BG MUTATION</span>
                          <span className="font-medium text-[#0D3133]">Transparent → Filled</span>
                        </div>
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">CORNER RADIUS</span>
                          <span className="font-medium text-[#0D3133]">14px</span>
                        </div>
                        <div className="p-2.5 bg-white/50 rounded border border-[#E2E0DC]/30">
                          <span className="text-[#73847B] block font-mono">TEXT MUTATION</span>
                          <span className="font-medium text-[#0D3133]">Teal → White</span>
                        </div>
                      </div>

                      <div className="bg-[#071E1F] p-4 rounded-lg font-mono text-[11px] text-slate-300 relative">
                        <p className="text-emerald-400 font-semibold mb-1">// Tailwind Utility Config</p>
                        <code>{`className="h-[52px] px-7 bg-transparent border-[1.5px] border-[#0D3133] text-[#0D3133] rounded-[14px] font-medium transition-all duration-250 hover:bg-[#0D3133] hover:text-white"`}</code>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CARD ARCHITECTURE */}
          {activeTab === "cards" && (
            <div className="space-y-8">
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <div className="max-w-[700px] mb-8">
                  <h3 className="text-2xl font-semibold">REALTIX Card tokens</h3>
                  <p className="realtix-body">
                    Every content division uses our custom semitransparent card style. Formulated with 85% opacity, a broad 20px blur filter, and light border margins, these card structures float elegantly above dark background layouts or mesh structures.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* Light Standard Card Visualizer */}
                  <div className="space-y-4">
                    <span className="text-xs font-mono text-[#E69F50] uppercase tracking-wider font-semibold block">LIGHT SPEC BLOCK CARD</span>
                    <div className="p-10 bg-[#FAFAF9] hover:bg-[#E2E0DC]/20 transition-all rounded-xl border border-[#E2E0DC]/60 flex items-center justify-center">
                      <div className="realtix-card max-w-[420px] shadow-realtix-medium cursor-pointer">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-2 py-0.5 rounded bg-[#E69F50]/15 text-[#E69F50] text-[10px] font-semibold tracking-wide uppercase">ACTIVE COMPLIANCE</span>
                          <span className="text-[10px] text-[#73847B] font-mono">v1.2</span>
                        </div>
                        <h4 className="text-lg font-semibold text-[#0D3133] mb-2">Singapore Financial Reserve</h4>
                        <p className="text-xs text-[#73847B] leading-relaxed mb-4">
                          Secure, multi-tenancy asset compliance tracker fully verified under SEC and SGX regional boundaries. Hover to test the transition speeds.
                        </p>
                        <div className="flex items-center justify-between pt-3 border-t border-[#E2E0DC]/50 text-xs font-mono text-slate-500">
                          <span>Radius: 18px</span>
                          <span className="text-[#0D3133] inline-flex items-center gap-1">Open spec <MoveRight className="w-3.5 h-3.5" /></span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#E2E0DC]/60 rounded-xl space-y-2 text-xs">
                      <p className="font-semibold text-[#0D3133]">Visual Formula:</p>
                      <ul className="list-disc pl-5 space-y-1 text-[#73847B] font-mono text-[11px]">
                        <li>Background: rgba(255, 255, 255, 0.85)</li>
                        <li>Backdrop blur: 20px (backdrop-filter: blur(20px))</li>
                        <li>Border: 1px solid rgba(226, 224, 220, 0.6)</li>
                        <li>Radius: 18px (rounded-2xl)</li>
                        <li>Shadow: 0px 10px 30px rgba(0,0,0,0.05)</li>
                        <li>Hover Mutation: translateY(-6px) , scale(1.02) across 300ms duration.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Dark Contrast Card Visualizer */}
                  <div className="space-y-4">
                    <span className="text-xs font-mono text-[#0D3133] uppercase tracking-wider font-semibold block">DARK BLOCK SYSTEM CARD (DARK PORTFOLIO)</span>
                    <div className="p-10 bg-[#071E1F] rounded-xl border border-[#1F5B60]/40 flex items-center justify-center">
                      <div className="realtix-card-dark max-w-[420px] cursor-pointer">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-2 py-0.5 rounded bg-[#E69F50]/15 text-[#E69F50] text-[10px] font-semibold tracking-wide uppercase font-mono">SECURE TRANSIT</span>
                          <span className="text-[10px] text-slate-400 font-mono">AES-256</span>
                        </div>
                        <h4 className="text-lg font-semibold text-white mb-2">Cross-Border Clearing Model</h4>
                        <p className="text-xs text-slate-300 leading-relaxed mb-4">
                          Executing institutional liquidation vectors on high-density commercial frameworks. Designed for maximum scale and robust execution speeds.
                        </p>
                        <div className="flex items-center justify-between pt-3 border-t border-[#1F5B60]/30 text-xs font-mono text-slate-400">
                          <span>Radius: 18px</span>
                          <span className="text-white inline-flex items-center gap-1">Inspect pipeline <MoveRight className="w-3.5 h-3.5" /></span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#E2E0DC]/60 rounded-xl space-y-2 text-xs">
                      <p className="font-semibold text-[#0D3133]">Dark Visual Formula:</p>
                      <ul className="list-disc pl-5 space-y-1 text-[#73847B] font-mono text-[11px]">
                        <li>Background: rgba(7, 30, 31, 0.85)</li>
                        <li>Backdrop blur: 20px</li>
                        <li>Border: 1px solid rgba(31, 91, 96, 0.3)</li>
                        <li>Radius: 18px</li>
                        <li>Hover Mutation: translateY(-6px) , scale(1.02) across 300ms timeline.</li>
                      </ul>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* TAB 6: GRIDS & SPACING */}
          {activeTab === "grids" && (
            <div className="space-y-8">
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <div className="max-w-[800px] mb-8">
                  <h3 className="text-2xl font-semibold mb-2">Desktop, Tablet & Mobile Grids</h3>
                  <p className="realtix-body">
                    We enforce strict design alignment rules across target devices. Our 12-column grid system scales seamlessly from broad desktop widths down to simple 4-column screens on mobile.
                  </p>
                </div>

                {/* Grid Demo simulation area */}
                <div className="bg-[#FAFAF9] p-6 border border-[#E2E0DC] rounded-xl space-y-6">
                  <div className="flex justify-between items-center border-b border-[#E2E0DC]/60 pb-3">
                    <span className="text-xs font-semibold text-[#0D3133]">DEMO DEVICE SIMULATOR:</span>
                    <div className="flex gap-1.5 bg-white p-1 rounded-lg border">
                      <button 
                        onClick={() => setSimulatedDevice("desktop")} 
                        className={`px-3 py-1 text-xs rounded-md flex items-center gap-1.5 transition-all ${simulatedDevice === "desktop" ? "bg-[#0D3133] text-white" : "text-[#73847B] hover:text-[#0D3133]"}`}
                      >
                        <Monitor className="w-3.5 h-3.5" /> Desktop (12 Col)
                      </button>
                      <button 
                        onClick={() => setSimulatedDevice("tablet")} 
                        className={`px-3 py-1 text-xs rounded-md flex items-center gap-1.5 transition-all ${simulatedDevice === "tablet" ? "bg-[#0D3133] text-white" : "text-[#73847B] hover:text-[#0D3133]"}`}
                      >
                        <Tablet className="w-3.5 h-3.5" /> Tablet (8 Col)
                      </button>
                      <button 
                        onClick={() => setSimulatedDevice("mobile")} 
                        className={`px-3 py-1 text-xs rounded-md flex items-center gap-1.5 transition-all ${simulatedDevice === "mobile" ? "bg-[#0D3133] text-white" : "text-[#73847B] hover:text-[#0D3133]"}`}
                      >
                        <Smartphone className="w-3.5 h-3.5" /> Mobile (4 Col)
                      </button>
                    </div>
                  </div>

                  <div className="text-center py-2">
                    <p className="text-xs font-mono text-[#73847B] uppercase tracking-wide">
                      {simulatedDevice === "desktop" && "Desktop target: Max-width 1440px | content 1240px | 12 columns | 24px gut"}
                      {simulatedDevice === "tablet" && "Tablet target: 8 columns scale | Fluid widths"}
                      {simulatedDevice === "mobile" && "Mobile target: 4 columns scale | Compact structural blocks"}
                    </p>
                  </div>

                  {/* Rendering the simulated grid columns */}
                  <div className="grid gap-4 bg-white p-6 rounded-lg border border-[#E2E0DC] shadow-sm"
                    style={{
                      gridTemplateColumns: `repeat(${simulatedDevice === "desktop" ? 12 : simulatedDevice === "tablet" ? 8 : 4}, minmax(0, 1fr))`
                    }}
                  >
                    {Array.from({ length: simulatedDevice === "desktop" ? 12 : simulatedDevice === "tablet" ? 8 : 4 }).map((_, idx) => (
                      <div key={idx} className="h-28 bg-[#0D3133]/5 rounded-lg border border-[#0D3133]/15 flex flex-col items-center justify-center p-2 font-mono text-[10px] text-[#0D3133]">
                        <span className="font-bold">Col {idx + 1}</span>
                        <span className="text-[8px] mt-1 opacity-60">8.33%</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

              {/* Spacing Metrics rulers */}
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <h3 className="text-xl font-semibold mb-2">The Architectural Spacing Ruler</h3>
                <p className="text-sm text-[#73847B] mb-8">Maintain exact margins to ensure consistent layout density across every feature segment.</p>
                
                <div className="space-y-6">
                  
                  {/* Spacing 1 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#73847B] font-mono">
                      <span>Between Sections (Section margin-bottom / padding-bottom)</span>
                      <span className="font-bold text-[#0D3133]">140px</span>
                    </div>
                    <div className="h-6 bg-[#FAFAF9] border border-[#E2E0DC]/50 rounded-lg relative overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-[#E69F50]/15 border-r border-[#E69F50]" style={{ width: "140px" }} />
                      <span className="absolute left-[150px] top-1/2 -translate-y-1/2 text-[10px] font-mono text-[#0D3133] font-medium">Standard Vertical distance buffer</span>
                    </div>
                  </div>

                  {/* Spacing 2 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#73847B] font-mono">
                      <span>Heading-to-Content Margins (Margin below typography blocks)</span>
                      <span className="font-bold text-[#0D3133]">48px</span>
                    </div>
                    <div className="h-6 bg-[#FAFAF9] border border-[#E2E0DC]/50 rounded-lg relative overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-[#E69F50]/15 border-r border-[#E69F50]" style={{ width: "48px" }} />
                      <span className="absolute left-[58px] top-1/2 -translate-y-1/2 text-[10px] font-mono text-[#0D3133] font-medium">Clear title buffers</span>
                    </div>
                  </div>

                  {/* Spacing 3 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#73847B] font-mono">
                      <span>Standard Component Gaps (Spacing between visual sub elements)</span>
                      <span className="font-bold text-[#0D3133]">32px</span>
                    </div>
                    <div className="h-6 bg-[#FAFAF9] border border-[#E2E0DC]/50 rounded-lg relative overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-[#E69F50]/15 border-r border-[#E69F50]" style={{ width: "32px" }} />
                      <span className="absolute left-[42px] top-1/2 -translate-y-1/2 text-[10px] font-mono text-[#0D3133] font-medium">Input group padding / sidebar elements gap</span>
                    </div>
                  </div>

                  {/* Spacing 4 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#73847B] font-mono">
                      <span>Card Content spacing (Grid row and gap templates)</span>
                      <span className="font-bold text-[#0D3133]">24px</span>
                    </div>
                    <div className="h-6 bg-[#FAFAF9] border border-[#E2E0DC]/50 rounded-lg relative overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-[#E69F50]/15 border-r border-[#E69F50]" style={{ width: "24px" }} />
                      <span className="absolute left-[34px] top-1/2 -translate-y-1/2 text-[10px] font-mono text-[#0D3133] font-medium">Nested structural margins</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* TAB 7: BACKGROUNDS & SHADOWS */}
          {activeTab === "backgrounds" && (
            <div className="space-y-8">
              
              {/* Hero Background configuration */}
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <div className="max-w-[700px] mb-8">
                  <h3 className="text-2xl font-semibold">Cinematic Background Systems</h3>
                  <p className="realtix-body">
                    Our landing and dashboard hero environments execute a dark premium gradient structure layered with 5% soft mesh overlays, subtle coordinate grids at 3% opacity, and ambient blur spheres.
                  </p>
                </div>

                {/* Actual rendering of background specifications in a demo frame */}
                <div className="h-[360px] w-full rounded-2xl relative overflow-hidden flex flex-col justify-end p-8 text-white border border-[#164347]">
                  
                  {/* The actual background gradient: Left #0D3133, Middle #164347, Right #1F5B60 */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0D3133] via-[#164347] to-[#1F5B60] z-0" />

                  {/* Soft mesh overlay modeled at 5% */}
                  <div className="absolute inset-0 realtix-grid-texture-dark opacity-5 z-10" />

                  {/* Blur Circles Overlay */}
                  {/* Large 500px, opacity 10% */}
                  <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-white opacity-10 blur-[100px] z-10" />
                  {/* Medium 300px */}
                  <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-[#E69F50] opacity-[0.06] blur-[80px] z-10" />

                  <div className="relative z-20 max-w-[500px] space-y-3">
                    <span className="text-[10px] font-mono text-[#E69F50] bg-white/10 px-2 py-0.5 rounded border border-white/5 uppercase inline-block">LIVE BG RENDER</span>
                    <h4 className="text-xl font-semibold text-white">Pradeep Kumar Portfolio Hub</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      This container is live-rendering the exact layered configuration specified in the design framework: gradient, mesh grid overlay at 3%, and white/orange blur circles.
                    </p>
                  </div>

                  <div className="absolute top-4 right-4 z-20 flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-black/40 rounded border border-white/10 backdrop-blur-md">Large blur: 500px</span>
                    <span className="px-2 py-1 bg-black/40 rounded border border-white/10 backdrop-blur-md">Mesh: 5% opacity</span>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-[#FAFAF9] border border-[#E2E0DC] rounded-xl font-mono text-xs text-[#73847B]">
                  <p className="font-semibold text-[#0D3133] mb-2">// CSS Implementation Code</p>
                  <code>
                    {`background: linear-gradient(135deg, #0D3133 0%, #164347 50%, #1F5B60 100%);
opacity: 0.95; 
filter: backdrop-filter(20px);`}
                  </code>
                </div>
              </div>

              {/* Shadow token systems */}
              <div className="p-8 bg-white border border-[#E2E0DC]/60 rounded-2xl shadow-realtix-light">
                <h3 className="text-xl font-semibold mb-2">Shadow Hierarchy System</h3>
                <p className="text-sm text-[#73847B] mb-8">Strict shadow coordinates implemented for spatial separation.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Light Shadow card */}
                  <div className="bg-[#FAFAF9] p-6 rounded-xl border border-[#E2E0DC]/40 text-center space-y-3 hover:translate-y-[-2px] transition-transform">
                    <span className="text-[10px] font-mono text-[#73847B] uppercase block">LIGHT SHADOW</span>
                    <div className="h-20 bg-white rounded-lg border border-[#E2E0DC]/40 shadow-realtix-light flex items-center justify-center font-mono text-xs font-semibold">
                      0 4px 12px r(0,0,0,.03)
                    </div>
                    <p className="text-[11px] text-[#73847B]">
                      Used on inputs, dropdown menu triggers, micro action list panels.
                    </p>
                  </div>

                  {/* Medium Shadow card */}
                  <div className="bg-[#FAFAF9] p-6 rounded-xl border border-[#E2E0DC]/40 text-center space-y-3 hover:translate-y-[-2px] transition-transform">
                    <span className="text-[10px] font-mono text-[#73847B] uppercase block">MEDIUM SHADOW</span>
                    <div className="h-20 bg-white rounded-lg border border-[#E2E0DC]/40 shadow-realtix-medium flex items-center justify-center font-mono text-xs font-semibold">
                      0 10px 30px r(0,0,0,.05)
                    </div>
                    <p className="text-[11px] text-[#73847B]">
                      Used on standard content card wrappers, side widgets, navigation menus.
                    </p>
                  </div>

                  {/* Heavy Shadow card */}
                  <div className="bg-[#FAFAF9] p-6 rounded-xl border border-[#E2E0DC]/40 text-center space-y-3 hover:translate-y-[-2px] transition-transform">
                    <span className="text-[10px] font-mono text-[#73847B] uppercase block">HEAVY SHADOW</span>
                    <div className="h-20 bg-white rounded-lg border border-[#E2E0DC]/40 shadow-realtix-heavy flex items-center justify-center font-mono text-xs font-semibold">
                      0 20px 60px r(0,0,0,.08)
                    </div>
                    <p className="text-[11px] text-[#73847B]">
                      Used on modals, full-page overlays, transaction checkouts, main notifications.
                    </p>
                  </div>

                </div>
              </div>

            </div>
          )}

        </>)}

      </main>

      {/* ENTERPRISE FOOTER SECTION */}
      <footer className="bg-[#071E1F] pt-[60px] pb-[40px] relative overflow-hidden border-t border-[#1F5B60]/20 text-slate-300 z-10 text-left">
        {/* Soft grid overlay at 3% */}
        <div className="absolute inset-0 realtix-grid-texture-dark opacity-5 pointer-events-none" />
        
        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          
          {/* Main columns grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-8 pb-16">
            
            {/* Column 1: Features */}
            <div className="space-y-4 text-left">
              <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
                Features
              </span>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Smart Ticket Management", path: "/features/ticket-management" },
                  { label: "AI Ticket Intelligence", path: "/features/ai-ticket-intelligence" },
                  { label: "Incident Reporting", path: "/features/incident-reporting" },
                  { label: "Knowledge Center", path: "/features/knowledge-center" },
                  { label: "Dashboard Analytics", path: "/features/dashboard-analytics" },
                  { label: "SLA Automation", path: "/features/sla-automation" }
                ].map((item) => (
                  <li key={item.path}>
                    <button 
                      onClick={() => navigateTo(item.path)} 
                      className="hover:text-white transition-colors cursor-pointer text-left block w-full bg-transparent border-0 p-0"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div className="space-y-4 text-left">
              <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
                Resources
              </span>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Blogs", path: "/blogs" },
                  { label: "FAQ", path: "/contact" },
                  { label: "Documentation", path: "/contact" }
                ].map((item) => (
                  <li key={item.label}>
                    <button 
                      onClick={() => navigateTo(item.path)} 
                      className="hover:text-white transition-colors cursor-pointer text-left block bg-transparent border-0 p-0"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="space-y-4 text-left">
              <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
                Company
              </span>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "About", path: "/benefits" },
                  { label: "Contact", path: "/contact" },
                  { label: "Careers", path: "/benefits" }
                ].map((item) => (
                  <li key={item.label}>
                    <button 
                      onClick={() => navigateTo(item.path)} 
                      className="hover:text-white transition-colors cursor-pointer text-left block bg-transparent border-0 p-0"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div className="space-y-4 text-left">
              <span className="text-xs font-mono font-bold tracking-widest text-[#E69F50] uppercase block">
                Legal
              </span>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Privacy Policy", path: "/benefits" },
                  { label: "Terms", path: "/benefits" },
                  { label: "Status", path: "/contact" }
                ].map((item) => (
                  <li key={item.label}>
                    <button 
                      onClick={() => navigateTo(item.path)} 
                      className="hover:text-white transition-colors cursor-pointer text-left block bg-transparent border-0 p-0"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Divider line */}
          <div className="border-t border-[#1F5B60]/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left elements: Logo + Copyright text */}
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#E69F50] rounded-xl flex items-center justify-center text-[#071E1F] font-semibold text-base">
                  R
                </div>
                <span className="font-semibold text-lg tracking-tight text-white font-sans">REALTIX</span>
              </div>
              <span className="text-xs text-[#73847B] font-mono select-none">
                © 2026 REALTIX. All rights reserved. Built with AdamsBridge SaaS specifications.
              </span>
            </div>

            {/* Right elements: Status pill + Simple inline guidelines link */}
            <div className="flex flex-wrap justify-center items-center gap-4 text-xs">
              <div className="flex gap-4 text-[#73847B]">
                <span className="hover:text-white transition-colors cursor-pointer">SLA Core (99.99%)</span>
                <span>•</span>
                <span className="hover:text-white transition-colors cursor-pointer">AES-256</span>
              </div>
            </div>

          </div>

        </div>
      </footer>

      {/* Premium Upgrade Modal Component */}
      <AnimatePresence>
        {isUpgradeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUpgradeModalOpen(false)}
              className="absolute inset-0 bg-[#071E1F]/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-white border border-[#E2E0DC] rounded-3xl shadow-2xl p-8 z-10 overflow-hidden text-[#0D3133]"
            >
              {/* Decorative side color block */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#E69F50] via-[#0D3133] to-[#E69F50]" />

              {/* Close Button */}
              <button
                onClick={() => setIsUpgradeModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#0D3133]/5 text-[#73847B] hover:text-[#0D3133] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6 text-left">
                {/* Header Badge & Title */}
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E69F50]/10 border border-[#E69F50]/20 text-[#E69F50] text-[10px] font-mono font-bold uppercase tracking-widest">
                    <Sparkles className="w-3 h-3 text-[#E69F50]" />
                    <span>Premium Capability</span>
                  </div>
                  <h3 className="text-2xl font-bold font-sans tracking-tight text-[#0D3133]">
                    Upgrade to Premium Choice
                  </h3>
                </div>

                {/* Body Text */}
                <p className="text-sm text-[#73847B] leading-relaxed">
                  The feature you selected is exclusive to our <strong className="text-[#0D3133]">Premium Choice</strong> plan. Upgrade today to unlock advanced machine learning capabilities, customizable SLA contracts, SEO-friendly knowledge centers, and interactive team metrics.
                </p>

                {/* Quick Plans Comparisons Block */}
                <div className="p-4 bg-[#FAFAF9] rounded-2xl border border-[#E2E0DC]/60 grid grid-cols-2 gap-4 divide-x divide-[#E2E0DC]/60">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-[#73847B] uppercase block">STANDARD</span>
                    <p className="text-lg font-bold font-sans text-slate-500">$7/mo <span className="text-xs font-normal text-[#73847B] block font-mono">($5 billed yearly)</span></p>
                    <p className="text-[10px] text-[#73847B]">Manual queues with email pipeline</p>
                  </div>
                  <div className="pl-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold text-[#E69F50] uppercase block">PREMIUM CHOICE</span>
                    <p className="text-lg font-bold font-sans text-[#E69F50]">$11/mo <span className="text-xs font-normal text-amber-700/80 block font-mono">($9 billed yearly)</span></p>
                    <p className="text-[10px] text-[#0D3133]">AI tools + complete automated SLAs</p>
                  </div>
                </div>

                {/* Quick bullet checklist */}
                <div className="space-y-2 text-xs text-[#73847B]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E69F50]" />
                    <span><strong>AI Autopilot:</strong> Smart classification & response drafts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E69F50]" />
                    <span><strong>SLA Automation:</strong> Priority-based escalation engines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E69F50]" />
                    <span><strong>Self-Service:</strong> Public/private searchable Knowledge Center</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => {
                      setIsUpgradeModalOpen(false);
                      setSelectedSignupPlan("premium");
                      navigateTo("/signup");
                    }}
                    className="py-3 px-4 bg-[#E69F50] hover:bg-[#d48c3b] text-[#0D3133] font-bold font-mono text-[11px] uppercase tracking-wider text-center rounded-xl cursor-pointer transition-colors"
                  >
                    Upgrade Now
                  </button>
                  <button
                    onClick={() => {
                      setIsUpgradeModalOpen(false);
                      navigateTo("/pricing/compare");
                    }}
                    className="py-3 px-4 border border-[#E2E0DC] hover:border-neutral-400 bg-white text-[#0D3133] font-bold font-mono text-[11px] uppercase tracking-wider text-center rounded-xl cursor-pointer transition-all"
                  >
                    Compare Plans
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Back To Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-[#E2E0DC] shadow-lg flex items-center justify-center text-[#0D3133] hover:text-[#E69F50] hover:border-[#E69F50] hover:scale-110 active:scale-95 group transition-all cursor-pointer"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ChevronUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

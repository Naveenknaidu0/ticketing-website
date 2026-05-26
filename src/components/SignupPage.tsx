import React, { useState, useEffect } from "react";
import { ArrowLeft, Sparkles, Shield, Mail, CheckCircle, Database, Server, RefreshCw } from "lucide-react";

interface SignupPageProps {
  navigateTo: (path: string) => void;
  selectedSignupPlan: "standard" | "premium";
  setSelectedSignupPlan: (plan: "standard" | "premium") => void;
  signupForm: {
    fullName: string;
    teamName: string;
    email: string;
    subdomain: string;
    agreed: boolean;
  };
  setSignupForm: React.Dispatch<React.SetStateAction<{
    fullName: string;
    teamName: string;
    email: string;
    subdomain: string;
    agreed: boolean;
  }>>;
  signupSuccess: boolean;
  setSignupSuccess: (success: boolean) => void;
}

export default function SignupPage({
  navigateTo,
  selectedSignupPlan,
  setSelectedSignupPlan,
  signupForm,
  setSignupForm,
  signupSuccess,
  setSignupSuccess
}: SignupPageProps) {
  const [stages, setStages] = useState<string[]>([]);
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [isProvisioning, setIsProvisioning] = useState(false);

  const provisioningStages = [
    "Securing SSL credentials via Let's Encrypt...",
    "Provisioning high-availability PostgreSQL cluster...",
    "Configuring inbound email-to-ticket hooks...",
    "Setting up neural categorization triagers...",
    "Indexing core SLA policies criteria sync...",
    "Injecting administrative operator login schema...",
    "Support workspace fully provisioned! Ready to launch."
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setSignupForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupForm.fullName || !signupForm.teamName || !signupForm.email || !signupForm.subdomain || !signupForm.agreed) {
      alert("Please complete all fields and agree to the guidelines.");
      return;
    }

    setIsProvisioning(true);
    setStages([provisioningStages[0]]);
    setCurrentStageIdx(0);
  };

  // Provisioning stage ticker
  useEffect(() => {
    if (!isProvisioning) return;

    if (currentStageIdx < provisioningStages.length - 1) {
      const timer = setTimeout(() => {
        const nextIdx = currentStageIdx + 1;
        setStages(prev => [...prev, provisioningStages[nextIdx]]);
        setCurrentStageIdx(nextIdx);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      const successTimer = setTimeout(() => {
        setIsProvisioning(false);
        setSignupSuccess(true);
      }, 1200);
      return () => clearTimeout(successTimer);
    }
  }, [isProvisioning, currentStageIdx]);

  return (
    <div className="w-full max-w-[1000px] mx-auto pb-24 animate-fade-in text-[#0D3133]">
      {/* Back button */}
      <div className="flex justify-start mb-6">
        <button 
          onClick={() => navigateTo("/")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E2E0DC] bg-white text-sm text-[#73847B] hover:text-[#0D3133] hover:border-[#0D3133] transition-all cursor-pointer font-medium active:scale-98"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing Page</span>
        </button>
      </div>

      <div className="bg-white border border-[#E2E0DC]/60 rounded-3xl overflow-hidden shadow-realtix-heavy grid grid-cols-1 lg:grid-cols-12">
        {/* Left column info */}
        <div className="lg:col-span-5 bg-[#0D3133] text-white p-10 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute inset-0 realtix-grid-texture-dark opacity-10 pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <div className="w-10 h-10 bg-[#E69F50] rounded-xl flex items-center justify-center text-[#0D3133] font-bold text-xl">
              R
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-[#E69F50] uppercase tracking-widest font-semibold block">Enterprise Workspace Onboarding</span>
              <h3 className="text-2xl font-semibold tracking-tight">Set Up Your Secure Support Node</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Enter your real parameters to spin up a standalone, fully-isolated software container on REALTIX's high-performance cloud runtime.
            </p>
          </div>

          <div className="space-y-4 pt-10 relative z-10 border-t border-white/10 mt-10">
            <div className="flex items-start gap-3">
              <Shield className="w-4 h-4 text-[#E69F50] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold">100% Encrypted Transactions</p>
                <p className="text-[11px] text-slate-400">AES-256 state database encryption standard.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Database className="w-4 h-4 text-[#E69F50] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold">Private DB Host Instance</p>
                <p className="text-[11px] text-slate-400">Strict network sandboxing across client environments.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column form */}
        <div className="lg:col-span-7 p-10 bg-white">
          {signupSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold tracking-tight">Provisioning Complete!</h3>
                <p className="text-sm text-[#73847B] max-w-[380px] mx-auto leading-relaxed">
                  Your custom REALTIX workspace for <span className="font-bold text-[#0D3133]">{signupForm.teamName}</span> has been built and verified!
                </p>
              </div>
              
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl font-mono text-xs w-full max-w-[400px]">
                <p className="text-[#73847B]">ACCESS URL</p>
                <a 
                  href={`https://${signupForm.subdomain}.realtix.com`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#E69F50] font-bold block mt-1 hover:underline text-sm"
                >
                  https://{signupForm.subdomain}.realtix.com
                </a>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-2.5 w-full justify-center">
                <button 
                  onClick={() => navigateTo("/")}
                  className="px-6 py-3 bg-[#0D3133] text-white hover:bg-[#164347] font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer active:scale-98 transition-all"
                >
                  Return to Home
                </button>
                <button 
                  onClick={() => {
                    setSignupSuccess(false);
                    setSignupForm({ fullName: "", teamName: "", email: "", subdomain: "", agreed: false });
                  }}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-[#0D3133] font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer active:scale-98 transition-all"
                >
                  Register Another Team
                </button>
              </div>
            </div>
          ) : isProvisioning ? (
            <div className="h-full flex flex-col items-start justify-center space-y-6 py-12">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-6 h-6 text-[#E69F50] animate-spin" />
                <h3 className="text-xl font-semibold tracking-tight text-[#0D3133]">Provisioning Environment...</h3>
              </div>
              
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-[#E69F50] h-full transition-all duration-300" 
                  style={{ width: `${((currentStageIdx + 1) / provisioningStages.length) * 100}%` }}
                />
              </div>

              <div className="p-4 bg-slate-50 border border-[#E2E0DC]/40 rounded-xl max-h-[220px] overflow-y-auto w-full text-left font-mono space-y-2 text-xs text-[#73847B]">
                {stages.map((stg, sIdx) => {
                  const isLast = sIdx === stages.length - 1;
                  return (
                    <div key={sIdx} className={`flex items-start gap-2 ${isLast ? "text-[#0D3133] font-bold" : "opacity-60"}`}>
                      <Server className={`w-3.5 h-3.5 ${isLast ? "text-[#E69F50] animate-pulse" : "text-slate-400"} shrink-0 mt-0.5`} />
                      <span>{stg}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-6 text-left">
              <div className="space-y-1">
                <h2 className="text-2xl font-semibold tracking-tight">Ready, Operators.</h2>
                <p className="text-xs text-[#73847B]">Complete details to deploy client support loops.</p>
              </div>

              {/* Toggle Plan in Form */}
              <div className="grid grid-cols-2 gap-3 p-1 bg-slate-50 border border-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSelectedSignupPlan("standard")}
                  className={`py-2 text-xs font-bold font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    selectedSignupPlan === "standard" ? "bg-[#0D3133] text-white shadow-sm" : "text-[#73847B] hover:text-[#0D3133]"
                  }`}
                >
                  Standard Level
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSignupPlan("premium")}
                  className={`py-2 text-xs font-bold font-mono uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    selectedSignupPlan === "premium" ? "bg-[#E69F50] text-[#0D3133] shadow-sm" : "text-[#73847B] hover:text-[#0D3133]"
                  }`}
                >
                  ★ Premium Elite
                </button>
              </div>

              {/* Form Input Blocks */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Full Operator Name</label>
                  <input
                    type="text"
                    required
                    name="fullName"
                    value={signupForm.fullName}
                    onChange={handleInputChange}
                    placeholder="Marcus Vance"
                    className="w-full text-sm p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133] focus:ring-1 focus:ring-[#0D3133]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Team Name</label>
                  <input
                    type="text"
                    required
                    name="teamName"
                    value={signupForm.teamName}
                    onChange={handleInputChange}
                    placeholder="Acme Infrastructure Solutions"
                    className="w-full text-sm p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133] focus:ring-1 focus:ring-[#0D3133]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Work Email</label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={signupForm.email}
                    onChange={handleInputChange}
                    placeholder="marcus@acme.com"
                    className="w-full text-sm p-3.5 rounded-xl border border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133] focus:ring-1 focus:ring-[#0D3133]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-[#73847B] uppercase block">Workspace Subdomain URL</label>
                  <div className="flex items-center">
                    <input
                      type="text"
                      required
                      name="subdomain"
                      value={signupForm.subdomain}
                      onChange={handleInputChange}
                      placeholder="acme-ops"
                      className="flex-1 text-sm p-3.5 rounded-l-xl border border-r-0 border-[#E2E0DC] text-[#0D3133] bg-white focus:outline-none focus:border-[#0D3133]"
                    />
                    <span className="bg-slate-50 border border-[#E2E0DC] text-slate-500 font-mono text-xs px-3.5 py-4 rounded-r-xl border-l-0 select-none">
                      .realtix.com
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="checkbox-rules"
                    name="agreed"
                    checked={signupForm.agreed}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-[#0D3133] border-[#E2E0DC] rounded mt-0.5 focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="checkbox-rules" className="text-xs text-[#73847B] leading-relaxed select-none cursor-pointer">
                    I agree to launch this virtual node in full compliance with the AdamsBridge SaaS guidelines, SLA metrics, and secure system specifications.
                  </label>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 text-center text-xs font-bold font-mono uppercase tracking-wider text-white bg-[#0D3133] hover:bg-[#164347] focus:outline-none rounded-xl cursor-pointer active:scale-98 transition-all"
                >
                  Spin Up Standalone Node
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

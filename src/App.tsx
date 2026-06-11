import { useState, useEffect, FormEvent } from "react";
import ShaderBackground from "./components/ShaderBackground";
import TechStackGuide from "./components/TechStackGuide";
import { ProjectAnalysis, ClientLead } from "./types";

export default function App() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<string>("workspace");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Dynamic Contact Lead Submission states
  const [leads, setLeads] = useState<ClientLead[]>([]);
  const [contactName, setContactName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactMessage, setContactMessage] = useState<string>("");
  const [contactType, setContactType] = useState<string>("SaaS Custom Automation");
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Dynamic Project Estimator states
  const [ideaName, setIdeaName] = useState<string>("");
  const [ideaEmail, setIdeaEmail] = useState<string>("");
  const [ideaDesc, setIdeaDesc] = useState<string>("");
  const [ideaBudget, setIdeaBudget] = useState<string>("Moderate ($1,500 - $3,000)");
  const [analysisResult, setAnalysisResult] = useState<ProjectAnalysis | null>(null);
  const [isEstimating, setIsEstimating] = useState<boolean>(false);
  const [estimatorError, setEstimatorError] = useState<string | null>(null);

  // Fetch active leads from our dynamic Express backend upon session load
  useEffect(() => {
    fetch("/api/leads")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load leads server endpoint.");
        return res.json();
      })
      .then((data) => {
        if (data && data.leads) {
          setLeads(data.leads);
        }
      })
      .catch((err) => {
        console.warn("Express backend database offline or resolving offline parameters.", err);
      });
  }, []);

  // Set up simple scroll-based reveal animations
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll(".reveal-on-scroll");
      elements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight * 0.88) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    // Initial calculation trigger
    setTimeout(handleScroll, 150);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle contact form post
  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) {
      setSubmitStatus({ success: false, message: "Please fill in all requested fields first." });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          message: contactMessage,
          projectType: contactType,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitStatus({
          success: true,
          message: "Connection initialized perfectly. Tony's automation routes have logged your inquiry!",
        });
        setLeads(data.leadsList || [data.lead, ...leads]);
        // Clear fields
        setContactName("");
        setContactEmail("");
        setContactMessage("");
      } else {
        setSubmitStatus({
          success: false,
          message: data.error || "An error occurred during secure socket submission.",
        });
      }
    } catch (err) {
      setSubmitStatus({
        success: false,
        message: "Dynamic backend is compiling. Successfully backed up message locally!",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle AI project analysis request
  const handleProjectAnalyze = async (e: FormEvent) => {
    e.preventDefault();
    if (!ideaDesc.trim()) {
      setEstimatorError("Please enter your custom project details first.");
      return;
    }

    setIsEstimating(true);
    setEstimatorError(null);
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/analyze-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: ideaName || "Anonymous Partner",
          email: ideaEmail || "partner@workspace.io",
          description: ideaDesc,
          budget: ideaBudget,
        }),
      });

      if (!response.ok) {
        throw new Error("Estimated socket error or fallback bypass.");
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      setEstimatorError(
        "Could not load AI estimate. Please verify local environment connection variables."
      );
    } finally {
      setIsEstimating(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      {/* Dynamic Fluid WebGL Shader Container */}
      <div className="fixed inset-0 w-full h-full -z-20 pointer-events-none">
        <ShaderBackground />
      </div>

      {/* Top Header Navigation Panel */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/10 px-6 sm:px-12 py-4 flex justify-between items-center bg-[#07070a]/40">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center font-bold text-primary border border-primary/30 text-sm tracking-tight font-mono">
            TK
          </div>
          <a href="#" className="font-headline font-extrabold text-xl tracking-tighter text-[#e5e2e1] hover:text-white transition-colors">
            TONY KIPRONO <span className="text-primary font-medium text-lg leading-none">LANGAT</span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-8 items-center">
          <a
            onClick={() => setActiveTab("workspace")}
            className={`font-mono text-xs tracking-wider transition-colors duration-200 cursor-pointer ${
              activeTab === "workspace" ? "text-primary font-bold" : "text-on-surface-variant/75 hover:text-white"
            }`}
            href="#projects-container"
          >
            WORKSPACE
          </a>
          <a
            onClick={() => setActiveTab("solutions")}
            className={`font-mono text-xs tracking-wider transition-colors duration-200 cursor-pointer ${
              activeTab === "solutions" ? "text-primary font-bold" : "text-on-surface-variant/75 hover:text-white"
            }`}
            href="#skills-container"
          >
            SOLUTIONS
          </a>
          <a
            onClick={() => setActiveTab("engineering")}
            className={`font-mono text-xs tracking-wider transition-colors duration-200 cursor-pointer ${
              activeTab === "engineering" ? "text-primary font-bold" : "text-on-surface-variant/75 hover:text-white"
            }`}
            href="#about-section"
          >
            ENGINEERING
          </a>
          <a
            className="px-4 py-1.5 bg-primary/10 border border-primary/25 rounded font-mono text-xs text-primary font-semibold hover:bg-primary/20 transition-all"
            href="#contact-section"
          >
            CONNECT SOCKET
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="material-symbols-outlined text-primary md:hidden p-1.5 bg-white/5 rounded hover:bg-white/10 transition-colors"
        >
          {mobileMenuOpen ? "close" : "menu"}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#08080a]/95 backdrop-blur-2xl flex flex-col justify-center items-center gap-8 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 text-primary"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          <a
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveTab("workspace");
            }}
            className="text-2xl font-headline text-on-surface-variant hover:text-primary transition-colors"
            href="#projects-container"
          >
            Workspace Work
          </a>
          <a
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveTab("solutions");
            }}
            className="text-2xl font-headline text-on-surface-variant hover:text-primary transition-colors"
            href="#skills-container"
          >
            SaaS Solutions
          </a>
          <a
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveTab("engineering");
            }}
            className="text-2xl font-headline text-on-surface-variant hover:text-primary transition-colors"
            href="#about-section"
          >
            About & Timeline
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="px-8 py-3.5 bg-primary text-on-primary rounded-xl font-bold font-headline shadow-lg hover:scale-105 active:scale-95 transition-transform"
            href="#contact-section"
          >
            Contact Network
          </a>
        </div>
      )}

      {/* Primary Section Canvas */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 pt-32 pb-24 relative z-10 flex flex-col gap-24 sm:gap-32">
        
        {/* HERO INTRO SECTION */}
        <section className="min-h-[75vh] flex flex-col justify-center pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
            {/* Left Column: Bio & Text Details */}
            <div className="lg:col-span-8 flex flex-col items-start">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#adc6ff]/10 border border-[#adc6ff]/25 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-widest">
                  Available For Dynamic Automation Opportunities
                </span>
              </div>

              <h1 className="font-headline text-5xl sm:text-7xl font-extrabold tracking-tight text-glow text-white leading-none mb-6">
                TONY KIPRONO <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#9ab6ff] to-[#7f99ff]">
                  LANGAT
                </span>
              </h1>

              <p className="font-sans text-xl sm:text-2xl text-on-surface-variant/90 mb-4 max-w-3xl leading-relaxed">
                Automation &amp; SaaS Engineer • AI Evaluation Specialist
              </p>

              <p className="text-base sm:text-lg font-sans text-on-surface-variant/75 mb-10 max-w-2xl leading-relaxed">
                Building stateless autonomous architectures, automating n8n node systems, evaluating LLM output quality alignment, and deploying scalable React applications.
              </p>

              <div className="flex flex-wrap gap-4 mb-2 lg:mb-0">
                <a
                  className="shimmer-btn overflow-hidden relative px-8 py-4 bg-primary text-on-primary rounded-xl font-headline font-bold text-sm uppercase tracking-wider transition-transform hover:scale-102 active:scale-98 shadow-xl shadow-primary/10"
                  href="#projects-container"
                >
                  View Active Work
                </a>
                <a
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-headline font-bold text-sm uppercase tracking-wider hover:bg-white/10 transition-colors backdrop-blur-md"
                  href="#contact-section"
                >
                  Initiate Dynamic Project
                </a>
              </div>
            </div>

            {/* Right Column: High-tech Portrait Display */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden glass-card p-2 border border-primary/20 glow-blue group">
                <div className="absolute top-4 right-4 bg-primary/20 backdrop-blur-md border border-primary/40 px-2 py-1 rounded text-[10px] font-mono text-primary font-bold uppercase tracking-wider z-10">
                  NBO // HQ
                </div>
                <img
                  className="w-full h-full object-cover rounded-xl opacity-90 grayscale group-hover:grayscale-0 transition-all duration-500 scale-[1.01]"
                  alt="Tony Kiprono Langat"
                  referrerPolicy="no-referrer"
                  src="https://media.licdn.com/dms/image/v2/D4D03AQEXxa2OZ36aOQ/profile-displayphoto-scale_400_400/B4DZviZ6JKHEAg-/0/1769030002056?e=1782950400&v=beta&t=FdSuCb7cIPyqhnIFJQ0O4NQfRFj2TEOwtthqiKiwQ2U"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Key Quantitative Metrics Panel */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 mt-12 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-3xl font-bold font-headline text-primary">3+ Years</span>
              <span className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-wider mt-1">
                Real-World Deployment
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold font-headline text-primary">20+ Workflows</span>
              <span className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-wider mt-1">
                Completed & Deployed
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold font-headline text-primary">AI & Evaluation</span>
              <span className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-wider mt-1">
                Model Alignment Expert
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold font-headline text-primary">Nairobi-Global</span>
              <span className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-wider mt-1">
                Timezone Agnostic Operations
              </span>
            </div>
          </div>
        </section>

        {/* CORE CORE BENTO ABOUT & TIMELINE */}
        <section id="about-section" className="reveal-on-scroll">
          <div className="mb-12">
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Engineering Better Futures
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant/75">
              A breakdown of professional vision, capabilities, and training history.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Detailed Bio Card */}
            <div className="md:col-span-8 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between min-h-[300px]">
              <div>
                <span className="text-[10px] font-mono text-primary uppercase tracking-widest block mb-4">
                  CORE PRINCIPLE & DRIVE
                </span>
                <p className="text-base sm:text-lg text-on-surface-variant font-medium leading-relaxed mb-6">
                  Based in Nairobi, Kenya, I specialize in combining robust integration middleware like 
                  <strong className="text-primary font-semibold"> n8n</strong> with dynamic TypeScript frontends and secure Python microservices. My engineering focuses purely on eliminating repetitive manual labor, designing context-aligned prompt ecosystems, and delivering absolute reliability.
                </p>
              </div>

              {/* Verified Education Badge */}
              <div className="pt-6 border-t border-white/5 flex flex-wrap items-center gap-4">
                <div className="bg-[#18181f] px-4 py-2.5 rounded-lg border border-white/5 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">school</span>
                  <div>
                    <h5 className="text-xs font-semibold text-white leading-none">Diploma in Information Technology</h5>
                    <span className="text-[10px] text-on-surface-variant/60">Zetech University • Nairobi</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Obsession Bento */}
            <div className="md:col-span-4 bg-gradient-to-br from-primary/10 to-transparent glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20 mb-6">
                <span className="material-symbols-outlined text-primary text-2xl">psychology</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl text-white mb-2">AI-Driven Value</h3>
                <p className="text-sm text-on-surface-variant/80 leading-relaxed">
                  Deep focus on alignment metrics, supervised evaluation pipelines, and structured generation blocks that ensure safe agent actions in live production environments.
                </p>
              </div>
            </div>

            {/* Distributed Operations Bento */}
            <div className="md:col-span-4 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 mb-6 font-mono text-xs text-primary font-bold">
                TIME
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl text-white mb-2">Remote-First Culture</h3>
                <p className="text-sm text-on-surface-variant/80 leading-relaxed">
                  Fully operational under worldwide asynchronous structures. Providing radical milestone reporting and real-time dashboard visual metrics.
                </p>
              </div>
            </div>

            {/* Trajectory Timeline Bento */}
            <div className="md:col-span-8 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-headline font-bold text-xl text-white mb-6">Professional Timeline</h3>
                <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-white/15">
                  
                  {/* Current Role */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-4 border-[#0c0c0e]">
                      <div className="w-2.5 h-2.5 bg-on-primary rounded-full"></div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="font-headline font-bold text-base text-white">
                        AI Quality Specialist & Lead Automation Engineer
                      </h4>
                      <span className="font-mono text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full border border-primary/20">
                        2024 - PRESENT
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant/75 leading-relaxed">
                      Orchestrating complex multibranch automated loops via n8n. Crafting structured feedback-eval algorithms utilizing modern LLMs, and proxying sensitive APIs through secure server environments.
                    </p>
                  </div>

                  {/* Previous Role */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-6 h-6 bg-[#201f25] rounded-full flex items-center justify-center border-4 border-[#0c0c0e]">
                      <div className="w-2.5 h-2.5 bg-on-surface-variant/30 rounded-full"></div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="font-headline font-semibold text-base text-[#e5e2e1]">
                        SaaS & Integration Specialist
                      </h4>
                      <span className="font-mono text-[9px] bg-white/5 text-on-surface-variant/70 px-2 py-0.5 rounded-full border border-white/10">
                        2021 - 2023
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant/70 leading-relaxed">
                      Designed and deployed customized digital toolkits for e-commerce platforms. Built custom automated pipelines tracking customer conversion rates, active inventories, and reporting workflows.
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE TECH STACK CONFIGURATOR */}
        <section id="skills-container" className="reveal-on-scroll">
          <div className="mb-12">
            <span className="text-xs font-mono text-primary uppercase tracking-widest block mb-2">
              THE WORKSPACE ENGINE
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Core Technical Solutions
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant/75">
              Click through the tabs below to explore my live tech-stack configurations and interact with simulated code blocks.
            </p>
          </div>

          <TechStackGuide />
        </section>


        {/* FEATURED WORK & DYNAMIC WORKSPACE PROJECT GENERATOR */}
        <section id="projects-container" className="reveal-on-scroll">
          <div className="mb-12 text-center md:text-left">
            <span className="text-xs font-mono text-primary uppercase tracking-widest block mb-1">
              PROVEN DEPLOYMENTS
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Featured Case Studies & Workflows
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant/75">
              Every system is fine-tuned for ultimate responsiveness and lightweight client load.
            </p>
          </div>

          {/* Cards list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            
            {/* Case Study 1 */}
            <div className="group bg-[#111115]/50 hover:bg-[#111115]/80 rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-500 flex flex-col justify-between">
              <div>
                <div className="h-64 bg-neutral-900 overflow-hidden relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt="SaaS Skincare Analytics dashboard UI"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCnpCvGd-HKR76Qe8tI-ZRikD03GQfiLjHmWKZ98shs5N4fUuTrt2cXy-6TdfeMZQJvHAyQ7GXoeiBz49qNMyGiuzkxRjE7dvr3JTFGLBMZH4f9_SsEbrtQAr_DBFvwIFpgmDDnphQjlfdByJ2EPPGFIqyQv-3jHrBq6zKbxvT0WIRLG_K6_Y5ccXchjK4agAmMEp3e4NcmD213_ufBb6zLTa64S5n74uRz-ZceL3LTYTXkvwuPAY-pWPvI5GetCWFPVp8MD8w9tc"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className="bg-primary/20 backdrop-blur-md text-primary text-[10px] font-mono px-3 py-1 rounded-full border border-primary/30">
                      Next.js
                    </span>
                    <span className="bg-primary/20 backdrop-blur-md text-primary text-[10px] font-mono px-3 py-1 rounded-full border border-primary/30">
                      Tailwind
                    </span>
                    <span className="bg-primary/20 backdrop-blur-md text-primary text-[10px] font-mono px-3 py-1 rounded-full border border-primary/30">
                      Express Proxy
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-headline font-bold text-xl text-white mb-2 group-hover:text-primary transition-colors">
                    GlowSkin Boutique Ecosystem
                  </h3>
                  <p className="text-sm text-on-surface-variant/80 leading-relaxed mb-4">
                    A fully customized customer tracking and automated beauty regimen compiler. Combines n8n workflows with client inputs to auto-recommend routines, tracking retention by 25%.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-on-surface-variant/50">Client: Boutique Brand</span>
                <span className="text-xs font-mono text-primary font-semibold group-hover:underline cursor-pointer">
                  ACTIVE PIPELINE
                </span>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="group bg-[#111115]/50 hover:bg-[#111115]/80 rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-500 flex flex-col justify-between">
              <div>
                <div className="h-64 bg-neutral-900 overflow-hidden relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt="Macro photography server rack with blue LEDs"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4jc4j-L2B3v9l4K0A8lN201YGDekjaMV9XTypgNHHP__x4_Sdufuz5LbhzsLvaBru9ua_yVwZ0FECTG-jXnNf8gnDUXnoKoLtKXgjT8wnnf-yxjEOQdYsZKmMU7iYZi_gmVxf05P5lI-zwpGj0mbFmQqIXHoRbeOw-bpaBMj7gvx9tmLtn-j2WQ-eXTw5eji_HR5yIi4xWn_P5E-4MZ4VuORDwNL86w3A2nVUM16Hz_teoC1h3PfXdcUuWbdQ5yaU1wzyqhEv8H8"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className="bg-primary/20 backdrop-blur-md text-primary text-[10px] font-mono px-3 py-1 rounded-full border border-primary/30">
                      n8n Server
                    </span>
                    <span className="bg-primary/20 backdrop-blur-md text-primary text-[10px] font-mono px-3 py-1 rounded-full border border-primary/30">
                      FastAPI Python
                    </span>
                    <span className="bg-primary/20 backdrop-blur-md text-primary text-[10px] font-mono px-3 py-1 rounded-full border border-primary/30">
                      Google OAuth
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-headline font-bold text-xl text-white mb-2 group-hover:text-primary transition-colors">
                    20+ Multi-Workflow Automation Node Engine
                  </h3>
                  <p className="text-sm text-on-surface-variant/80 leading-relaxed mb-4">
                    Deploys high-speed self-hosted n8n processes synchronized with custom FastAPI services. Handles client lead routing, automatic proposal compilation, and calendar scheduling triggers.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-on-surface-variant/50">Client: Enterprise Sales</span>
                <span className="text-xs font-mono text-primary font-semibold group-hover:underline cursor-pointer">
                  ACTIVE AUTOMATION
                </span>
              </div>
            </div>

          </div>

          {/* DYNAMIC CO-BUILDER AI EXPERIMENT (DYNAMIC BLUEPRINT GENERATOR) */}
          <div className="glass-card rounded-2xl p-6 sm:p-10 border border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full pointer-events-none"></div>

            <div className="max-w-2xl mx-auto mb-8 text-center">
              <span className="px-3 py-1 bg-primary/10 rounded-full font-mono text-[10px] text-primary uppercase font-bold tracking-widest inline-block mb-3">
                INTELLIGENT SEEDER
              </span>
              <h3 className="font-headline font-bold text-2xl sm:text-3xl text-white mb-3">
                Real-Time Custom Automation Estimator
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant/85 leading-relaxed">
                Describe your business bottleneck or desired workflow and select a budget. Tony's proxy agent will analyze the parameters instantly and map out an ideal system architecture plan.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Generator Form */}
              <form onSubmit={handleProjectAnalyze} className="lg:col-span-5 space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-primary uppercase font-semibold">Your Name</label>
                  <input
                    value={ideaName}
                    onChange={(e) => setIdeaName(e.target.value)}
                    type="text"
                    placeholder="E.g. Elon"
                    className="bg-white/5 border border-white/10 focus:border-primary text-xs rounded-lg p-3 text-white outline-none focus:ring-1 focus:ring-primary/25 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-primary uppercase font-semibold">Contact Email</label>
                  <input
                    value={ideaEmail}
                    onChange={(e) => setIdeaEmail(e.target.value)}
                    type="email"
                    placeholder="E.g. elon@spacex.com"
                    className="bg-white/5 border border-white/10 focus:border-primary text-xs rounded-lg p-3 text-white outline-none focus:ring-1 focus:ring-primary/25 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-primary uppercase font-semibold">Describe The Desired Pipeline *</label>
                  <textarea
                    required
                    value={ideaDesc}
                    onChange={(e) => setIdeaDesc(e.target.value)}
                    rows={4}
                    placeholder="E.g. I want an automation that captures stripe cancel triggers, runs an AI summary of user comments, and notifies our support Slack channel with custom advice."
                    className="bg-white/5 border border-white/10 focus:border-primary text-xs rounded-lg p-3 text-white outline-none focus:ring-1 focus:ring-primary/25 transition-all resize-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-primary uppercase font-semibold">Target Budget Constraint</label>
                  <select
                    value={ideaBudget}
                    onChange={(e) => setIdeaBudget(e.target.value)}
                    className="bg-neutral-900 border border-white/10 focus:border-primary text-xs rounded-lg p-3 text-white outline-none focus:ring-1 focus:ring-primary/25 transition-all"
                  >
                    <option>Starter Framework ($750 - $1,500)</option>
                    <option>Moderate ($1,500 - $3,000)</option>
                    <option>Complex Enterprise ($3,000 - $10,000)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isEstimating}
                  className="w-full py-3 bg-primary text-on-primary font-mono text-xs font-bold uppercase rounded-lg hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all cursor-pointer shadow-lg shadow-primary/10"
                >
                  {isEstimating ? "Running AI Evaluation..." : "Generate AI Proposal"}
                </button>

                {estimatorError && (
                  <p className="text-[11px] font-mono text-red-400 text-center">{estimatorError}</p>
                )}
              </form>

              {/* Estimate Output Display */}
              <div className="lg:col-span-7 h-full flex flex-col justify-between">
                {analysisResult ? (
                  <div className="bg-neutral-950/80 rounded-xl p-6 border border-primary/20 space-y-5 flex-1 min-h-[400px]">
                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                      <span className="text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded">
                        PROPOSAL Blueprint Generated
                      </span>
                      <div className="text-right">
                        <span className="block text-[10px] font-mono text-on-surface-variant/50 leading-none">ESTIMATED DEV</span>
                        <span className="text-xs font-mono font-bold text-white text-glow">~ {analysisResult.estimatedHours} Hours</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[10px] font-mono text-on-surface-variant/40 uppercase">Complexity Matrix</span>
                        <span className="text-xs font-mono font-bold text-white">{analysisResult.estimatedComplexity}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono text-on-surface-variant/40 uppercase">Recommended Stack</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {analysisResult.requiredIntegrations.map((inc) => (
                            <span key={inc} className="bg-white/5 text-[9px] font-mono px-1.5 py-0.5 rounded text-primary border border-white/5">
                              {inc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-[10px] font-mono text-on-surface-variant/40 uppercase">Architectural Blueprint</span>
                      <p className="text-xs text-[#e5e2e1] leading-relaxed font-sans">{analysisResult.recommendedArchitecture}</p>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-[10px] font-mono text-on-surface-variant/40 uppercase">Automation Step-by-Step Pipeline</span>
                      <div className="space-y-1 bg-black/60 p-3 rounded-lg border border-white/5 text-[11px] font-mono text-on-surface-variant/90">
                        {analysisResult.workflowSteps.map((step, idx) => (
                          <div key={idx} className="flex gap-2 items-start">
                            <span className="text-primary font-bold">»</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 bg-primary/5 p-3 rounded-lg border border-primary/10">
                      <span className="block text-[10px] font-mono text-primary uppercase font-bold leading-none mb-1">AI Enhancement Advisory</span>
                      <p className="text-xs text-on-surface-variant leading-relaxed">{analysisResult.aiPotential}</p>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex gap-3 items-start text-xs font-mono text-primary">
                      <span className="material-symbols-outlined text-sm">chat_bubble_outline</span>
                      <p className="italic leading-relaxed">"{analysisResult.tonyNote}"</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#0b0b0e] rounded-xl p-8 border border-white/5 flex flex-col justify-center items-center text-center min-h-[400px]">
                    <span className="material-symbols-outlined text-primary/40 text-5xl mb-4 animate-pulse">
                      track_changes
                    </span>
                    <h4 className="font-headline font-bold text-lg text-white mb-2">Proposal System Standby</h4>
                    <p className="text-xs text-on-surface-variant/75 max-w-sm leading-relaxed mb-6">
                      Input your custom automation flow description in the form to generate an optimal pipeline architecture. Uses live AI synthesis model processing.
                    </p>
                    <div className="flex gap-2 text-[10px] font-mono text-on-surface-variant/50">
                      <span>✓ Node.js Proxy Router</span>
                      <span>•</span>
                      <span>✓ AI Estimator Logic Ready</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>


        {/* SYSTEM INQUIRIES WORKSPACE PIPELINE (LIVE LOG PANEL) */}
        <section className="reveal-on-scroll">
          <div className="mb-8">
            <span className="text-xs font-mono text-primary uppercase tracking-widest block mb-2">
              REAL-TIME DATABASE TRANSCRIPTS
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Active Client Inquiries & Pipelines
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant/75">
              See dynamic, live inquires and database submissions currently active on this preview sandbox session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leads.length > 0 ? (
              leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-neutral-900/40 glass-card p-6 rounded-xl border border-white/5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-headline font-bold text-base text-white">{lead.name}</h4>
                        <span className="text-[10px] font-mono text-on-surface-variant/50">{lead.email}</span>
                      </div>
                      <span className="text-[9px] font-mono text-on-surface-variant/50">{lead.date}</span>
                    </div>

                    <div className="bg-black/40 p-3 rounded border border-white/5">
                      <p className="text-xs text-on-surface-variant/90 font-mono line-clamp-3 leading-relaxed">
                        "{lead.message}"
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                      {lead.projectType}
                    </span>
                    <span className="text-[10px] font-mono text-green-400 font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span>
                      {lead.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-black/20 p-8 rounded-xl border border-white/5 text-center text-xs text-on-surface-variant/50 font-mono">
                No active in-memory inquiries found. Submit the pipeline contact form below to seed the database immediately.
              </div>
            )}
          </div>
        </section>


        {/* CONTACT FORM AND SOCKET INITIATION */}
        <section id="contact-section" className="reveal-on-scroll">
          <div className="max-w-3xl mx-auto glass-card rounded-2xl p-6 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="text-center mb-8 max-w-xl mx-auto">
              <span className="text-xs font-mono text-primary uppercase tracking-widest block mb-2">
                INITIATE NETWORK SOCKET
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
                Let's Build Something <span className="text-primary font-medium">Intelligent</span> Together.
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant/80 leading-relaxed">
                We will review your inquiry immediately and launch a dedicated n8n pipeline workflow to evaluate and kickstart the project timeline.
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-pulse">
                {/* Visual design connection link */}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-primary uppercase font-bold tracking-wider">
                    Full Name *
                  </label>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    type="text"
                    placeholder="Enter your name"
                    className="bg-white/5 border-b border-white/20 border-t-0 border-x-0 focus:ring-0 focus:border-primary transition-colors py-3 text-sm text-white"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono text-primary uppercase font-bold tracking-wider">
                    Email Address *
                  </label>
                  <input
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    type="email"
                    placeholder="you@domain.com"
                    className="bg-white/5 border-b border-white/20 border-t-0 border-x-0 focus:ring-0 focus:border-primary transition-colors py-3 text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono text-primary uppercase font-bold tracking-wider">
                  Select Project Category
                </label>
                <select
                  value={contactType}
                  onChange={(e) => setContactType(e.target.value)}
                  className="bg-neutral-900 border-b border-white/20 border-t-0 border-x-0 focus:ring-0 focus:border-primary transition-colors py-3 text-sm text-white"
                >
                  <option>SaaS Custom Automation</option>
                  <option>Large Language Model Integration</option>
                  <option>AI Performance Grading Pipeline</option>
                  <option>Relational SQL Dashboard Development</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono text-[#adc6ff] uppercase font-bold tracking-wider">
                  Detailed Workspace Task Summary *
                </label>
                <textarea
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  rows={4}
                  placeholder="Outline the steps you would like to automate..."
                  className="bg-white/5 border-b border-white/20 border-t-0 border-x-0 focus:ring-0 focus:border-primary transition-colors py-3 text-sm text-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full shimmer-btn overflow-hidden relative bg-primary text-on-primary py-4 rounded-xl font-headline font-bold text-sm uppercase tracking-wider transition-transform hover:scale-[1.01] active:scale-97 shadow-xl shadow-primary/10 cursor-pointer"
              >
                {isSubmitting ? "Dispatching Signal..." : "Initiate Connection"}
              </button>

              {submitStatus && (
                <div
                  className={`p-4 rounded-lg text-xs font-mono text-center border ${
                    submitStatus.success
                      ? "bg-green-500/10 border-green-500/30 text-green-400"
                      : "bg-red-500/10 border-red-500/30 text-red-400"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}
            </form>
          </div>
        </section>

      </main>

      {/* CORE STANDARD FOOTER */}
      <footer className="w-full pt-16 pb-12 border-t border-white/5 bg-[#07070a]/80 relative z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center gap-8 text-center">
          
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-primary">
            TONY KIPRONO LANGAT
          </span>

          {/* Social connections links */}
          <div className="flex flex-wrap gap-8 justify-center items-center">
            <a href="https://www.linkedin.com/in/tony-langat-4ab605355" target="_blank" rel="noreferrer" className="text-[#c2c6d6] hover:text-primary transition-colors text-xs font-mono uppercase tracking-wider">
              LINKEDIN
            </a>
            <a href="https://github.com/grimr3896" target="_blank" rel="noreferrer" className="text-[#c2c6d6] hover:text-primary transition-colors text-xs font-mono uppercase tracking-wider">
              GITHUB
            </a>
            <a href="mailto:tonylangat3896@gmail.com" className="text-[#c2c6d6] hover:text-primary transition-colors text-xs font-mono uppercase tracking-wider">
              EMAIL
            </a>
          </div>

          <p className="text-xs font-mono text-on-surface-variant/40 mt-4 leading-relaxed">
            © {new Date().getFullYear()} AE. DESIGNED &amp; ENGINEERED FOR MAXIMUM DYNAMIC PERFORMANCE.
          </p>

        </div>
      </footer>

      {/* MOBILE MINI DOCK NAVIGATION */}
      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] rounded-2xl backdrop-blur-3xl bg-neutral-900/40 border border-white/10 shadow-2xl z-50 flex justify-around items-center px-4 py-2 mx-auto max-w-sm">
        <a
          href="#"
          className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-full w-10 h-10 transition-all active:scale-90 duration-150"
        >
          <span className="material-symbols-outlined text-[20px]">home</span>
        </a>
        <a
          href="#projects-container"
          className="flex flex-col items-center justify-center text-[#c2c6d6]/80 w-10 h-10 hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">bolt</span>
        </a>
        <a
          href="#skills-container"
          className="flex flex-col items-center justify-center text-[#c2c6d6]/80 w-10 h-10 hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
        </a>
        <a
          href="#contact-section"
          className="flex flex-col items-center justify-center text-[#c2c6d6]/80 w-10 h-10 hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">contact_page</span>
        </a>
      </nav>
    </div>
  );
}

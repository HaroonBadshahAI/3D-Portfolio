import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Terminal,
  Cpu,
  Layers,
  Server,
  Briefcase,
  ExternalLink,
  Github,
  Mail,
  Send,
  CheckCircle2,
  Code2,
  Database,
  Cloud,
  Play,
  Copy,
  ChevronRight,
  Download,
  Calendar,
  Sparkles
} from 'lucide-react';
import { DEVELOPER_PROFILE, SKILL_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { LocationType } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface TerminalModalProps {
  locationType: LocationType;
  onClose: () => void;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ locationType, onClose }) => {
  const [activeProjectIdx, setActiveProjectIdx] = useState<number>(0);
  const [activeSkillCategory, setActiveSkillCategory] = useState<string>('fullstack');
  const [aiPromptInput, setAiPromptInput] = useState<string>('');
  const [aiResponses, setAiResponses] = useState<{ query: string; agent: string; response: string }[]>([
    {
      query: 'What is Haroon\'s experience with Model Context Protocol (MCP) and multi-agent systems?',
      agent: 'Aegis Supervisor Agent',
      response: 'Haroon specializes in building production MCP servers with stdio and SSE transports. He has architected multi-agent autonomous swarms utilizing LangGraph and custom tool-calling feedback loops with 99.4% tool execution accuracy.'
    }
  ]);
  const [isSimulatingAgent, setIsSimulatingAgent] = useState<boolean>(false);

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    roleType: 'Full-Time Senior/Lead Role',
    message: ''
  });
  const [formSent, setFormSent] = useState<boolean>(false);

  const handleSimulateAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPromptInput.trim() || isSimulatingAgent) return;

    soundEngine.playTerminalClick();
    setIsSimulatingAgent(true);
    const query = aiPromptInput;
    setAiPromptInput('');

    setTimeout(() => {
      let responseText = '';
      if (query.toLowerCase().includes('rag') || query.toLowerCase().includes('vector')) {
        responseText = `[RAG Pipeline]: Haroon builds hybrid search engines combining dense embeddings (Pinecone/Qdrant) with sparse BM25 and Cohere cross-encoders, achieving sub-40ms P99 retrieval latency across millions of enterprise documents.`;
      } else if (query.toLowerCase().includes('stack') || query.toLowerCase().includes('tech')) {
        responseText = `[Full Stack Matrix]: Core expertise spans TypeScript, React 19, Next.js 15, Node.js, Go, PostgreSQL, Redis, Docker, and Kubernetes with strict CI/CD and zero-downtime deployments.`;
      } else if (query.toLowerCase().includes('hire') || query.toLowerCase().includes('contact')) {
        responseText = `[Hiring Protocol]: Haroon is available for select Senior/Lead Developer roles and high-impact AI/Full-Stack contract projects. Contact directly via anas.dev9294@gmail.com or the Penthouse terminal.`;
      } else {
        responseText = `[Agent Swarm Analysis]: "${query}" — Haroon applies structured agentic reasoning with autonomous self-correction, dynamic tool discovery, and high-throughput backend services.`;
      }

      setAiResponses(prev => [
        ...prev,
        {
          query,
          agent: 'CyberCore Reasoning Node 04',
          response: responseText
        }
      ]);
      setIsSimulatingAgent(false);
      soundEngine.playPromptBeep();
    }, 900);
  };

  const handleSendContact = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playMissionComplete();
    setFormSent(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-md bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden text-zinc-100"
        >
          {/* Terminal Window Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/90">
            <div className="flex items-center space-x-3">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-sm bg-rose-500/90" />
                <div className="w-3 h-3 rounded-sm bg-amber-500/90" />
                <div className="w-3 h-3 rounded-sm bg-emerald-500/90" />
              </div>
              <div className="h-4 w-px bg-zinc-800" />
              <div className="flex items-center space-x-2 font-mono font-bold tracking-wider text-xs text-orange-500">
                <Terminal className="w-4 h-4 text-orange-500" />
                <span>
                  {locationType === 'nexus_studio' && 'NEXUS DEVELOPMENT WORKBENCH // FULL STACK'}
                  {locationType === 'ai_lab' && 'CYBERCORE AI OPERATIONS // AGENTS & MCP'}
                  {locationType === 'project_tower' && 'VANGUARD ENTERPRISE CASE STUDIES // 4 PROJECTS'}
                  {locationType === 'infra_facility' && 'TITAN INFRASTRUCTURE // K8S & CLOUD TELEMETRY'}
                  {locationType === 'penthouse' && 'SKYLINE EXECUTIVE SUITE // HIRE & CONTACT'}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                soundEngine.playTerminalClick();
                onClose();
              }}
              className="p-1.5 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Terminal Content Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            {/* 1. NEXUS DEV STUDIO: FULL STACK */}
            {locationType === 'nexus_studio' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-sm bg-zinc-900/70 border border-zinc-800">
                  <div>
                    <h2 className="text-xl font-game font-bold text-zinc-100 tracking-wide">
                      Full Stack & Web Engineering Studio
                    </h2>
                    <p className="text-xs text-zinc-300 mt-1 max-w-2xl leading-relaxed font-sans">
                      Architecting scalable full-stack applications with modern React 19, Next.js 15, TypeScript, distributed Node/Go services, and ACID-compliant relational databases.
                    </p>
                  </div>
                  <div className="flex items-center space-x-2.5 text-xs font-mono text-orange-400 bg-zinc-950 px-3 py-1.5 rounded-sm border border-zinc-800 shrink-0">
                    <Code2 className="w-4 h-4 text-orange-500" />
                    <span>SYSTEM HEALTH: 100% NOMINAL</span>
                  </div>
                </div>

                {/* Skill Categories Selector */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {SKILL_CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        soundEngine.playTerminalClick();
                        setActiveSkillCategory(cat.id);
                      }}
                      className={`p-4 rounded-sm border text-left transition-all ${
                        activeSkillCategory === cat.id
                          ? 'bg-zinc-900 border-orange-500 shadow-sm'
                          : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-xs text-zinc-200">{cat.name}</span>
                        <span className="text-xs font-mono font-bold text-orange-400">{cat.level}%</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-1.5 rounded-sm mt-3 overflow-hidden">
                        <div
                          className="bg-orange-500 h-full rounded-sm transition-all duration-500"
                          style={{ width: `${cat.level}%` }}
                        />
                      </div>
                    </button>
                  ))}
                </div>

                {/* Deep Skills Breakdown Matrix */}
                {SKILL_CATEGORIES.filter(c => c.id === activeSkillCategory).map(cat => (
                  <div key={cat.id} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {cat.skills.map((s, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-sm bg-zinc-900/70 border border-zinc-800 hover:border-orange-500/50 transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-zinc-100 text-sm">{s.name}</h4>
                            <span className="text-[11px] font-mono text-zinc-400">Experience: {s.experience}</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-sm text-xs font-mono font-bold bg-zinc-950 text-orange-400 border border-zinc-800">
                            {s.level}%
                          </span>
                        </div>
                        <p className="text-xs text-zinc-300 mt-2 leading-relaxed font-sans">
                          {s.highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* 2. CYBERCORE AI LAB: AI, AGENTS, RAG, MCP */}
            {locationType === 'ai_lab' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-sm bg-zinc-900/70 border border-zinc-800">
                  <div>
                    <h2 className="text-xl font-game font-bold text-zinc-100 tracking-wide flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-orange-500" />
                      CyberCore AI & Multi-Agent Operations Center
                    </h2>
                    <p className="text-xs text-zinc-300 mt-1 max-w-2xl leading-relaxed font-sans">
                      Engineering autonomous multi-agent swarms, Model Context Protocol (MCP) tool ecosystems, production RAG pipelines, and self-correcting evaluation loops.
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-orange-400 bg-zinc-950 px-3 py-1.5 rounded-sm border border-zinc-800 shrink-0">
                    <Cpu className="w-4 h-4 text-orange-500" />
                    <span>MCP PROTOCOL V1.2 ONLINE</span>
                  </div>
                </div>

                {/* AI Architecture Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-4 rounded-sm bg-zinc-900/80 border border-zinc-800">
                    <h3 className="font-semibold text-zinc-100 text-xs flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-orange-500" /> Multi-Agent Swarms
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 font-sans">
                      Hierarchical supervisor orchestrators (LangGraph/CrewAI) with self-correcting planning DAGs, memory checkpointing, and parallel branch execution.
                    </p>
                  </div>
                  <div className="p-4 rounded-sm bg-zinc-900/80 border border-zinc-800">
                    <h3 className="font-semibold text-zinc-100 text-xs flex items-center gap-2">
                      <Layers className="w-4 h-4 text-sky-400" /> Model Context Protocol (MCP)
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 font-sans">
                      Custom stdio/SSE server transports connecting LLMs directly to file systems, Docker sandboxes, databases, and external cloud APIs safely.
                    </p>
                  </div>
                  <div className="p-4 rounded-sm bg-zinc-900/80 border border-zinc-800">
                    <h3 className="font-semibold text-zinc-100 text-xs flex items-center gap-2">
                      <Database className="w-4 h-4 text-emerald-400" /> Advanced RAG & Vectors
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 font-sans">
                      Hybrid sparse/dense vector search (Pinecone/Qdrant + BM25) with Cohere cross-encoder rerankers, semantic deduplication, and source attribution.
                    </p>
                  </div>
                </div>

                {/* Interactive AI Agent Terminal Simulator */}
                <div className="p-5 rounded-sm bg-zinc-950 border border-zinc-800 font-mono">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-xs text-zinc-400">
                    <span>AGENT SWARM REASONING CONSOLE</span>
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-sm bg-emerald-500 animate-pulse" /> RUNTIME READY
                    </span>
                  </div>

                  <div className="space-y-2.5 my-4 max-h-48 overflow-y-auto pr-2">
                    {aiResponses.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-sm bg-zinc-900/90 border border-zinc-800 text-xs space-y-1.5">
                        <div className="text-orange-400 font-bold flex items-center justify-between">
                          <span>USER: &gt; {item.query}</span>
                          <span className="text-zinc-500 text-[10px]">{item.agent}</span>
                        </div>
                        <p className="text-zinc-300 leading-relaxed font-sans">{item.response}</p>
                      </div>
                    ))}
                    {isSimulatingAgent && (
                      <div className="p-3 rounded-sm bg-zinc-900 border border-orange-500/50 text-xs text-orange-300 animate-pulse">
                        &gt;&gt; [AGENT_PLANNER] Generating reasoning steps, querying vector index and MCP tools...
                      </div>
                    )}
                  </div>

                  {/* Input form */}
                  <form onSubmit={handleSimulateAI} className="flex gap-2">
                    <input
                      type="text"
                      value={aiPromptInput}
                      onChange={e => setAiPromptInput(e.target.value)}
                      placeholder="Ask the Agent Swarm about Haroon's MCP, RAG, or AI architecture..."
                      className="flex-1 bg-zinc-900 border border-zinc-700 rounded-sm px-3.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-orange-500"
                    />
                    <button
                      type="submit"
                      disabled={isSimulatingAgent}
                      className="px-4 py-2 rounded-sm bg-orange-600 hover:bg-orange-500 text-black font-game text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
                    >
                      <Play className="w-3.5 h-3.5" /> RUN QUERY
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* 3. VANGUARD PROJECT CASE STUDIES */}
            {locationType === 'project_tower' && (
              <div className="space-y-6">
                {/* Project Selector Tabs */}
                <div className="flex flex-wrap gap-2 pb-2 border-b border-zinc-800">
                  {PROJECTS.map((proj, idx) => (
                    <button
                      key={proj.id}
                      onClick={() => {
                        soundEngine.playTerminalClick();
                        setActiveProjectIdx(idx);
                      }}
                      className={`px-3.5 py-2 rounded-sm font-game text-xs font-bold tracking-wide transition-all ${
                        activeProjectIdx === idx
                          ? 'bg-orange-600 text-black shadow-sm'
                          : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                      }`}
                    >
                      {proj.title.split(':')[0]}
                    </button>
                  ))}
                </div>

                {/* Active Project Deep Dive */}
                {(() => {
                  const p = PROJECTS[activeProjectIdx];
                  return (
                    <div className="space-y-6">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 p-5 rounded-sm bg-zinc-900/70 border border-zinc-800">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-sm text-[11px] font-mono font-bold bg-zinc-950 text-orange-400 border border-zinc-800">
                              {p.category}
                            </span>
                            <span className="text-xs font-mono text-zinc-400">{p.year}</span>
                            <span className="text-xs font-mono text-zinc-400">• {p.role}</span>
                          </div>
                          <h2 className="text-xl font-game font-bold text-zinc-100 mt-1.5">{p.title}</h2>
                          <p className="text-xs text-zinc-300 font-sans mt-1">{p.subtitle}</p>
                        </div>

                        <div className="flex items-center gap-3">
                          {p.githubUrl && (
                            <a
                              href={p.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-sm bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-200 flex items-center gap-1.5 transition-colors border border-zinc-700"
                            >
                              <Github className="w-3.5 h-3.5" /> Code Repo
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Metrics Showcase */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {p.metrics.map((m, i) => (
                          <div key={i} className="p-3 rounded-sm bg-zinc-950 border border-zinc-800 flex items-center space-x-3">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="text-xs font-semibold text-zinc-200">{m}</span>
                          </div>
                        ))}
                      </div>

                      {/* Summary & Architecture */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-4 rounded-sm bg-zinc-900/70 border border-zinc-800 space-y-2">
                          <h3 className="font-game font-bold text-xs text-orange-400 tracking-wider">SYSTEM SUMMARY</h3>
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans">{p.summary}</p>
                        </div>
                        <div className="p-4 rounded-sm bg-zinc-900/70 border border-zinc-800 space-y-2">
                          <h3 className="font-game font-bold text-xs text-orange-400 tracking-wider">ARCHITECTURE BLUEPRINT</h3>
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans">{p.architectureOverview}</p>
                        </div>
                      </div>

                      {/* Tech Stack Chips */}
                      <div>
                        <h4 className="text-xs font-mono font-bold text-zinc-400 tracking-wider mb-2">
                          TECHNOLOGIES & PROTOCOLS
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {p.techStack.map((tech, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-sm text-xs font-mono bg-zinc-950 border border-zinc-800 text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Live Terminal Log Snapshot */}
                      {p.terminalLog && (
                        <div className="p-4 rounded-sm bg-black border border-zinc-800 font-mono text-xs text-zinc-400 space-y-1">
                          <div className="text-zinc-500 font-bold mb-1.5">&gt; SYSTEM EXECUTION LOG:</div>
                          {p.terminalLog.map((log, i) => (
                            <div key={i} className="text-orange-400/90">{log}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* 4. TITAN INFRASTRUCTURE & CLOUD TELEMETRY */}
            {locationType === 'infra_facility' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-sm bg-zinc-900/70 border border-zinc-800">
                  <div>
                    <h2 className="text-xl font-game font-bold text-zinc-100 tracking-wide flex items-center gap-2">
                      <Server className="w-5 h-5 text-emerald-400" />
                      Titan Datacenter & Cloud Operations Matrix
                    </h2>
                    <p className="text-xs text-zinc-300 mt-1 max-w-2xl leading-relaxed font-sans">
                      Managing Docker container fleets, Kubernetes clusters, zero-downtime CI/CD pipelines, AWS infrastructure, and Cloudflare edge delivery.
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-zinc-950 px-3 py-1.5 rounded-sm border border-zinc-800 shrink-0">
                    <Cloud className="w-4 h-4" />
                    <span>CLUSTER STATUS: 100% HEALTHY</span>
                  </div>
                </div>

                {/* Simulated Telemetry Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                    <span className="text-xs font-mono text-zinc-400">P99 Latency</span>
                    <div className="text-xl font-game font-bold text-emerald-400 mt-1">24ms</div>
                    <span className="text-[11px] text-zinc-500">Global Edge Route</span>
                  </div>
                  <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                    <span className="text-xs font-mono text-zinc-400">Pod Health</span>
                    <div className="text-xl font-game font-bold text-emerald-400 mt-1">140 / 140</div>
                    <span className="text-[11px] text-zinc-500">Auto-Scaled EKS</span>
                  </div>
                  <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                    <span className="text-xs font-mono text-zinc-400">CI/CD Pass Rate</span>
                    <div className="text-xl font-game font-bold text-orange-400 mt-1">99.9%</div>
                    <span className="text-[11px] text-zinc-500">GitHub Actions</span>
                  </div>
                  <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                    <span className="text-xs font-mono text-zinc-400">Uptime SLA</span>
                    <div className="text-xl font-game font-bold text-sky-400 mt-1">99.995%</div>
                    <span className="text-[11px] text-zinc-500">Zero-Downtime</span>
                  </div>
                </div>

                {/* Infrastructure Skill Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-4 rounded-sm bg-zinc-900/70 border border-zinc-800 space-y-2">
                    <h3 className="font-semibold text-emerald-300 text-xs">Docker & Containers</h3>
                    <p className="text-xs text-zinc-400 font-sans">
                      Multi-stage minimal builds, security vulnerability scanning, Alpine base optimization, and container sandboxes for AI agents.
                    </p>
                  </div>
                  <div className="p-4 rounded-sm bg-zinc-900/70 border border-zinc-800 space-y-2">
                    <h3 className="font-semibold text-orange-300 text-xs">Kubernetes & Helm</h3>
                    <p className="text-xs text-zinc-400 font-sans">
                      HPA auto-scaling, ingress traffic controllers, config map managers, and rolling blue-green deployments.
                    </p>
                  </div>
                  <div className="p-4 rounded-sm bg-zinc-900/70 border border-zinc-800 space-y-2">
                    <h3 className="font-semibold text-sky-300 text-xs">Cloudflare & AWS</h3>
                    <p className="text-xs text-zinc-400 font-sans">
                      Edge Workers, KV storage, S3 asset pipelines, ECS Fargate clusters, and CloudFront CDN global caching.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 5. SKYLINE EXECUTIVE PENTHOUSE: HIRE ME & CONTACT */}
            {locationType === 'penthouse' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-sm bg-zinc-900/70 border border-zinc-800">
                  <div>
                    <h2 className="text-xl font-game font-bold text-zinc-100 tracking-wide">
                      Skyline Executive Penthouse // Hire & Contact
                    </h2>
                    <p className="text-xs text-zinc-300 mt-1 max-w-2xl leading-relaxed font-sans">
                      Ready to build intelligent AI agent systems, high-throughput full-stack applications, or scalable cloud backends? Let's connect.
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-orange-400 bg-zinc-950 px-3 py-1.5 rounded-sm border border-zinc-800 shrink-0">
                    <Briefcase className="w-4 h-4 text-orange-500" />
                    <span>STATUS: OPEN FOR NEW OPPORTUNITIES</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {/* Left Column: Direct Links & Dossier */}
                  <div className="md:col-span-2 space-y-3">
                    <div className="p-4 rounded-sm bg-zinc-900/80 border border-zinc-800 space-y-3">
                      <h3 className="font-mono font-bold text-xs text-zinc-200 tracking-wider">DIRECT DISPATCH</h3>
                      
                      <a
                        href={`mailto:${DEVELOPER_PROFILE.email}`}
                        className="flex items-center space-x-3 p-3 rounded-sm bg-zinc-950 hover:bg-zinc-900 text-xs font-mono text-zinc-200 border border-zinc-800 transition-colors"
                      >
                        <Mail className="w-4 h-4 text-orange-500" />
                        <span className="truncate">{DEVELOPER_PROFILE.email}</span>
                      </a>

                      <a
                        href={DEVELOPER_PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-3 p-3 rounded-sm bg-zinc-950 hover:bg-zinc-900 text-xs font-mono text-zinc-200 border border-zinc-800 transition-colors"
                      >
                        <Github className="w-4 h-4 text-white" />
                        <span>github.com/haroonbadshah</span>
                      </a>

                      <a
                        href={DEVELOPER_PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-3 p-3 rounded-sm bg-zinc-950 hover:bg-zinc-900 text-xs font-mono text-zinc-200 border border-zinc-800 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 text-sky-400" />
                        <span>linkedin.com/in/haroon-badshah</span>
                      </a>
                    </div>

                    <div className="p-4 rounded-sm bg-zinc-900/80 border border-zinc-800 space-y-2">
                      <div className="text-xs font-mono font-bold text-orange-400 tracking-wider">KEY ENGAGEMENT TYPES</div>
                      <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside font-sans">
                        <li>Senior / Lead Full Stack Engineer</li>
                        <li>AI Systems & Agent Architect</li>
                        <li>Production RAG & LLM Integration</li>
                        <li>High-Scale Cloud & Distributed Backends</li>
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Interactive Proposal & Inquiry Form */}
                  <div className="md:col-span-3">
                    {formSent ? (
                      <div className="p-8 rounded-sm bg-zinc-900/80 border border-emerald-800/40 text-center space-y-3">
                        <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                        <h3 className="text-base font-game font-bold text-zinc-100">Proposal Transmitted Successfully!</h3>
                        <p className="text-xs text-zinc-300 max-w-md mx-auto font-sans leading-relaxed">
                          Thank you for reaching out. Haroon has received your transmission and will reply within 24 hours. You can also email directly at {DEVELOPER_PROFILE.email}.
                        </p>
                        <button
                          onClick={() => setFormSent(false)}
                          className="mt-4 px-4 py-2 rounded-sm bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-white transition-colors border border-zinc-700"
                        >
                          Send Another Message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSendContact} className="p-5 rounded-sm bg-zinc-900/80 border border-zinc-800 space-y-3">
                        <h3 className="font-mono font-bold text-xs text-orange-400 tracking-wider">INITIATE HIRING PROPOSAL / MESSAGE</h3>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-mono text-zinc-400 mb-1">YOUR NAME</label>
                            <input
                              type="text"
                              required
                              value={contactForm.name}
                              onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                              placeholder="Alex Mercer"
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-3.5 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono text-zinc-400 mb-1">WORK EMAIL</label>
                            <input
                              type="email"
                              required
                              value={contactForm.email}
                              onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                              placeholder="alex@company.com"
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-3.5 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-mono text-zinc-400 mb-1">ORGANIZATION</label>
                            <input
                              type="text"
                              value={contactForm.company}
                              onChange={e => setContactForm({ ...contactForm, company: e.target.value })}
                              placeholder="Vanguard Tech Ltd."
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-3.5 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono text-zinc-400 mb-1">ENGAGEMENT SCOPE</label>
                            <select
                              value={contactForm.roleType}
                              onChange={e => setContactForm({ ...contactForm, roleType: e.target.value })}
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-3.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                            >
                              <option value="Full-Time Senior/Lead Role">Full-Time Senior/Lead Role</option>
                              <option value="Contract AI / Full-Stack Project">Contract AI / Full-Stack Project</option>
                              <option value="Multi-Agent & RAG Architecture Advisory">Multi-Agent & RAG Advisory</option>
                              <option value="Technical Consultation">Technical Consultation</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-zinc-400 mb-1">PROJECT DETAILS / MESSAGE</label>
                          <textarea
                            rows={3}
                            required
                            value={contactForm.message}
                            onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                            placeholder="Tell me about your product vision, technical challenges, timeline and role requirements..."
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-3.5 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-sm bg-orange-600 hover:bg-orange-500 text-black font-game font-bold text-xs tracking-wider transition-all flex items-center justify-center gap-2 shadow-md active:scale-95"
                        >
                          <Send className="w-3.5 h-3.5" /> TRANSMIT PROPOSAL
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Terminal Footer Bar */}
          <div className="flex items-center justify-between px-6 py-3 border-t border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-500">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-sm bg-orange-500" />
              <span>TERMINAL NODE: ONLINE</span>
            </div>
            <span>PRESS [ESC] OR CLICK CLOSE TO RESUME GAMEPLAY</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  User,
  Layers,
  Cpu,
  Mail,
  Navigation,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Github
} from 'lucide-react';
import { DEVELOPER_PROFILE, SKILL_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { LocationType } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTeleport: (location: LocationType) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  isOpen,
  onClose,
  onTeleport
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'projects' | 'contact'>('overview');
  const [activeProjectIdx, setActiveProjectIdx] = useState<number>(0);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-md bg-zinc-950 border border-zinc-800 shadow-2xl text-zinc-100 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/90">
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-sm bg-orange-600 flex items-center justify-center text-black font-game font-bold text-base shadow-sm">
                HB
              </div>
              <div>
                <h2 className="font-game font-bold text-base text-zinc-100 tracking-wider">
                  HAROON BADSHAH // EXECUTIVE DOSSIER
                </h2>
                <span className="text-xs font-mono text-zinc-400">
                  Senior Full Stack & AI Systems Developer
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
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
          </div>

          {/* Navigation Bar */}
          <div className="flex px-6 border-b border-zinc-800 bg-zinc-950/60 space-x-2 overflow-x-auto">
            {[
              { id: 'overview' as const, label: 'Overview & Profile', icon: User },
              { id: 'skills' as const, label: 'Technical Stack', icon: Cpu },
              { id: 'projects' as const, label: 'Production Projects', icon: Layers },
              { id: 'contact' as const, label: 'Hire / Contact', icon: Mail }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    soundEngine.playTerminalClick();
                    setActiveTab(tab.id);
                  }}
                  className={`py-3 px-4 font-game font-bold text-xs tracking-wider border-b-2 flex items-center gap-2 transition-colors shrink-0 ${
                    isActive
                      ? 'border-orange-500 text-orange-400 bg-zinc-900/40'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            {/* 1. OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="p-6 rounded-sm bg-zinc-900/70 border border-zinc-800 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-game font-bold text-zinc-100">Haroon Badshah</h3>
                      <p className="text-sm text-orange-400 font-mono mt-0.5 font-semibold">{DEVELOPER_PROFILE.title}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-sm border border-emerald-800/60">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{DEVELOPER_PROFILE.availability}</span>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                    {DEVELOPER_PROFILE.summary}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                      <span className="text-[11px] font-mono text-zinc-400">Experience</span>
                      <div className="text-lg font-game font-bold text-zinc-100">{DEVELOPER_PROFILE.experienceYears}</div>
                    </div>
                    <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                      <span className="text-[11px] font-mono text-zinc-400">Production Apps</span>
                      <div className="text-lg font-game font-bold text-orange-400">{DEVELOPER_PROFILE.projectsDelivered}</div>
                    </div>
                    <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                      <span className="text-[11px] font-mono text-zinc-400">Code Committed</span>
                      <div className="text-lg font-game font-bold text-sky-400">{DEVELOPER_PROFILE.codePushed}</div>
                    </div>
                    <div className="p-3.5 rounded-sm bg-zinc-950 border border-zinc-800">
                      <span className="text-[11px] font-mono text-zinc-400">Location</span>
                      <div className="text-sm font-game font-bold text-emerald-400">{DEVELOPER_PROFILE.location}</div>
                    </div>
                  </div>
                </div>

                {/* District Fast-Teleport Matrix */}
                <div className="space-y-3">
                  <h4 className="font-mono font-bold text-xs text-orange-500 tracking-wider">
                    EXPLORE DISTRICT LOCATIONS // FAST TELEPORT
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { id: 'nexus_studio' as const, name: 'Nexus Dev Studio', desc: 'Full Stack Skills', color: 'border-orange-500/50 hover:border-orange-500' },
                      { id: 'ai_lab' as const, name: 'CyberCore AI Lab', desc: 'Agents, RAG, MCP', color: 'border-purple-500/50 hover:border-purple-500' },
                      { id: 'project_tower' as const, name: 'Vanguard Tower', desc: 'Project Case Studies', color: 'border-sky-500/50 hover:border-sky-500' },
                      { id: 'infra_facility' as const, name: 'Titan Datacenter', desc: 'Cloud, K8s, DevOps', color: 'border-emerald-500/50 hover:border-emerald-500' }
                    ].map(loc => (
                      <button
                        key={loc.id}
                        onClick={() => {
                          soundEngine.playTerminalClick();
                          onTeleport(loc.id);
                          onClose();
                        }}
                        className={`p-3.5 rounded-sm bg-zinc-900 border text-left transition-all flex items-center justify-between hover:bg-zinc-800/80 ${loc.color}`}
                      >
                        <div>
                          <div className="font-game font-bold text-xs text-zinc-100">{loc.name}</div>
                          <div className="text-[11px] font-mono text-zinc-400">{loc.desc}</div>
                        </div>
                        <Navigation className="w-4 h-4 text-zinc-400" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. SKILLS */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                {SKILL_CATEGORIES.map(cat => (
                  <div key={cat.id} className="p-5 rounded-sm bg-zinc-900/70 border border-zinc-800 space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                      <div>
                        <h3 className="font-game font-bold text-base text-zinc-100">{cat.name}</h3>
                        <p className="text-xs text-zinc-400 mt-0.5">{cat.description}</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-orange-400 bg-zinc-950 px-2.5 py-1 rounded-sm border border-zinc-800">
                        {cat.level}% MASTERY
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {cat.skills.map((s, idx) => (
                        <div key={idx} className="p-3 rounded-sm bg-zinc-950 border border-zinc-800 space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-zinc-100">{s.name}</span>
                            <span className="text-orange-400 font-mono">{s.experience}</span>
                          </div>
                          <p className="text-[11px] text-zinc-300 font-sans">{s.highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. PROJECTS */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {PROJECTS.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        soundEngine.playTerminalClick();
                        setActiveProjectIdx(idx);
                      }}
                      className={`px-3.5 py-2 rounded-sm text-xs font-game font-bold transition-all ${
                        activeProjectIdx === idx
                          ? 'bg-orange-600 text-black shadow-sm'
                          : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                      }`}
                    >
                      {p.title.split(':')[0]}
                    </button>
                  ))}
                </div>

                {(() => {
                  const p = PROJECTS[activeProjectIdx];
                  return (
                    <div className="p-6 rounded-sm bg-zinc-900/80 border border-zinc-800 space-y-4">
                      <div className="flex flex-col md:flex-row justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                            <span className="text-orange-400 font-bold">{p.category}</span>
                            <span>• {p.year}</span>
                            <span>• {p.role}</span>
                          </div>
                          <h3 className="text-xl font-game font-bold text-zinc-100 mt-1">{p.title}</h3>
                          <p className="text-xs text-zinc-300 font-sans mt-0.5">{p.subtitle}</p>
                        </div>
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="self-start px-3 py-1.5 rounded-sm bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-200 flex items-center gap-1.5 transition-colors border border-zinc-700"
                          >
                            <Github className="w-3.5 h-3.5" /> Source
                          </a>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                        {p.metrics.map((m, i) => (
                          <div key={i} className="p-2.5 rounded-sm bg-zinc-950 border border-zinc-800 flex items-center gap-2 text-xs font-semibold text-zinc-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{m}</span>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs text-zinc-300 leading-relaxed font-sans">{p.summary}</p>
                      
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {p.techStack.map((tech, i) => (
                          <span key={i} className="px-2.5 py-0.5 rounded-sm text-[11px] font-mono bg-zinc-950 border border-zinc-800 text-zinc-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* 4. CONTACT */}
            {activeTab === 'contact' && (
              <div className="p-6 rounded-sm bg-zinc-900/80 border border-zinc-800 space-y-6">
                <div className="text-center max-w-md mx-auto space-y-2">
                  <h3 className="text-xl font-game font-bold text-zinc-100">Let's Build Something Exceptional</h3>
                  <p className="text-xs text-zinc-400 font-sans">
                    Available for senior engineering roles, AI agent integrations, and scalable cloud solutions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="p-4 rounded-sm bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-center space-y-2 transition-colors group"
                  >
                    <Mail className="w-6 h-6 text-orange-500 mx-auto" />
                    <div className="font-game font-bold text-xs text-zinc-100">Direct Email</div>
                    <div className="text-[11px] font-mono text-zinc-400 truncate">{DEVELOPER_PROFILE.email}</div>
                  </a>

                  <a
                    href={DEVELOPER_PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-sm bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-center space-y-2 transition-colors group"
                  >
                    <Github className="w-6 h-6 text-zinc-200 mx-auto" />
                    <div className="font-game font-bold text-xs text-zinc-100">GitHub Profile</div>
                    <div className="text-[11px] font-mono text-zinc-400">@haroonbadshah</div>
                  </a>

                  <a
                    href={DEVELOPER_PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-sm bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-center space-y-2 transition-colors group"
                  >
                    <ExternalLink className="w-6 h-6 text-sky-400 mx-auto" />
                    <div className="font-game font-bold text-xs text-zinc-100">LinkedIn</div>
                    <div className="text-[11px] font-mono text-zinc-400">in/haroon-badshah</div>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-3 border-t border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-500">
            <span>HAROON BADSHAH // FULL STACK & AI PORTFOLIO</span>
            <button
              onClick={() => {
                soundEngine.playTerminalClick();
                onClose();
              }}
              className="text-orange-500 hover:underline font-semibold"
            >
              RETURN TO 3D GAMEPLAY [ESC]
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


export type LocationType = 'nexus_studio' | 'ai_lab' | 'project_tower' | 'infra_facility' | 'penthouse' | 'street';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI Agents' | 'Full Stack' | 'Distributed Systems' | 'Cloud Infra';
  role: string;
  year: string;
  metrics: string[];
  summary: string;
  architectureOverview: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  terminalLog?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  level: number; // 0 - 100
  skills: {
    name: string;
    level: number;
    experience: string;
    highlight: string;
  }[];
}

export interface TerminalData {
  id: string;
  title: string;
  locationName: string;
  type: LocationType;
  description: string;
  data: any;
}

export interface Mission {
  id: string;
  title: string;
  district: string;
  description: string;
  targetLocation: LocationType;
  coordinates: [number, number]; // [x, z]
  xp: number;
  completed: boolean;
}

export interface NPCData {
  id: string;
  name: string;
  role: string;
  location: string;
  avatarColor: string;
  dialogue: string[];
}

export interface StreamStats {
  resolution: string;
  fps: number;
  bitrateMbps: number;
  latencyMs: number;
  codec: string;
  packetLoss: number;
  signalingState: 'connected' | 'connecting' | 'fallback';
}

export type TimeOfDay = 'day' | 'golden' | 'night' | 'cyber';

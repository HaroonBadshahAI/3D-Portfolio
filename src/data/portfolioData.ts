import { ProjectCaseStudy, SkillCategory, Mission, NPCData } from '../types';

export const DEVELOPER_PROFILE = {
  name: 'Haroon Badshah',
  title: 'Senior Full Stack & AI Systems Developer',
  tagline: 'Architecting Intelligent Multi-Agent Workflows, High-Throughput Distributed Backends & Modern Web Applications',
  location: 'London, UK / Remote Worldwide',
  email: 'anas.dev9294@gmail.com',
  github: 'https://github.com/haroonbadshah',
  linkedin: 'https://linkedin.com/in/haroon-badshah',
  xTwitter: 'https://x.com/haroon_ai_dev',
  experienceYears: '6+ Years',
  projectsDelivered: '42+ Production Apps',
  codePushed: '1.2M+ Lines',
  availability: 'Available for Select Senior/Lead Contracts & Full-Time Roles',
  summary: 'Haroon Badshah is a full-stack engineer and AI specialist with deep expertise in autonomous AI agents, Model Context Protocol (MCP), production RAG pipelines, distributed Node/TypeScript/Go backends, and responsive React/Next.js client applications. Passionate about real-time interactive systems, high-concurrency cloud architectures, and game-level user experiences.',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'fullstack',
    name: 'Full Stack & Web Engineering',
    description: 'Modern frontend ecosystems, real-time client-server synchronization, and reactive component hierarchies.',
    level: 96,
    skills: [
      { name: 'TypeScript & JavaScript', level: 98, experience: '6+ yrs', highlight: 'Strict typing, AST transformations, high-performance runtime optimization' },
      { name: 'React 19 & Next.js 15', level: 95, experience: '5+ yrs', highlight: 'Server Components, SSR, Streaming Hydration, Concurrent Mode' },
      { name: 'Node.js & Express / Fastify', level: 94, experience: '6+ yrs', highlight: 'Event loops, cluster mode, streaming I/O, WebSockets, gRPC' },
      { name: 'Tailwind CSS & Design Systems', level: 96, experience: '4+ yrs', highlight: 'PBR UI aesthetics, micro-interactions, responsive design tokens' },
      { name: 'PostgreSQL & Drizzle / Prisma', level: 92, experience: '5+ yrs', highlight: 'Query indexing, partitioning, CTEs, connection pooling, ACID reliability' },
      { name: 'GraphQL & RESTful APIs', level: 90, experience: '5+ yrs', highlight: 'Schema stitching, Apollo Server, DataLoader batching, OpenAPI 3.1' }
    ]
  },
  {
    id: 'ai_agents',
    name: 'AI Engineering, RAG & Agents',
    description: 'Autonomous multi-agent swarms, Model Context Protocol (MCP) tool integration, vector embeddings & reasoning architectures.',
    level: 94,
    skills: [
      { name: 'LLM Multi-Agent Orchestration', level: 96, experience: '3+ yrs', highlight: 'LangGraph, CrewAI, AutoGen, self-correcting planning loops, tool execution' },
      { name: 'Model Context Protocol (MCP)', level: 95, experience: '2+ yrs', highlight: 'Custom MCP server architecture, stdio/SSE transports, structured context routing' },
      { name: 'Advanced RAG & Vector Search', level: 93, experience: '3+ yrs', highlight: 'Hybrid dense/sparse search (BM25 + Cohere Rerank), recursive chunking, Pinecone/Qdrant' },
      { name: 'Gemini, OpenAI & Claude APIs', level: 96, experience: '3+ yrs', highlight: 'Function calling, structured JSON outputs, prompt caching, token cost minimization' },
      { name: 'Local Models & Fine-Tuning', level: 88, experience: '2+ yrs', highlight: 'Ollama, vLLM, LoRA/QLoRA parameter-efficient fine-tuning, quantization' },
      { name: 'Evaluation & Guardrails', level: 90, experience: '2+ yrs', highlight: 'Ragas, prompt injection mitigation, Hallucination detection, semantic caching' }
    ]
  },
  {
    id: 'cloud_infra',
    name: 'Cloud, DevOps & Distributed Systems',
    description: 'Zero-downtime deployments, microservice meshes, telemetry observability and container fleet management.',
    level: 91,
    skills: [
      { name: 'Docker & Containerization', level: 95, experience: '5+ yrs', highlight: 'Multi-stage builds, Alpine/Distroless images, minimal attack surfaces' },
      { name: 'Kubernetes & Helm', level: 88, experience: '3+ yrs', highlight: 'Ingress routing, HPA auto-scaling, stateful sets, health probes' },
      { name: 'AWS & Cloudflare Ecosystem', level: 92, experience: '5+ yrs', highlight: 'ECS, Lambda, S3, CloudFront, Workers KV, Durable Objects, WAF' },
      { name: 'CI/CD Pipelines (GitHub Actions)', level: 94, experience: '5+ yrs', highlight: 'Automated test matrices, preview environments, semantic versioning' },
      { name: 'Redis, Kafka & Message Queues', level: 89, experience: '4+ yrs', highlight: 'BullMQ, pub/sub event buses, distributed locks, stream consumers' },
      { name: 'Observability & Monitoring', level: 90, experience: '4+ yrs', highlight: 'Prometheus, Grafana, OpenTelemetry, structured logging, distributed tracing' }
    ]
  }
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'aegis_ai',
    title: 'Aegis: Autonomous Agent Orchestrator',
    subtitle: 'Production Multi-Agent Workflow Engine with MCP Protocol & Real-Time Telemetry',
    category: 'AI Agents',
    role: 'Lead AI & Systems Architect',
    year: '2025 - 2026',
    metrics: [
      '3.8x faster complex task resolution',
      '99.4% tool execution accuracy',
      'Over 14,000 automated workflow runs/day'
    ],
    summary: 'An enterprise-grade autonomous agent runtime that plans, executes, and self-corrects multi-step software engineering and research workflows. Leverages Model Context Protocol (MCP) to seamlessly communicate with IDEs, databases, GitHub, and cloud terminals.',
    architectureOverview: 'Built with TypeScript, Node.js cluster, React 19 flow visualization canvas, LangGraph state machines, Qdrant vector memory, and WebSocket streaming execution logs.',
    techStack: ['TypeScript', 'Model Context Protocol (MCP)', 'LangGraph', 'Next.js 15', 'Qdrant Vector DB', 'Docker', 'WebSockets', 'Tailwind CSS'],
    features: [
      'Self-healing plan recovery when tool executions fail or return schema mismatches',
      'Dynamic MCP tool discovery and sandbox command execution in isolated Docker containers',
      'Real-time DAG visualization showing active agent reasoning nodes, token consumption, and latency',
      'Long-term semantic memory with vector recency decay and episodic history replay'
    ],
    githubUrl: 'https://github.com/haroonbadshah/aegis-agent-runtime',
    liveUrl: 'https://aegis-agents.demo.local',
    terminalLog: [
      '>> [AEGIS_INIT] Initializing multi-agent supervisor orchestrator...',
      '>> [MCP_DISCOVERY] 14 MCP Tool Servers loaded: [GitTool, PostgresTool, BrowserTool, FileIO]',
      '>> [PLANNER_AGENT] Generated 4-stage execution DAG for task: "Refactor Auth Service to OAuth2"',
      '>> [EXECUTOR] Step 1 complete in 420ms (Code AST verified)',
      '>> [TELEMETRY] Memory footprint: 184MB | Active Agents: 6 | Status: NOMINAL'
    ]
  },
  {
    id: 'omniflow_erp',
    title: 'OmniFlow: Distributed Enterprise ERP',
    subtitle: 'High-Throughput Financial & Supply Chain Suite with Real-Time Collaborative Canvas',
    category: 'Full Stack',
    role: 'Principal Full Stack Engineer',
    year: '2024 - 2025',
    metrics: [
      '50,000+ Daily Active Users',
      '< 45ms P99 latency on transactional queries',
      '$18M+ monthly transactional volume processed'
    ],
    summary: 'A mission-critical enterprise resource planning system serving global logistics operations. Features real-time multi-user document collaboration, live ledger reconciliation, and AI-assisted invoice parsing.',
    architectureOverview: 'Event-driven microservices architecture using Go and Node.js with PostgreSQL read-replicas, Redis caching layer, Kafka event bus, and a responsive Next.js frontend with optimistic UI updates.',
    techStack: ['Next.js', 'React', 'Go', 'Node.js', 'PostgreSQL', 'Redis Cluster', 'Kafka', 'Tailwind CSS', 'Docker'],
    features: [
      'Conflict-free Replicated Data Types (CRDT) for concurrent spreadsheet and report editing',
      'Double-entry accounting engine with strict cryptographic audit trails and idempotency keys',
      'Interactive financial dashboard with real-time streaming analytics and custom formula engine',
      'Role-based access control (RBAC) with granular tenant isolation and SSO integration'
    ],
    githubUrl: 'https://github.com/haroonbadshah/omniflow-enterprise-erp',
    liveUrl: 'https://omniflow-erp.demo.local',
    terminalLog: [
      '>> [OMNIFLOW_CORE] Booting ledger reconciliation worker pool (8 shards)...',
      '>> [DB_CLUSTER] Connected to PostgreSQL Primary (Read/Write) + 3 Read Replicas',
      '>> [REDIS_CACHE] Hit ratio: 94.8% | Peak throughput: 12,400 req/sec',
      '>> [HEALTHCHECK] All 24 microservices responding with <2ms ping. Ready.'
    ]
  },
  {
    id: 'neuroquery_rag',
    title: 'NeuroQuery: Hybrid RAG & Vector Engine',
    subtitle: 'Sub-50ms Enterprise Knowledge Retrieval with Cross-Encoder Reranking & Semantic Filtering',
    category: 'AI Agents',
    role: 'AI & Backend Engineer',
    year: '2024',
    metrics: [
      '38ms Average Query Latency across 2.5M docs',
      '42% reduction in hallucination rates',
      '89.2% MRR@10 benchmark accuracy'
    ],
    summary: 'A lightning-fast retrieval engine designed for indexing millions of technical manuals, legal filings, and codebases. Utilizes dense vector embeddings paired with sparse BM25 token matches, normalized by Cohere cross-encoder rerankers.',
    architectureOverview: 'FastAPI / Python core with Rust tokenizers, Pinecone vector index, Redis semantic cache, and Next.js query playground with live context highlighting.',
    techStack: ['Python', 'FastAPI', 'Rust', 'Pinecone', 'Cohere Rerank', 'Redis', 'TypeScript', 'Next.js'],
    features: [
      'Context-aware sliding window chunking preserving code syntax and markdown table headers',
      'Semantic deduplication cache reducing embedding inference costs by 64%',
      'Multi-hop question answering with automatic query decomposition and source citation attribution',
      'Strict metadata filtering by tenant, department, and clearance level'
    ],
    githubUrl: 'https://github.com/haroonbadshah/neuroquery-rag-engine',
    liveUrl: 'https://neuroquery.demo.local',
    terminalLog: [
      '>> [VECTOR_INDEX] Loaded 2,500,000 embeddings in Pinecone Serverless Index (dim=1536)',
      '>> [RERANKER_INIT] Cross-encoder model warm-up completed in 1.1s',
      '>> [BENCHMARK] Test query: "Distributed consensus edge case in Raft replication"',
      '>> [RESULT] Retrieved top 5 chunks in 34ms | Cosine similarity: 0.941'
    ]
  },
  {
    id: 'hyperscale_cloud',
    title: 'HyperScale: Zero-Downtime Cloud Fleet',
    subtitle: 'Autonomous Kubernetes Auto-Scaler with Predictive Traffic Shifting & Cost Optimizer',
    category: 'Cloud Infra',
    role: 'DevOps & Systems Engineer',
    year: '2023 - 2024',
    metrics: [
      '44% Cloud infrastructure cost reduction',
      '99.999% uptime during Black Friday traffic spike',
      'Automatic pod scale-up in < 3.2 seconds'
    ],
    summary: 'An autonomous cloud orchestration controller that analyzes real-time application metrics to predict traffic spikes and pre-emptively scale Kubernetes clusters while maximizing spot instance utilization.',
    architectureOverview: 'Custom Kubernetes Operator written in Go, telemetry collector with Prometheus & Thanos, Terraform infrastructure as code on AWS EKS and Cloudflare load balancing.',
    techStack: ['Kubernetes', 'Go (K8s Operator)', 'AWS EKS', 'Terraform', 'Prometheus', 'Grafana', 'Cloudflare', 'Helm'],
    features: [
      'Predictive ARIMA & Machine Learning traffic trend forecasting for proactive node provisioning',
      'Spot instance interruption handler with automatic graceful pod drain and failover',
      'Multi-region latency-based global traffic steering with Cloudflare Argo Tunneling',
      'Unified GitOps pipeline deploying via ArgoCD with automated canary rollbacks'
    ],
    githubUrl: 'https://github.com/haroonbadshah/hyperscale-cloud-fleet',
    liveUrl: 'https://hyperscale-fleet.demo.local',
    terminalLog: [
      '>> [K8S_OPERATOR] Reconciling 140 pods across 3 AWS Availability Zones...',
      '>> [TRAFFIC_PREDICTOR] Inbound request surge detected (+320% in EMEA region)',
      '>> [AUTO_SCALE] Provisioning 8 Spot EC2 nodes; Pod count scaled from 40 -> 120 in 2.8s',
      '>> [COST_METRIC] Spot savings rate: $4,280/mo | Cluster health: 100% GREEN'
    ]
  }
];

export const DISTRICT_MISSIONS: Mission[] = [
  {
    id: 'm1_nexus',
    title: 'Mission 1: Enter Nexus Studios',
    district: 'Silicon Alley (East)',
    description: 'Walk into the Nexus Development Studio on the ground floor to inspect Haroon\'s Full Stack architecture and engineering stack.',
    targetLocation: 'nexus_studio',
    coordinates: [18, -12],
    xp: 250,
    completed: false
  },
  {
    id: 'm2_ai_lab',
    title: 'Mission 2: Infiltrate CyberCore AI Lab',
    district: 'Tech Corridor (North)',
    description: 'Head over to CyberCore AI Lab, interact with the Neural Agent Workbench and explore MCP / RAG pipelines.',
    targetLocation: 'ai_lab',
    coordinates: [-22, -14],
    xp: 350,
    completed: false
  },
  {
    id: 'm3_projects',
    title: 'Mission 3: Vanguard Project Case Studies',
    district: 'Central Plaza',
    description: 'Explore the Vanguard Project Tower lobby and examine 4 deep-dive production project case studies with real metrics.',
    targetLocation: 'project_tower',
    coordinates: [0, 8],
    xp: 400,
    completed: false
  },
  {
    id: 'm4_infra',
    title: 'Mission 4: Titan Datacenter & Cloud Matrix',
    district: 'Industrial Bay (West)',
    description: 'Access the Titan Infrastructure Facility, check the blinking server racks, Kubernetes cluster and CI/CD pipelines.',
    targetLocation: 'infra_facility',
    coordinates: [-20, 24],
    xp: 300,
    completed: false
  },
  {
    id: 'm5_penthouse',
    title: 'Mission 5: Ascend to Skyline Penthouse',
    district: 'Vanguard Tower Roof',
    description: 'Take the high-speed glass elevator to the 12th Floor Executive Penthouse to access the Contact & Hire Terminal.',
    targetLocation: 'penthouse',
    coordinates: [0, 8],
    xp: 500,
    completed: false
  }
];

export const DISTRICT_NPCS: NPCData[] = [
  {
    id: 'npc_sarah',
    name: 'Sarah Lin',
    role: 'Lead Architect @ Nexus',
    location: 'Near Nexus Studio Entrance',
    avatarColor: '#38bdf8',
    dialogue: [
      "Hey! Welcome to the district. Haroon's studio is right inside that glass entrance.",
      "Haroon's TypeScript and React architecture here is top-tier — super clean, modular, and blazing fast.",
      "Feel free to step inside and access the workstation terminal on the desk to see the complete tech breakdown!"
    ]
  },
  {
    id: 'npc_marcus',
    name: 'Dr. Marcus Vance',
    role: 'AI Research Scientist',
    location: 'CyberCore Plaza',
    avatarColor: '#a855f7',
    dialogue: [
      "Welcome to CyberCore AI Labs! We run cutting-edge multi-agent swarms and MCP tools here.",
      "Haroon built our RAG evaluation matrix and real-time LLM telemetry pipeline.",
      "Check out the Neural Terminal inside to see how autonomous agent swarms make decisions in real time."
    ]
  },
  {
    id: 'npc_elena',
    name: 'Elena Rostova',
    role: 'Cloud Reliability Officer',
    location: 'Titan Datacenter Walkway',
    avatarColor: '#10b981',
    dialogue: [
      "Titan Datacenter operates 24/7 with zero downtime.",
      "Haroon designed our Kubernetes auto-recovery controllers and Cloudflare edge caching.",
      "Step into the server room — the blue LED racks and telemetry monitors are all live."
    ]
  },
  {
    id: 'npc_receptionist',
    name: 'Maya Chen',
    role: 'Vanguard Tower Concierge',
    location: 'Vanguard Lobby',
    avatarColor: '#f59e0b',
    dialogue: [
      "Welcome to Vanguard Tower! The project exhibition is in this main lobby.",
      "To visit Haroon's Executive Penthouse and send a direct hiring proposal, step into the glass elevator behind me and press Floor 12.",
      "Enjoy your tour of the district!"
    ]
  }
];

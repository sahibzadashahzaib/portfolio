/**
 * Portfolio Domain Data — Sahibzada M. Shahzaib (AI Engineer)
 * Centralized data layer so components & widgets stay cleanly decoupled from content.
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Sahibzada M. Shahzaib',
    shortName: 'Shahzaib',
    initials: 'SMS',
    role: 'AI Engineer',
    tagline:
      'Designing production LLM systems, multi-agent workflows, and scalable ML pipelines that turn frontier research into reliable products.',
    availability: 'Available for AI Engineering & Consulting',
    location: 'Remote / Worldwide',
    email: 'shahzaib.ai.engineer@gmail.com',
    responseTime: 'Typically replies within 24 hours',
    socials: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
    },
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ],

  heroMetrics: [
    { value: '18+', label: 'Production AI Systems Shipped' },
    { value: '42%', label: 'Avg. Latency & Cost Reduction' },
    { value: '99.4%', label: 'Evaluated RAG Groundedness' },
  ],

  heroPipeline: [
    {
      step: '01',
      title: 'Hybrid Ingestion & Chunking',
      sub: 'Semantic splitters + metadata graph',
      status: '12ms p95',
    },
    {
      step: '02',
      title: 'Vector + BM25 Reranking',
      sub: 'Qdrant + Cross-Encoder fusion',
      status: '0.94 Recall@5',
    },
    {
      step: '03',
      title: 'Stateful Agent Orchestration',
      sub: 'Tool-calling with deterministic guardrails',
      status: 'Zero-leakage',
    },
    {
      step: '04',
      title: 'Automated Eval & Observability',
      sub: 'LLM-as-Judge + latency telemetry',
      status: 'CI/CD Gated',
    },
  ],

  about: {
    eyebrow: 'About Me',
    title: 'Engineering intelligence that survives production reality.',
    subtitle:
      'Bridging applied ML research, human-centered product design, and battle-tested backend infrastructure.',
    paragraphs: [
      'I am Sahibzada M. Shahzaib, an AI Engineer focused on taking machine learning and generative AI systems from fragile notebooks to observable, low-latency production services.',
      'My work spans Retrieval-Augmented Generation (RAG), autonomous multi-agent orchestration, fine-tuning open-weight language models, and real-time computer vision. Every architecture I build prioritizes measurable evaluation, predictable cost, and intuitive human-in-the-loop UX.',
      'Whether collaborating with early-stage founders on an AI-native MVP or modernizing enterprise knowledge workflows, I ship clean, modular systems with clear documentation and reproducible benchmarks.',
    ],
    pillars: [
      {
        icon: 'shield',
        title: 'Evaluation-First Engineering',
        desc: 'Every prompt, retriever, and fine-tune is backed by automated golden datasets, faithfulness metrics, and regression gates.',
      },
      {
        icon: 'cpu',
        title: 'Latency & Cost Optimization',
        desc: 'Quantization (AWQ/GGUF), semantic caching, and smart model routing cut inference spend without sacrificing accuracy.',
      },
      {
        icon: 'layers',
        title: 'Human-Centered AI UX',
        desc: 'Streaming states, verifiable citations, confidence indicators, and graceful fallbacks keep users confidently in control.',
      },
    ],
  },

  skills: [
    {
      id: 'llm-genai',
      title: 'LLM Systems & Generative AI',
      level: 'Expert',
      proficiency: 96,
      icon: 'sparkles',
      description:
        'Architecting grounded RAG pipelines, structured tool-use, agentic graphs, and domain-adapted model fine-tuning.',
      tags: ['LangGraph', 'LlamaIndex', 'LoRA / QLoRA', 'OpenAI / Anthropic', 'Prompt Evals'],
    },
    {
      id: 'dl-cv',
      title: 'Deep Learning & Computer Vision',
      level: 'Advanced',
      proficiency: 90,
      icon: 'brain',
      description:
        'Training and optimizing transformer, embedding, and vision detection models for real-time edge and cloud inference.',
      tags: ['PyTorch', 'Hugging Face', 'YOLOv8 / ViT', 'ONNX Runtime', 'TensorRT'],
    },
    {
      id: 'data-rag',
      title: 'Retrieval & Data Pipelines',
      level: 'Expert',
      proficiency: 93,
      icon: 'database',
      description:
        'Designing hybrid semantic + lexical search indexes, document parsing pipelines, and high-throughput feature stores.',
      tags: ['Qdrant', 'pgvector', 'Pinecone', 'Hybrid BM25', 'Apache Airflow'],
    },
    {
      id: 'mlops-sys',
      title: 'MLOps & Production Backend',
      level: 'Advanced',
      proficiency: 91,
      icon: 'server',
      description:
        'Serving scalable GPU inference microservices with streaming APIs, observability tracing, and CI/CD model evaluation.',
      tags: ['FastAPI', 'vLLM', 'Docker & K8s', 'Langfuse', 'GitHub Actions'],
    },
  ],

  projectCategories: ['All', 'LLM & RAG', 'AI Agents', 'Computer Vision', 'MLOps'],

  projects: [
    {
      id: 'nexus-rag',
      title: 'NexusRAG Enterprise Knowledge Engine',
      category: 'LLM & RAG',
      year: '2026',
      metric: '99.4% citation accuracy • -48% p95 latency',
      summary:
        'Hybrid vector + BM25 retrieval engine with cross-encoder reranking and sentence-level source attribution across 1.2M technical documents.',
      stack: ['Python', 'FastAPI', 'Qdrant', 'BGE-Reranker', 'Langfuse'],
      problem:
        'Support and engineering teams struggled with hallucinated answers and slow keyword search across fragmented PDFs, Confluence pages, and API specs.',
      architecture: [
        'Layout-aware document parser preserving tables, code blocks, and hierarchical headings.',
        'Two-stage retrieval combining dense embeddings + BM25 sparse vectors with Reciprocal Rank Fusion.',
        'Automated RAGAS & LLM-as-Judge CI suite blocking prompt regressions before deployment.',
      ],
      impact: [
        'Reduced internal ticket resolution time by 37% across 400+ daily active engineers.',
        'Achieved 99.4% verified citation groundedness with zero unattributed claims.',
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com',
    },
    {
      id: 'autoorchestrator',
      title: 'Sentinel Multi-Agent Triage Copilot',
      category: 'AI Agents',
      year: '2026',
      metric: '3.4x faster incident root-cause analysis',
      summary:
        'Stateful LangGraph agent swarm that correlates logs, traces, and recent deploys with deterministic human-approval checkpoints.',
      stack: ['LangGraph', 'TypeScript', 'Python', 'Redis', 'OpenTelemetry'],
      problem:
        'On-call engineers spent 40+ minutes manually querying logs, metrics, and git history during high-severity production incidents.',
      architecture: [
        'Supervisor-worker graph separating Log Analyst, Trace Inspector, and Runbook Verifier agents.',
        'Strict JSON-schema tool contracts with read-only sandbox guarantees and human-in-the-loop signoff.',
        'Streaming step-by-step status UI exposing live reasoning, tool outputs, and confidence scores.',
      ],
      impact: [
        'Cut mean-time-to-diagnose (MTTD) from 42 minutes to under 12 minutes.',
        'Adopted as primary triage companion with 91% engineer trust rating.',
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com',
    },
    {
      id: 'visionguard',
      title: 'VisionGuard Edge Defect Inspector',
      category: 'Computer Vision',
      year: '2025',
      metric: '64 FPS on Jetson Orin • 98.7% mAP@50',
      summary:
        'Quantized real-time surface anomaly detection pipeline running on factory edge hardware with active-learning drift alerts.',
      stack: ['PyTorch', 'YOLOv8', 'TensorRT', 'ONNX', 'OpenCV'],
      problem:
        'Manual visual quality inspection missed micro-fractures on high-speed assembly lines and lacked traceable defect analytics.',
      architecture: [
        'Trained custom multi-scale detector augmented with synthetic defect generation.',
        'Exported FP16/INT8 TensorRT engines achieving sub-16ms frame latency at 1080p.',
        'Automated uncertainty sampling sends edge cases to human labelers for continuous retraining.',
      ],
      impact: [
        'Increased defect capture rate to 98.7% while eliminating false-stoppage bottlenecks.',
        'Reduced scrap waste by an estimated 29% in the first quarter of deployment.',
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com',
    },
    {
      id: 'finetune-studio',
      title: 'DomainLLM QLoRA Serving Stack',
      category: 'MLOps',
      year: '2025',
      metric: '62% lower inference cost vs. frontier APIs',
      summary:
        'End-to-end fine-tuning and vLLM multi-LoRA serving platform adapting Llama-3 8B for structured legal & financial extraction.',
      stack: ['vLLM', 'PyTorch', 'PEFT / QLoRA', 'Docker', 'Prometheus'],
      problem:
        'General-purpose cloud LLM APIs exceeded latency budgets and raised data-residency concerns for sensitive contract parsing.',
      architecture: [
        'Curated 45k synthetic + expert-verified instruction pairs with strict schema validation.',
        'Served multiple domain LoRA adapters concurrently on a single A10G node via vLLM.',
        'Continuous throughput, TTFT, and GPU utilization dashboards with autoscaling triggers.',
      ],
      impact: [
        'Matched GPT-4o accuracy on domain extraction benchmarks at 38% of the cost.',
        'Kept 100% of sensitive documents inside private VPC infrastructure.',
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com',
    },
    {
      id: 'voice-concierge',
      title: 'PulseFlow Streaming Voice AI Agent',
      category: 'AI Agents',
      year: '2025',
      metric: '< 480ms voice-to-voice turn latency',
      summary:
        'Low-latency conversational voice agent combining streaming ASR, semantic turn detection, and function-calling booking workflows.',
      stack: ['WebRTC', 'Whisper', 'FastAPI', 'Redis', 'Silero VAD'],
      problem:
        'Traditional IVR trees frustrated callers, while naive LLM voice wrappers suffered awkward 2-second pauses and mid-sentence interruptions.',
      architecture: [
        'Parallelized streaming speech recognition, speculative intent prefetching, and chunked TTS.',
        'Barge-in cancellation handler allowing natural human interruption recovery.',
        'Deterministic slot-confirmation prompts preventing booking and calendar errors.',
      ],
      impact: [
        'Resolved 74% of routine scheduling calls end-to-end without human escalation.',
        'Improved caller CSAT score by +28 points over legacy phone menus.',
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com',
    },
    {
      id: 'evalops-gate',
      title: 'EvalOps Automated LLM Regression Gate',
      category: 'MLOps',
      year: '2024',
      metric: '100% PR coverage • 400+ eval assertions',
      summary:
        'Lightweight CI/CD evaluation harness testing prompt templates, retrieval recall, latency budgets, and PII safety before merge.',
      stack: ['Python', 'Pytest', 'GitHub Actions', 'OpenTelemetry', 'SQLite'],
      problem:
        'Silent prompt tweaks regularly broke downstream JSON parsers or degraded retrieval quality without any pre-merge visibility.',
      architecture: [
        'Deterministic fixture replay paired with semantic similarity and judge-model scoring.',
        'PR summary bot reporting delta metrics across groundedness, cost, and p95 latency.',
        'Zero-config CLI runner for local developer experimentation prior to pushing.',
      ],
      impact: [
        'Eliminated production prompt-regression incidents across 4 engineering squads.',
        'Cut evaluation cycle time from 2 days of manual QA to 4 minutes in CI.',
      ],
      liveUrl: '#contact',
      repoUrl: 'https://github.com',
    },
  ],

  experience: [
    {
      role: 'Senior AI Engineer',
      company: 'Aetheris Intelligence Labs',
      period: '2025 — Present',
      summary:
        'Lead architect for enterprise RAG platforms, multi-agent copilots, and GPU inference infrastructure serving 150k+ monthly active users.',
      bullets: [
        'Architected hybrid search & cross-encoder reranking pipelines improving answer faithfulness from 81% to 99.4%.',
        'Cut LLM inference expenditure by 42% using semantic caching, speculative routing, and quantized vLLM deployments.',
        'Established organization-wide LLM evaluation standards and human-in-the-loop UX patterns.',
      ],
      stack: ['LangGraph', 'vLLM', 'Qdrant', 'FastAPI', 'Kubernetes'],
    },
    {
      role: 'Machine Learning Engineer',
      company: 'Vanguard Vision Systems',
      period: '2023 — 2025',
      summary:
        'Designed and shipped real-time computer vision and multimodal document extraction pipelines for industrial and logistics clients.',
      bullets: [
        'Built TensorRT-accelerated YOLOv8 inspection pipelines running at 64 FPS on edge Jetson hardware.',
        'Automated active-learning data curation loops, reducing manual labeling effort by 55%.',
        'Partnered with product designers to surface model confidence scores and intuitive override controls.',
      ],
      stack: ['PyTorch', 'TensorRT', 'ONNX', 'Airflow', 'Docker'],
    },
    {
      role: 'Applied AI Developer',
      company: 'NovaStack Digital',
      period: '2021 — 2023',
      summary:
        'Engineered NLP classification, semantic search, and conversational assistant features integrated into SaaS web applications.',
      bullets: [
        'Fine-tuned transformer encoders for multilingual support ticket routing with 94% F1 accuracy.',
        'Built streaming API gateways and frontend feedback loops enabling continuous RLHF data collection.',
        'Collaborated across agile squads to ship accessible, responsive AI product interfaces.',
      ],
      stack: ['Hugging Face', 'Python', 'PostgreSQL', 'pgvector', 'JavaScript'],
    },
  ],

  services: [
    {
      id: 'rag-systems',
      icon: 'database',
      title: 'Custom RAG & Knowledge AI',
      description:
        'Turn scattered PDFs, databases, and internal docs into an accurate, citation-backed conversational assistant.',
      deliverables: [
        'Hybrid vector + keyword retrieval architecture',
        'Document parsing & semantic chunking pipeline',
        'Citation UI & automated evaluation suite',
      ],
      timeline: '3–5 weeks',
      topicValue: 'LLM / RAG System',
    },
    {
      id: 'ai-agents',
      icon: 'sparkles',
      title: 'Multi-Agent Workflow Automation',
      description:
        'Design reliable tool-using AI agents with human-in-the-loop approvals, guardrails, and full audit logs.',
      deliverables: [
        'Stateful LangGraph / tool-calling orchestration',
        'Structured outputs & deterministic fallbacks',
        'Real-time streaming status & observability',
      ],
      timeline: '4–6 weeks',
      topicValue: 'AI Agent Workflow',
    },
    {
      id: 'mlops-finetune',
      icon: 'server',
      title: 'Model Fine-Tuning & MLOps',
      description:
        'Reduce API costs and boost domain accuracy by fine-tuning and self-hosting open-weight models in your VPC.',
      deliverables: [
        'Dataset curation & QLoRA fine-tuning',
        'Quantized vLLM / TensorRT serving setup',
        'Latency, cost & drift monitoring dashboards',
      ],
      timeline: '2–4 weeks',
      topicValue: 'Model Fine-Tuning & MLOps',
    },
  ],

  testimonials: [
    {
      quote:
        'Shahzaib transformed our noisy prototype into a citation-accurate RAG platform in four weeks. His insistence on automated evaluations saved us countless hours post-launch.',
      name: 'Dr. Tariq Mahmood',
      initials: 'TM',
      role: 'VP of Engineering, FinSight Analytics',
    },
    {
      quote:
        'Rarely do you find an AI engineer who thinks deeply about both GPU latency and end-user UX. The agent copilot he shipped cut our incident triage time by more than half.',
      name: 'Elena Rostova',
      initials: 'ER',
      role: 'Head of Platform, CloudScale Ops',
    },
    {
      quote:
        'Clear communication, clean modular code, and measurable results from day one. Shahzaib’s fine-tuned extraction pipeline cut our monthly inference bill by 60%.',
      name: 'Marcus Vance',
      initials: 'MV',
      role: 'CTO, LexiFlow Systems',
    },
  ],
};

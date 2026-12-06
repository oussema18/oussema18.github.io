import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    slug: 'openclm-integration',
    number: '10',
    organization: 'PROSTEP AG',
    category: 'SOFTWARE ENGINEERING',
    title: 'OpenCLM Integration Platform',
    description:
      'Developing Java Spring Boot web applications to exchange engineering project data through APIs and structured import/export workflows.',
    tags: ['Java', 'Spring Boot', 'REST APIs', 'JSP'],
  },
  {
    slug: 'jira-ai-classification',
    number: '09',
    organization: 'PROSTEP AG',
    category: 'APPLIED AI / SOFTWARE',
    title: 'AI-Assisted Jira Ticket Classification',
    description:
      'Integrating predictive AI services into Jira workflows to support automatic ticket attribute classification using issue descriptions.',
    tags: ['Java', 'Jira SDK', 'Machine Learning', 'APIs'],
  },
  {
    slug: 'project-canvas',
    number: '04',
    organization: 'MaibornWolff / TU Darmstadt',
    category: 'FULL-STACK DEVELOPMENT',
    title: 'Project Canvas',
    description:
      'A cross-platform desktop app for enhanced visualization and management of Jira projects, with Story Mapping, Backlog management, Epic views and Sprint planning in an intuitive interface that improves on Jira’s native views.',
    tags: ['TypeScript', 'React', 'Electron', 'Mantine UI', 'Vite', 'TanStack Query'],
    repository: 'https://github.com/MaibornWolff/ProjectCanvas',
  },
  {
    number: '11',
    slug: 'shortcut-learning-code',
    organization: 'TU Darmstadt',
    category: 'NLP / RESEARCH',
    title: 'Shortcut Learning in Code Summarization',
    description:
      'Investigating how neural code understanding models rely on comments, function names, and identifiers when generating code summaries.',
    tags: ['Python', 'CodeBERT', 'CodeT5', 'NLP'],
  },
  {
    number: '05',
    slug: 'deepfake-detection',
    organization: 'TU Darmstadt',
    category: 'MULTIMODAL AI',
    title: 'Temporal Deepfake Detection',
    description:
      'A weakly supervised pipeline that finds which segments of a video were manipulated: first reimplementing an unreleased audio-visual detection paper, then localizing fakes on LAV-DF with LipFD window scores and hysteresis thresholding.',
    tags: ['Python', 'PyTorch', 'LipFD', 'AdaFace', 'Whisper', 'LAV-DF'],
    repository: 'https://github.com/OliverGriess/Project-Lab-MAI-Alt',
  },
  {
    number: '06',
    slug: 'reinforcement-learning',
    organization: 'TU Darmstadt',
    category: 'REINFORCEMENT LEARNING',
    title: 'Symbolic Option Learning',
    description:
      'Extending interpretable logic RL agents with options, reusable skills that run over many steps, and designing the reward model used to train them on Atari Kangaroo.',
    tags: ['Python', 'PyTorch', 'Reinforcement Learning', 'Option-Critic', 'PPO'],
    repository: 'https://github.com/oussema18/Symbolic_Option_Learning',
  },
  {
    number: '07',
    slug: 'cataract-anomaly-detection',
    organization: 'TU Darmstadt',
    category: 'MEDICAL COMPUTER VISION',
    title: 'Cataract Surgery Anomaly Detection',
    description:
      'Detecting rare irregular lens rotation in cataract surgery videos with unsupervised anomaly detection, trained only on regular surgeries to learn temporal regularity.',
    tags: ['Python', 'PyTorch', 'Anomaly Detection', 'Medical Imaging', 'Video Analysis'],
  },
  {
    number: '08',
    slug: 'explainable-oring-classification',
    organization: 'Fraunhofer LBF / TU Darmstadt',
    category: 'EXPLAINABLE AI / RESEARCH',
    title: 'Explainable O-Ring Damage Classification',
    description:
      'My master’s thesis at Fraunhofer LBF: computer vision models that classify damage on industrial O-rings, with explainable AI showing which image regions drive each decision. Published as first author in KGK.',
    tags: ['Python', 'PyTorch', 'Computer Vision', 'XAI', 'Anomaly Detection'],
  },
  {
    number: '01',
    slug: 'data-quality-cockpit',
    organization: 'Merck',
    category: 'GENERATIVE AI / DATA ENGINEERING',
    title: 'AI-Powered Data Quality Cockpit',
    description:
      'A cockpit for 700+ data quality rules across 170 datasets and all 12 ERP systems, with generative AI turning natural-language requirements into controlled Python validation logic.',
    tags: ['Python', 'Generative AI', 'Data Engineering'],
  },
  {
    number: '03',
    slug: 'complaints-ai-agent',
    organization: 'Merck',
    category: 'AGENTIC AI / ANALYTICS',
    title: 'Complaints AI Agent',
    description:
      'A conversational AI agent in Palantir Foundry/AIP that supports quality complaint investigations by connecting complaints with their CAPAs, change controls and related records.',
    tags: ['Palantir Foundry', 'AIP', 'Data Modeling', 'Retrieval Evaluation'],
  },
  {
    number: '02',
    slug: 'mango-ai-agent',
    organization: 'Merck',
    category: 'AGENTIC AI / RAG',
    title: 'ManGo AI Agent',
    description:
      'A conversational AI agent in Palantir Foundry/AIP that helps employees find and understand controlled quality documents, combining SQL queries over document records with RAG over document contents.',
    tags: ['Palantir Foundry', 'AIP', 'RAG', 'SQL', 'Tool Calling'],
  },
  {
    number: '12',
    slug: 'user-review',
    organization: 'Merck',
    category: 'DATA / ACCESS GOVERNANCE',
    title: 'User Periodic Review Dashboard',
    description:
      'A dashboard that flags users who are missing required role trainings or permissions, so periodic access reviews start from a clear list of cases.',
    tags: ['Palantir Foundry', 'Data Pipelines', 'Dashboards'],
  },
]

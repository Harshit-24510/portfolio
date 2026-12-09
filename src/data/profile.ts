export type Project = {
  id: string
  title: string
  tagline: string
  date: string
  description: string
  highlights: string[]
  stack: string[]
  github: string
  demo?: string
  accent: string
  metrics: { label: string; value: string }[]
  emoji: string
}

export type Profile = {
  id: string
  name: string
  handle: string
  url: string
  stat: string
  sub: string
  color: string
  live?: boolean
}

export const PERSON = {
  name: 'Harshit Pareta',
  first: 'Harshit',
  last: 'Pareta',
  role: 'AI Engineer',
  company: 'NexusBuild AI',
  location: 'Kota, Rajasthan · IIIT Una',
  email: 'paretaharshit.work@gmail.com',
  phone: '+91-7737441146',
  photo: '/harshit.jpg',
  resume: '/Harshit_Pareta_Resume.pdf',
  resumeDrive:
    'https://drive.google.com/file/d/1ESDZtsR_TOWIMqdbX_Pl_uL7lRM8tDO_/view?usp=drive_link',
  resumeEmbed:
    'https://drive.google.com/file/d/1ESDZtsR_TOWIMqdbX_Pl_uL7lRM8tDO_/preview',
  github: 'https://github.com/Harshit-24510',
  linkedin: 'https://www.linkedin.com/in/harshit-pareta/',
  codechef: 'https://www.codechef.com/users/kingsman_63',
  leetcode: 'https://leetcode.com/u/Harshit_pareta_45_2004/',
  codeforces: 'https://codeforces.com/profile/harshp017',
  gfg: 'https://www.geeksforgeeks.org/profile/user_80r108gmmq2',
  handles: {
    github: 'Harshit-24510',
    linkedin: 'in/harshit-pareta',
    codechef: 'kingsman_63',
    leetcode: 'Harshit_pareta_45_2004',
    codeforces: 'harshp017',
    gfg: 'user_80r108gmmq2',
  },
  education: {
    degree: 'B.Tech — Computer Science & Engineering (Data Science)',
    institute: 'Indian Institute of Information Technology, Una',
    year: '2024 — Present',
  },
}

export const ROLES = [
  'AI Engineer @ NexusBuild AI',
  'LangGraph + MCP Agent Builder',
  '3★ CodeChef · 550+ Problems',
  'FastAPI · Docker · AWS',
  'Machine Learning & NLP',
]

export const STATS = [
  { label: 'Problems solved', value: 550, suffix: '+', hint: 'LeetCode · GFG · CodeChef · Codeforces' },
  { label: 'CodeChef rating', value: 3, suffix: '★', hint: '3-Star competitive programmer' },
  { label: 'Live AI apps', value: 3, suffix: '', hint: 'Deployed & publicly accessible' },
  { label: 'Public repos', value: 11, suffix: '', hint: 'On GitHub @Harshit-24510' },
]

export const PROJECTS: Project[] = [
  {
    id: 'langgraph',
    title: 'AI Chatbot — LangGraph + MCP',
    tagline: 'Stateful multi-agent engine with standardized tool calling',
    date: 'Oct 2026',
    emoji: '🧠',
    accent: 'from-orange-500 to-pink-500',
    description:
      'A cyclical multi-agent conversational engine built on LangGraph. It reasons in loops, decides when to call tools, and pulls context from external systems through the Model Context Protocol.',
    highlights: [
      'State-machine architecture: conditional tool execution, reasoning loops and session context persistence.',
      'MCP clients for standardized external tool calling, context retrieval and dynamic resource access.',
      'Pydantic schemas enforce rigid runtime validation on every agent tool payload — no schema drift.',
      'Streamlit UI with real-time token streaming and transparent inspection of agent reasoning steps.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'MCP', 'Pydantic', 'Streamlit'],
    github: 'https://github.com/Harshit-24510/langgraph-mcp-chatbot',
    demo: 'https://langgraph-mcp-chatbot-ixvkaqnrdksqlsm5iafmag.streamlit.app/',
    metrics: [
      { label: 'Architecture', value: 'Cyclic graph' },
      { label: 'Tooling', value: 'MCP stdio/HTTP' },
      { label: 'Validation', value: 'Pydantic v2' },
    ],
  },
  {
    id: 'jarvis',
    title: 'JARVIS — AI Virtual Assistant',
    tagline: 'Voice-driven desktop automation with OS-level hooks',
    date: 'Jun 2026',
    emoji: '🎙️',
    accent: 'from-cyan-400 to-blue-500',
    description:
      'A local-first voice assistant that listens, speaks back and controls the machine. Speech recognition drives conditional scripts that launch apps, trigger workflows and automate the boring stuff.',
    highlights: [
      'Offline voice interaction with SpeechRecognition + pyttsx3 speech synthesis.',
      'OS-level hooks and GUI automation through pyautogui for launching apps and driving the desktop.',
      'Conditional scripting engine chains sequential system triggers into repeatable workflows.',
      'Cut manual execution time for recurring desktop workflows by roughly 40%.',
    ],
    stack: ['Python', 'SpeechRecognition', 'pyttsx3', 'pyautogui', 'Streamlit'],
    github: 'https://github.com/Harshit-24510/AI-Powered-JARVIS',
    demo: 'https://ai-powered-jarvis-igjw99tgp82us6mq2ptjyn.streamlit.app/',
    metrics: [
      { label: 'Time saved', value: '~40%' },
      { label: 'Voice', value: 'Offline TTS/STT' },
      { label: 'Control', value: 'OS + GUI hooks' },
    ],
  },
  {
    id: 'movies',
    title: 'Movie Recommendation System',
    tagline: 'Hybrid filtering over 5,000+ titles in sub-200ms',
    date: 'Jun 2026',
    emoji: '🎬',
    accent: 'from-violet-500 to-fuchsia-500',
    description:
      'A recommendation engine combining content-based and collaborative filtering. Titles are embedded in a high-dimensional vector space and ranked by cosine similarity in real time.',
    highlights: [
      'Content-based + collaborative filtering blended into one ranking pipeline.',
      'CountVectorizer vector space with cosine similarity across 5,000+ movie titles.',
      'Interactive Streamlit dashboard serving live recommendations.',
      'Average recommendation query latency under 200 milliseconds.',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Streamlit'],
    github: 'https://github.com/Harshit-24510/movie-recommendation-system',
    demo: 'https://movie-recommendation-system-2sud3slgmr5r45ofc4mer2.streamlit.app/',
    metrics: [
      { label: 'Titles', value: '5,000+' },
      { label: 'Latency', value: '< 200ms' },
      { label: 'Similarity', value: 'Cosine' },
    ],
  },
]

export const SKILLS: Record<string, { items: { name: string; level: number }[] }> = {
  'AI / LLM': {
    items: [
      { name: 'LangGraph', level: 92 },
      { name: 'LangChain', level: 90 },
      { name: 'Model Context Protocol (MCP)', level: 86 },
      { name: 'Pydantic', level: 88 },
      { name: 'NLP (NLTK / spaCy)', level: 78 },
    ],
  },
  'ML & Data': {
    items: [
      { name: 'Scikit-Learn', level: 88 },
      { name: 'TensorFlow / Keras', level: 80 },
      { name: 'Pandas / NumPy', level: 92 },
      { name: 'Matplotlib / Seaborn', level: 85 },
      { name: 'R', level: 70 },
    ],
  },
  'Backend & Cloud': {
    items: [
      { name: 'FastAPI', level: 85 },
      { name: 'REST APIs', level: 88 },
      { name: 'Docker', level: 78 },
      { name: 'AWS', level: 72 },
      { name: 'SQL / MySQL', level: 82 },
    ],
  },
  Programming: {
    items: [
      { name: 'Python', level: 95 },
      { name: 'C++', level: 82 },
      { name: 'C', level: 78 },
      { name: 'DSA', level: 86 },
      { name: 'OOPs', level: 88 },
    ],
  },
  'Tools & Core CS': {
    items: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Jupyter / Colab', level: 92 },
      { name: 'Postman', level: 80 },
      { name: 'OS / DBMS', level: 78 },
      { name: 'VS Code', level: 95 },
    ],
  },
}

export const SKILL_MARQUEE = [
  'Python', 'LangGraph', 'LangChain', 'MCP', 'Pydantic', 'FastAPI', 'Docker', 'AWS',
  'TensorFlow', 'Keras', 'Scikit-Learn', 'Pandas', 'NumPy', 'NLTK', 'spaCy', 'C++', 'C',
  'SQL', 'Streamlit', 'REST APIs', 'Git', 'DSA', 'OOPS', 'DBMS',
]

export const PROFILES: Profile[] = [
  {
    id: 'codechef',
    name: 'CodeChef',
    handle: 'kingsman_63',
    url: 'https://www.codechef.com/users/kingsman_63',
    stat: '3★',
    sub: '3-Star rated competitive programmer',
    color: '#f59e0b',
    live: true,
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'Harshit_pareta_45_2004',
    url: 'https://leetcode.com/u/Harshit_pareta_45_2004/',
    stat: 'DSA',
    sub: 'Problem solving & contests',
    color: '#f97316',
    live: true,
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: 'harshp017',
    url: 'https://codeforces.com/profile/harshp017',
    stat: 'CF',
    sub: 'Rated contests & submissions',
    color: '#ef4444',
    live: true,
  },
  {
    id: 'gfg',
    name: 'GeeksforGeeks',
    handle: 'user_80r108gmmq2',
    url: 'https://www.geeksforgeeks.org/profile/user_80r108gmmq2',
    stat: 'GFG',
    sub: 'Data structures & algorithms practice',
    color: '#22c55e',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'Harshit-24510',
    url: 'https://github.com/Harshit-24510',
    stat: '11',
    sub: 'Public repositories',
    color: '#a855f7',
    live: true,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/harshit-pareta',
    url: 'https://www.linkedin.com/in/harshit-pareta/',
    stat: 'in',
    sub: 'Professional network & updates',
    color: '#38bdf8',
  },
]

export const EXPERIENCE = [
  {
    role: 'AI Engineer',
    company: 'NexusBuild AI',
    period: 'Present',
    type: 'Full-time',
    current: true,
    summary:
      'Building production AI systems — agentic workflows, tool-using LLM pipelines and the APIs that ship them.',
    bullets: [
      'Design and ship LLM agents with LangGraph + LangChain: stateful reasoning loops, conditional tool execution and persistent session context.',
      'Integrate Model Context Protocol (MCP) servers so agents can reach external tools, data sources and system resources through one standard interface.',
      'Serve models and agents behind FastAPI REST services with Pydantic-validated payloads, containerised with Docker and deployed on AWS.',
      'Build retrieval and NLP pipelines (RAG, embeddings, NLTK/spaCy) with evaluation loops so answers stay grounded and fast.',
    ],
    tags: ['LangGraph', 'LangChain', 'MCP', 'FastAPI', 'Docker', 'AWS', 'RAG'],
  },
]

export const LEADERSHIP = [
  {
    role: 'Public Relations (PR) Head',
    org: 'Entrepreneurship & Incubation Cell (EIC), IIIT Una',
    period: '2025 — Present',
    detail: 'Leading PR strategy, outreach and communications for the institute’s entrepreneurship cell.',
  },
  {
    role: 'Core Organizing Member',
    org: 'E-Summit 2025, IIIT Una',
    period: '2025',
    detail: 'Core team for the flagship entrepreneurship summit — sponsors, speakers and on-ground execution.',
  },
  {
    role: 'Hackathon Organizing Team',
    org: 'Meraki, IIIT Una',
    period: '2025',
    detail: 'Organised hackathon operations, participant experience and judging logistics.',
  },
  {
    role: 'Active Member',
    org: 'FORCE · EUNOIA · Sargam, IIIT Una',
    period: '2025 — Present',
    detail: 'Active across the institute’s technical, literary and cultural clubs.',
  },
]

export const ACHIEVEMENTS = [
  {
    title: '550+ problems solved',
    detail: 'Across LeetCode, GeeksforGeeks, CodeChef and Codeforces — consistent daily practice.',
    badge: 'DSA',
  },
  {
    title: '3-Star on CodeChef',
    detail: 'Rated competitive programmer with regular contest participation.',
    badge: '★★★',
  },
  {
    title: '3 deployed AI products',
    detail: 'LangGraph + MCP chatbot, JARVIS voice assistant and a movie recommender — all live.',
    badge: 'SHIP',
  },
  {
    title: 'PR Head, EIC IIIT Una',
    detail: 'Leading public relations for the entrepreneurship & incubation cell.',
    badge: 'LEAD',
  },
]

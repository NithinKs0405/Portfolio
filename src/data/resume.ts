import { ResumeData } from '../types';

/**
 * Populated directly from Nithin KS's uploaded resume PDF & portrait photo.
 */
export const resumeData: ResumeData = {
  profile: {
    name: 'Nithin KS',
    monogram: 'NK',
    headline: 'Artificial Intelligence & Data Science Undergraduate',
    subline:
      'Motivated Artificial Intelligence and Data Science undergraduate building data-driven solutions, scalable computer vision systems, and multi-agent AI automation.',
    location: 'Coimbatore, Tamil Nadu',
    timezone: 'IST (UTC+5:30)',
    availability: 'B.TECH AI & DS · 2023–2027',
    email: 'nithinks0402@gmail.com',
    phone: '+91-9994032362',
    resumePdfUrl: '/Nithin-KS-Resume.pdf',
    portraitUrl: '/portrait.jpg',
    portraitCloudUrl: '/portrait-cloud.bin',
    socials: [
      { label: 'GitHub', href: 'https://github.com/NithinKs0405' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nithin-k-s-624092301/' },
      { label: 'Email', href: 'mailto:nithinks0402@gmail.com' },
      { label: 'Call', href: 'tel:+919994032362' },
    ],
    bio: [
      'I am an Artificial Intelligence and Data Science undergraduate at Sri Shakthi Institute of Engineering and Technology (2023–2027) in Coimbatore, Tamil Nadu.',
      'My work focuses on practical AI engineering — from real-time computer vision pipelines using SCRFD, FaceNet, and ONNX Runtime to multi-agent LLM automation that inspects and fixes vulnerabilities inside public GitHub repositories.',
      'I enjoy turning analytical thinking and clean engineering into measurable real-world systems across data analysis, predictive modeling, and scalable backend tooling.',
    ],
  },

  timeline: [
    {
      id: 'intro',
      index: '00',
      yearRange: '2023 — 2027',
      axisYear: 'INTRO',
      role: 'Nithin KS',
      company: 'Artificial Intelligence & Data Science Undergraduate',
      location: 'Coimbatore, Tamil Nadu',
      shortLabel: 'Portrait',
      shape: 'portrait',
      shapeCaption: 'FIG. 00 — HALFTONE 3D PORTRAIT',
      summary:
        'Building data-driven solutions, real-time computer vision systems, and multi-agent AI automation — backed by a published journal paper and a filed patent.',
      story: [
        'Motivated Artificial Intelligence and Data Science undergraduate with strong technical, analytical, and problem-solving skills.',
        'Adept at building data-driven solutions, developing scalable systems, and applying machine learning to real-world challenges across data analysis, predictive modeling, and AI automation.',
        'Use the bottom timeline, mouse wheel, or left and right arrow keys to move through each chapter — every stop morphs the point cloud smoothly.',
      ],
      highlights: [
        { metric: '7.33', label: 'B.Tech CGPA / 10' },
        { metric: '01', label: 'Patent Filed (2025)' },
        { metric: '01', label: 'Journal Publication' },
      ],
      stack: ['Python', 'Machine Learning', 'Computer Vision', 'LLM Agents', 'SQL'],
      cameraOffset: { x: 1.28, y: -0.02, z: 6.15 },
    },
    {
      id: 'school',
      index: '01',
      yearRange: '2022 — 2023',
      axisYear: '2022',
      role: 'Higher Secondary Foundations',
      company: 'National Model Matriculation Higher Secondary School',
      location: 'Coimbatore, Tamil Nadu',
      shortLabel: '12th Std',
      shape: 'ribbon',
      shapeCaption: 'FIG. 01 — KINETIC MOBIUS RIBBON',
      summary:
        'Completed Higher Secondary education (12th Std) with 73%, building strong analytical and mathematical fundamentals ahead of specializing in AI & Data Science.',
      story: [
        'Graduated from National Model Matriculation Higher Secondary School in 2023 with 73% in Higher Secondary (12th Std).',
        'Developed a keen interest in programming, quantitative problem-solving, and how software systems extract patterns from data.',
      ],
      highlights: [
        { metric: '73%', label: 'Higher Secondary Score' },
        { metric: '2023', label: 'Graduation Year' },
        { metric: 'AI/DS', label: 'Chosen Specialization' },
      ],
      stack: ['Mathematics', 'Problem Solving', 'Analytical Thinking', 'Web Basics'],
      cameraOffset: { x: 1.38, y: 0.0, z: 6.6 },
    },
    {
      id: 'degree',
      index: '02',
      yearRange: '2023 — 2027',
      axisYear: '2023',
      role: 'B.Tech in AI & Data Science',
      company: 'Sri Shakthi Institute of Engineering and Technology',
      location: 'Coimbatore, Tamil Nadu',
      shortLabel: 'B.Tech AI',
      shape: 'lattice',
      shapeCaption: 'FIG. 02 — ARCHITECTURAL LATTICE',
      summary:
        'Pursuing a Bachelor of Technology in Artificial Intelligence and Data Science, combining core statistical modeling, Python engineering, visualization, and cloud basics.',
      story: [
        'Hands-on coursework and projects covering Pandas, NumPy, Matplotlib, Seaborn, SciPy, Scikit-learn, XGBoost, PyTorch, TensorFlow, SQL, Power BI, and Docker.',
        'Earned certifications in Python 101 for Data Science (IBM Cognitive Class), Data Analytics Simulation (Deloitte), and Responsive Web Design (FreeCodeCamp).',
      ],
      highlights: [
        { metric: '7.33', label: 'Current CGPA / 10' },
        { metric: '03', label: 'Verified Certifications' },
        { metric: '2027', label: 'Expected Graduation' },
      ],
      stack: ['Python', 'SQL', 'Pandas', 'PyTorch', 'TensorFlow', 'Power BI'],
      cameraOffset: { x: 1.42, y: 0.05, z: 6.8 },
    },
    {
      id: 'hostel-cv',
      index: '03',
      yearRange: '2024 — 2025',
      axisYear: '2024',
      role: 'Computer Vision Systems',
      company: 'Next Gen Hostel Operations',
      location: 'Applied AI Project',
      shortLabel: 'Hostel AI',
      shape: 'crystal',
      shapeCaption: 'FIG. 03 — VISION PRISM CLUSTER',
      summary:
        'Developed an AI-powered hostel monitoring system using security camera streams to automate student entry/exit tracking, attendance, and unauthorized movement alerts.',
      story: [
        'Engineered a real-time detection and recognition pipeline combining SCRFD face detection, Non-Maximum Suppression (NMS), FaceNet embeddings, and Ensemble Learning.',
        'Optimized inference throughput with ONNX Runtime to log real-time activity reliably and improve hostel security operations.',
      ],
      highlights: [
        { metric: 'ONNX', label: 'Optimized Edge Runtime' },
        { metric: '24/7', label: 'Real-Time Activity Logs' },
        { metric: 'CV', label: 'SCRFD + FaceNet Pipeline' },
      ],
      stack: ['Python', 'OpenCV', 'SCRFD', 'FaceNet', 'ONNX Runtime', 'NMS'],
      projectIds: ['proj-hostel-ops'],
      cameraOffset: { x: 1.32, y: 0.0, z: 6.5 },
    },
    {
      id: 'repo-guardian',
      index: '04',
      yearRange: '2025',
      axisYear: '2025',
      role: 'Patent & Research Publication',
      company: 'Repo Guardian — The Multi-Agent Bug Hunter',
      location: 'Patent No: 202541103590',
      shortLabel: 'Patent',
      shape: 'sphere',
      shapeCaption: 'FIG. 04 — MULTI-AGENT SYSTEM SPHERE',
      summary:
        'Built an automated multi-agent system that detects and fixes security vulnerabilities in public GitHub repos using Semgrep, Bandit, and Google Gemini LLM agents.',
      story: [
        'Filed Patent Application No: 202541103590 (2025) for Repo Guardian — The Multi-Agent Bug Hunter.',
        'Published research in the Journal of Advancement in Data Computational Statistics and Data Analysis, Volume 01, Issue 03 (2025).',
      ],
      highlights: [
        { metric: 'PATENT', label: 'App No: 202541103590' },
        { metric: 'VOL 01', label: 'Issue 03 · 2025 Paper' },
        { metric: 'LLM', label: 'Multi-Agent Auto-Fix' },
      ],
      stack: ['Python', 'Bandit', 'Semgrep', 'GitHub CLI', 'Google Gemini API'],
      projectIds: ['proj-repo-guardian'],
      cameraOffset: { x: 1.35, y: 0.04, z: 6.65 },
    },
    {
      id: 'now',
      index: '05',
      yearRange: '2025 — NOW',
      axisYear: 'NOW',
      role: 'Open for AI & Data Opportunities',
      company: 'Internships · ML Engineering · AI Automation',
      location: 'Coimbatore / Remote',
      shortLabel: 'Connect',
      shape: 'helix',
      shapeCaption: 'FIG. 05 — DUAL HELIX HORIZON',
      summary:
        'Seeking internships and entry-level roles in Machine Learning, Data Science, Computer Vision, and AI Automation where analytical rigor meets real-world deployment.',
      story: [
        'Comfortable building end-to-end Python services with FastAPI, Flask, Streamlit, Docker, Git, and AWS Basics alongside analytical reporting in SQL, Excel, and Power BI.',
        'Reach out directly via nithinks0402@gmail.com or +91-9994032362 to discuss projects, collaborations, or opportunities.',
      ],
      highlights: [
        { metric: 'FAST', label: 'FastAPI · Flask · Docker' },
        { metric: 'DATA', label: 'SQL · Power BI · Excel' },
        { metric: '2027', label: 'B.Tech AI & DS Cohort' },
      ],
      stack: ['FastAPI', 'Flask', 'Streamlit', 'Docker', 'AWS Basics', 'Git'],
      projectIds: ['proj-repo-guardian', 'proj-hostel-ops'],
      cameraOffset: { x: 1.28, y: 0.0, z: 6.6 },
    },
  ],

  projects: [
    {
      id: 'proj-repo-guardian',
      index: '01',
      year: '2025',
      title: 'Repo Guardian — The Multi-Agent Bug Hunter',
      client: 'Patent No: 202541103590',
      track: 'AIML',
      category: 'AGENTS',
      role: 'Creator, Researcher & Patent Applicant',
      shape: 'sphere',
      summary:
        'Automated multi-agent system that detects and fixes security vulnerabilities and bugs in public GitHub repositories using static analysis and LLM agents.',
      challenge:
        'Manual vulnerability triage and bug fixing across growing repositories consumes heavy developer time and often lets subtle security defects slip into production.',
      approach:
        'Integrated Semgrep and Bandit static analysis engines with GitHub CLI and Google Gemini API agents inside an automated inspection-and-patch workflow that identifies issues, proposes targeted fixes, and improves overall code quality.',
      outcomes: [
        { value: '2025', label: 'Patent App 202541103590' },
        { value: 'VOL 1', label: 'Published Journal Paper' },
        { value: 'AUTO', label: 'Static + LLM Fix Loop' },
      ],
      stack: ['Python', 'Bandit', 'Semgrep', 'GitHub CLI', 'Google Gemini API'],
      repoUrl: 'https://github.com/NithinKs0405/Repo-Guardian',
    },
    {
      id: 'proj-hostel-ops',
      index: '02',
      year: '2024',
      title: 'Next Gen Hostel Operations',
      client: 'hostel-occupancy-attendance-analytics',
      track: 'AIML',
      category: 'AI / CV',
      role: 'AI & Computer Vision Developer',
      shape: 'crystal',
      summary:
        'AI-powered hostel monitoring & attendance analytics system automating student entry/exit tracking and occupancy insights.',
      challenge:
        'Manual hostel attendance registers are slow, error-prone, and offer limited real-time visibility into unauthorized movements across campus entry points.',
      approach:
        'Combined SCRFD face detection, Non-Maximum Suppression (NMS), FaceNet recognition embeddings, and Ensemble Learning executed via ONNX Runtime for fast automated attendance, anomaly detection, and occupancy analytics.',
      outcomes: [
        { value: 'ONNX', label: 'Optimized Inference' },
        { value: 'LIVE', label: 'Real-Time Entry Logging' },
        { value: 'AUTO', label: 'Hands-Free Attendance' },
      ],
      stack: ['Python', 'OpenCV', 'SCRFD', 'FaceNet', 'ONNX Runtime', 'NMS'],
      repoUrl: 'https://github.com/NithinKs0405/hostel-occupancy-attendance-analytics',
    },
    {
      id: 'proj-sales-dashboard',
      index: '03',
      year: '2024',
      title: 'Sales Performance Dashboard',
      client: 'sales-performance-dashboard',
      track: 'ANALYTICS',
      category: 'DATA',
      role: 'Data Analyst',
      shape: 'lattice',
      summary:
        'Interactive KPI dashboard and analytical workflow tracking sales performance, revenue trends, and regional breakdowns.',
      challenge:
        'Raw operational sales spreadsheets require structured cleaning, validation, and visual storytelling before decision-makers can act on insights.',
      approach:
        'Built reproducible data preparation and visualization pipelines using Python, SQL, Advanced Excel, and Power BI dashboards to surface high-leverage trends cleanly.',
      outcomes: [
        { value: 'KPI', label: 'Executive Reporting' },
        { value: 'BI', label: 'Interactive Views' },
        { value: 'SQL', label: 'Clean Data Model' },
      ],
      stack: ['Python', 'SQL', 'Pandas', 'Power BI', 'Excel'],
      repoUrl: 'https://github.com/NithinKs0405/sales-performance-dashboard',
    },
    {
      id: 'proj-aegisflow',
      index: '04',
      year: '2025',
      title: 'Aegisfow — Fraud & AML Detection',
      client: 'Real-Time Fraud & AML Platform',
      track: 'AIML',
      category: 'AGENTS',
      role: 'ML & Systems Developer',
      shape: 'sphere',
      summary:
        'Real-time fraud and anti-money-laundering (AML) detection platform engineered to flag suspicious transaction patterns quickly.',
      challenge:
        'Financial transaction streams demand fast anomaly scoring and transparent risk signals to catch suspicious activity without blocking legitimate users.',
      approach:
        'Combined structured anomaly detection rules with machine learning pipelines and clean operational alert workflows designed for rapid analyst review.',
      outcomes: [
        { value: 'LIVE', label: 'Real-Time Scoring' },
        { value: 'AML', label: 'Risk Rule Engine' },
        { value: 'ML', label: 'Anomaly Detection' },
      ],
      stack: ['Python', 'Machine Learning', 'Data Pipelines', 'Anomaly Detection'],
      repoUrl: 'https://github.com/NithinKs0405/Aegisfow',
    },
    {
      id: 'proj-churn',
      index: '05',
      year: '2024',
      title: 'Customer Churn Analysis',
      client: 'customer-churn-analysis',
      track: 'ANALYTICS',
      category: 'DATA',
      role: 'Data Science & ML',
      shape: 'lattice',
      summary:
        'Exploratory data analysis and predictive churn modeling identifying key customer attrition drivers and retention opportunities.',
      challenge:
        'Understanding which customer cohorts are most likely to churn requires balancing statistical EDA with interpretable classification models.',
      approach:
        'Performed data cleaning, feature analysis, visual exploration, and predictive modeling with Pandas, NumPy, Matplotlib, Seaborn, and Scikit-learn.',
      outcomes: [
        { value: 'EDA', label: 'Churn Driver Analysis' },
        { value: 'ML', label: 'Predictive Modeling' },
        { value: 'VIZ', label: 'Actionable Insights' },
      ],
      stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Seaborn'],
      repoUrl: 'https://github.com/NithinKs0405/customer-churn-analysis',
    },
    {
      id: 'proj-ai-interviewer',
      index: '06',
      year: '2025',
      title: 'AI Resume Interviewer',
      client: '-AI-Resume-Interviewer',
      track: 'AIML',
      category: 'AGENTS',
      role: 'AI Application Developer',
      shape: 'crystal',
      summary:
        'AI-powered interview assistant that reads candidate resumes and conducts tailored interactive technical and behavioral practice sessions.',
      challenge:
        'Generic interview question banks rarely reflect a candidate’s actual projects, skills, or experience listed on their resume.',
      approach:
        'Built an LLM-driven workflow that extracts resume context and dynamically generates targeted follow-up questions with constructive feedback.',
      outcomes: [
        { value: 'AI', label: 'Resume-Aware Q&A' },
        { value: 'LLM', label: 'Adaptive Prompts' },
        { value: 'UX', label: 'Practice Workflow' },
      ],
      stack: ['Python', 'LLM Agents', 'NLP', 'Automation'],
      repoUrl: 'https://github.com/NithinKs0405/-AI-Resume-Interviewer',
    },
  ],

  skills: [
    {
      category: 'Programming & Data Tools',
      items: ['Python', 'SQL', 'Advanced Excel (Pivot Tables, VLOOKUP)', 'Power BI'],
    },
    {
      category: 'Data Analysis & Visualization',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SciPy'],
    },
    {
      category: 'Machine Learning & AI',
      items: [
        'Scikit-learn',
        'XGBoost',
        'PyTorch',
        'TensorFlow',
        'Computer Vision',
        'Ensemble Learning',
      ],
    },
    {
      category: 'Development & Cloud Tools',
      items: ['Git', 'Docker', 'FastAPI', 'Flask', 'Streamlit', 'AWS Basics'],
    },
  ],

  education: [
    {
      year: '2023 — 2027',
      degree: 'B.Tech in Artificial Intelligence and Data Science',
      school: 'Sri Shakthi Institute of Engineering and Technology',
      detail: 'CGPA: 7.33 / 10 · Coimbatore, Tamil Nadu',
    },
    {
      year: '2022 — 2023',
      degree: 'Higher Secondary (12th Std)',
      school: 'National Model Matriculation Higher Secondary School',
      detail: 'Score: 73% · Coimbatore, Tamil Nadu',
    },
  ],

  awards: [
    {
      year: '2025',
      title: 'Patent Application No: 202541103590 — Repo Guardian',
      org: 'The Multi-Agent Bug Hunter',
    },
    {
      year: '2025',
      title: 'Journal of Advancement in Data Computational Statistics and Data Analysis',
      org: 'Volume 01, Issue 03, 2025',
    },
    {
      year: 'CERT',
      title: 'Python 101 for Data Science',
      org: 'IBM Cognitive Class',
    },
    {
      year: 'CERT',
      title: 'Data Analytics Simulation',
      org: 'Deloitte',
    },
    {
      year: 'CERT',
      title: 'Responsive Web Design',
      org: 'FreeCodeCamp',
    },
  ],

  gallery: [
    {
      id: 'cred-patent',
      index: '01',
      title: 'Repo Guardian — Patent Filing',
      year: '2025',
      location: 'App No: 202541103590',
      medium: 'Patent Application',
      aspect: 'square',
      plateSeed: 14,
      plateStyle: 'rings',
      caption:
        'Patent Application No: 202541103590 (2025) for Repo Guardian — The Multi-Agent Bug Hunter, an automated static-analysis and LLM agent security remediation system.',
    },
    {
      id: 'cred-paper',
      index: '02',
      title: 'Computational Statistics Paper',
      year: '2025',
      location: 'Vol 01, Issue 03',
      medium: 'Journal Publication',
      aspect: 'portrait',
      plateSeed: 28,
      plateStyle: 'strata',
      caption:
        'Published in the Journal of Advancement in Data Computational Statistics and Data Analysis, Volume 01, Issue 03, 2025.',
    },
    {
      id: 'cred-ibm',
      index: '03',
      title: 'Python 101 for Data Science',
      year: 'CERT',
      location: 'IBM Cognitive Class',
      medium: 'Certification',
      aspect: 'landscape',
      plateSeed: 42,
      plateStyle: 'grid',
      caption:
        'Foundational Python programming, data manipulation, NumPy/Pandas workflows, and analytical problem-solving certified by IBM Cognitive Class.',
    },
    {
      id: 'cred-deloitte',
      index: '04',
      title: 'Data Analytics Simulation',
      year: 'CERT',
      location: 'Deloitte',
      medium: 'Certification',
      aspect: 'square',
      plateSeed: 56,
      plateStyle: 'architecture',
      caption:
        'Hands-on data analytics virtual experience covering structured data inspection, forensic analysis, and business insight reporting.',
    },
    {
      id: 'cred-fcc',
      index: '05',
      title: 'Responsive Web Design',
      year: 'CERT',
      location: 'FreeCodeCamp',
      medium: 'Certification',
      aspect: 'landscape',
      plateSeed: 70,
      plateStyle: 'waves',
      caption:
        'Certified proficiency in modern semantic HTML, responsive layout architecture, accessibility fundamentals, and adaptive CSS systems.',
    },
    {
      id: 'cred-cv',
      index: '06',
      title: 'Next Gen Hostel Operations',
      year: '2024',
      location: 'SCRFD · FaceNet · ONNX',
      medium: 'Applied Vision System',
      aspect: 'portrait',
      plateSeed: 84,
      plateStyle: 'eclipse',
      caption:
        'Real-time camera-based hostel monitoring pipeline automating student entry/exit logging, attendance, and unauthorized movement alerts.',
    },
  ],
};

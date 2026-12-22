import oracleCertImg from '../assets/certifications/oracle-oci-ai-foundations.jpg';
import azureCertImg from '../assets/certifications/microsoft-azure-ai-fundamentals.png';
import nptelCertImg from '../assets/certifications/nptel-intro-ml.jpg';
import powerBiCertImg from '../assets/certifications/power-bi-microsoft.jpg';
import probStatsCertImg from '../assets/certifications/probability-statistics-deeplearning.jpg';

export const PROFILE = {
  fullName: 'Polarpu Bhanu Prakash',
  shortName: 'Bhanu Prakash',
  monogram: 'BP',
  location: 'Bengaluru, Karnataka',
  phone: '+91 8919038058',
  phoneHref: 'tel:+918919038058',
  whatsappHref:
    'https://wa.me/918919038058?text=Hi%20Bhanu%20Prakash%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!',
  email: 'polarpubhanuprakash65@gmail.com',
  emailHref: 'mailto:polarpubhanuprakash65@gmail.com',
  linkedin: 'https://www.linkedin.com/in/polarpu-bhanuprakash-8354a6290',
  github: 'https://github.com/polarpubhanu',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Polarpu_Bhanu_Prakash_Resume.pdf',
  availability: 'Open to Jobs',
  heroHeadline: 'Building practical software & AI-driven solutions.',
  heroSubtext:
    'Computer Science Engineering student at Alliance University with hands-on experience in Python, problem-solving, data analytics, and machine learning fundamentals.',
  summary:
    'Computer Science Engineering student at Alliance University with hands-on experience in Python programming, problem-solving, and software-focused academic projects. Familiar with C, SQL, data processing, and machine learning fundamentals. Interested in software development and eager to contribute to engineering projects while learning new technologies.',
  focusPillars: [
    {
      title: 'Software Engineering',
      desc: 'Clean, logical code grounded in Python, C, OOP, and DSA fundamentals.',
      color: '#0F766E',
      iconKey: 'code',
    },
    {
      title: 'AI & Machine Learning',
      desc: 'Exploring NLP, RAG, Agentic AI, Responsible AI, and Scikit-learn models.',
      color: '#D97706',
      iconKey: 'ai',
    },
    {
      title: 'Data & Analytics',
      desc: 'Structured querying with SQL, data wrangling in Pandas/NumPy, and Power BI visuals.',
      color: '#2563EB',
      iconKey: 'data',
    },
  ],
};

export const SKILL_GROUPS = [
  {
    title: 'Languages & Core',
    subtitle: 'Foundational programming, databases & problem-solving.',
    color: '#0F766E',
    iconKey: 'core',
    items: [
      { name: 'Python', note: 'Primary language' },
      { name: 'C', note: 'Systems fundamentals' },
      { name: 'SQL', note: 'Relational queries' },
      { name: 'OOP', note: 'Object-oriented design' },
      { name: 'DSA Fundamentals', note: 'Problem-solving' },
    ],
  },
  {
    title: 'Data & Machine Learning',
    subtitle: 'Numerical processing, analysis & predictive modeling.',
    color: '#D97706',
    iconKey: 'ml',
    items: [
      { name: 'NumPy', note: 'Array computing' },
      { name: 'Pandas', note: 'Data wrangling' },
      { name: 'Scikit-learn', note: 'ML workflows' },
      { name: 'NLP Concepts', note: 'Text analysis' },
      { name: 'RAG & Agentic AI', note: 'Explored via 1M1B' },
    ],
  },
  {
    title: 'Tools & Analytics',
    subtitle: 'Everyday development environment, BI & collaboration.',
    color: '#2563EB',
    iconKey: 'tools',
    items: [
      { name: 'Power BI', note: 'Dashboards & visuals' },
      { name: 'VS Code', note: 'Code editor' },
      { name: 'GitHub', note: 'Version control' },
      { name: 'Google Colab', note: 'ML notebooks' },
    ],
  },
];

export const SOFT_SKILLS = ['Communication', 'Teamwork', 'Problem Solving', 'Adaptability'];

export const INTERNSHIPS = [
  {
    period: 'Dec. 2025 – Jan. 2026',
    title: 'AI for Sustainability Virtual Internship',
    org: '1M1B',
    location: 'Virtual',
    color: '#0F766E',
    points: [
      'Explored Responsible AI, Agentic AI, and Retrieval-Augmented Generation (RAG) systems.',
      'Studied applications of artificial intelligence aligned with the United Nations Sustainable Development Goals.',
    ],
  },
  {
    period: 'June 2025 – July 2025',
    title: 'Python Programming Virtual Internship',
    org: 'CodeAlpha',
    location: 'Virtual',
    color: '#D97706',
    points: [
      'Completed Python programming assignments focused on programming fundamentals and logical problem-solving.',
      'Practised core Python concepts and strengthened programming skills through practical exercises.',
    ],
  },
];

export const EDUCATION = [
  {
    period: 'Sep. 2023 – July 2027',
    title: 'B.Tech – Computer Science Engineering',
    org: 'Alliance University',
    location: 'Bengaluru, Karnataka',
    color: '#0F766E',
    description:
      'Studying core computer science, programming, data structures, databases, object-oriented design, data analytics, and machine learning fundamentals.',
  },
  {
    period: 'Sep. 2021 – Mar. 2023',
    title: 'Intermediate – Mathematics, Physics & Chemistry (MPC)',
    org: 'Sri Chaitanya Junior College',
    location: 'Andhra Pradesh',
    color: '#2563EB',
    description:
      'Built strong analytical, quantitative, and problem-solving foundations across mathematics, physics, and chemistry.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'June 05, 2026',
    credentialNote: 'ID: 103469496OCI25AICFA • Valid until June 2028',
    color: '#D97706',
    tag: 'Cloud & AI',
    image: oracleCertImg,
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    date: 'May 30, 2025',
    credentialNote: 'verify.certiport.com: 24uE-XMpE',
    color: '#2563EB',
    tag: 'Cloud & AI',
    image: azureCertImg,
  },
  {
    title: 'Introduction to Machine Learning – NPTEL (Elite)',
    issuer: 'NPTEL • IIT Kharagpur',
    date: 'Jul–Sep 2025',
    credentialNote: 'Score: 63% • Roll No: NPTEL25CS149S232104893',
    color: '#0F766E',
    tag: 'Machine Learning',
    image: nptelCertImg,
  },
  {
    title: 'Data Analysis and Visualization with Power BI',
    issuer: 'Microsoft • Coursera',
    date: 'Oct 10, 2025',
    credentialNote: 'Coursera Verified Certificate',
    verifyUrl: 'https://coursera.org/verify/70HYTRPCQ9PK',
    color: '#B45309',
    tag: 'Data Analytics',
    image: powerBiCertImg,
  },
  {
    title: 'Probability & Statistics for Machine Learning & Data Science',
    issuer: 'DeepLearning.AI • Coursera',
    date: 'Mar 14, 2025',
    credentialNote: 'Coursera Verified Certificate',
    verifyUrl: 'https://coursera.org/verify/F7KS7ODXU3K0',
    color: '#047857',
    tag: 'Data Science',
    image: probStatsCertImg,
  },
];

export const PROJECTS = [
  {
    index: '01',
    id: 'food-rescue',
    title: 'Food Rescue',
    subtitle: 'Food Redistribution Web Platform',
    category: 'Web Platform Concept',
    accent: '#0F766E',
    panelBg: 'linear-gradient(135deg, #0D3D38 0%, #0F766E 60%, #14B8A6 100%)',
    summary:
      'A web platform concept connecting food donors, NGOs, and recipients to support timely food redistribution and reduce avoidable food waste.',
    highlights: [
      'Developed a web platform concept connecting food donors, NGOs, and recipients to support timely food redistribution and reduce food waste.',
      'Worked on application flows for donation tracking and location-based coordination.',
    ],
    tags: ['Web Platform', 'Donation Tracking', 'Coordination Flows', 'Sustainability'],
    metrics: [
      { label: 'Stakeholders', value: '3 Roles' },
      { label: 'Core Flow', value: 'Donation Tracking' },
    ],
    githubUrl: 'https://github.com/polarpubhanu/finalfoodrescue',
    iconKey: 'food',
  },
  {
    index: '02',
    id: 'thought-complexity',
    title: 'Thought Complexity Estimator',
    subtitle: 'NLP Reasoning Classifier from Text',
    category: 'NLP & Machine Learning',
    accent: '#D97706',
    panelBg: 'linear-gradient(135deg, #78350F 0%, #B45309 55%, #D97706 100%)',
    summary:
      'An NLP-based project built to evaluate written text and classify it into simple, moderate, and advanced reasoning-complexity levels.',
    highlights: [
      'Built an NLP-based project to classify text into simple, moderate, and advanced reasoning-complexity levels.',
      'Applied text analysis and machine learning techniques to analyse and classify textual content.',
    ],
    tags: ['Python', 'NLP', 'Machine Learning', 'Scikit-learn', 'Text Analysis'],
    metrics: [
      { label: 'Output Classes', value: '3 Levels' },
      { label: 'Approach', value: 'Text ML' },
    ],
    githubUrl: 'https://github.com/polarpubhanu/analysecognitive',
    iconKey: 'nlp',
  },
];

export const STATS = [
  { value: '2', label: 'Internships' },
  { value: '2', label: 'Projects' },
  { value: '5', label: 'Certifications' },
  { value: '2027', label: 'Graduating' },
];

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
  heroHeadline: 'Software Engineering, Data Analytics & Applied AI.',
  heroSubtext:
    'B.Tech Computer Science student (Class of 2027) at Alliance University focused on Python development, SQL, and practical machine learning—backed by two virtual internships and five verified cloud & AI certifications.',
  summary:
    'Computer Science Engineering undergraduate (2027) at Alliance University with hands-on project experience in Python, C, SQL, NLP, and data analytics. Completed two virtual internships spanning Responsible AI and core Python programming, and earned five industry credentials from Oracle, Microsoft, NPTEL, and DeepLearning.AI.',
  focusPillars: [
    {
      title: 'Software Engineering',
      desc: 'Structured, maintainable code grounded in Python, C, OOP, and DSA fundamentals.',
      color: '#0F766E',
      iconKey: 'code',
    },
    {
      title: 'AI & Machine Learning',
      desc: 'Applied NLP classification, Scikit-learn workflows, RAG, Agentic AI, and Responsible AI.',
      color: '#D97706',
      iconKey: 'ai',
    },
    {
      title: 'Data & Analytics',
      desc: 'Relational querying with SQL, data preprocessing in Pandas & NumPy, and Power BI dashboards.',
      color: '#2563EB',
      iconKey: 'data',
    },
  ],
};

export const SKILL_GROUPS = [
  {
    title: 'Languages & Core',
    subtitle: 'Foundational programming, relational databases & CS fundamentals.',
    color: '#0F766E',
    iconKey: 'core',
    items: [
      { name: 'Python', note: 'Primary language' },
      { name: 'C', note: 'Systems fundamentals' },
      { name: 'SQL', note: 'Relational querying' },
      { name: 'OOP', note: 'Object-oriented design' },
      { name: 'DSA Fundamentals', note: 'Algorithmic problem-solving' },
    ],
  },
  {
    title: 'Data & Machine Learning',
    subtitle: 'Data preprocessing, text analysis & ML model workflows.',
    color: '#D97706',
    iconKey: 'ml',
    items: [
      { name: 'NumPy', note: 'Numerical computing' },
      { name: 'Pandas', note: 'Data wrangling & cleaning' },
      { name: 'Scikit-learn', note: 'Model training & evaluation' },
      { name: 'NLP Concepts', note: 'Text classification' },
      { name: 'RAG & Agentic AI', note: 'Explored at 1M1B internship' },
    ],
  },
  {
    title: 'Web Basics',
    subtitle: 'Foundational front-end markup, styling & scripting.',
    color: '#7C3AED',
    iconKey: 'web',
    items: [
      { name: 'HTML', note: 'Basics' },
      { name: 'CSS', note: 'Basics' },
      { name: 'JavaScript', note: 'Basics' },
    ],
  },
  {
    title: 'Tools & Analytics',
    subtitle: 'Development workflow, business intelligence & collaboration.',
    color: '#2563EB',
    iconKey: 'tools',
    items: [
      { name: 'Power BI', note: 'Interactive dashboards' },
      { name: 'VS Code', note: 'Primary IDE' },
      { name: 'GitHub', note: 'Version control & repos' },
      { name: 'Google Colab', note: 'Cloud ML notebooks' },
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
      'Studied Responsible AI, Agentic AI, and Retrieval-Augmented Generation (RAG) architectures for real-world sustainability use cases.',
      'Evaluated how applied artificial intelligence solutions map to the United Nations Sustainable Development Goals (SDGs).',
    ],
  },
  {
    period: 'June 2025 – July 2025',
    title: 'Python Programming Virtual Internship',
    org: 'CodeAlpha',
    location: 'Virtual',
    color: '#D97706',
    points: [
      'Delivered Python programming assignments emphasizing modular logic, clean syntax, and core language fundamentals.',
      'Applied data structures and algorithmic thinking to solve structured coding exercises independently.',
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
      'Coursework spans data structures & algorithms, object-oriented programming, relational databases (SQL), data analytics, and machine learning fundamentals.',
  },
  {
    period: 'Sep. 2021 – Mar. 2023',
    title: 'Intermediate – Mathematics, Physics & Chemistry (MPC)',
    org: 'Sri Chaitanya Junior College',
    location: 'Andhra Pradesh',
    color: '#2563EB',
    description:
      'Developed strong quantitative reasoning and analytical problem-solving foundations across mathematics, physics, and chemistry.',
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
    category: 'Web Application',
    accent: '#0F766E',
    panelBg: 'linear-gradient(135deg, #0D3D38 0%, #0F766E 60%, #14B8A6 100%)',
    summary:
      'A multi-role web platform built to streamline surplus food redistribution by connecting donors, NGOs, and recipients for timely pickup and reduced food waste.',
    highlights: [
      'Designed end-to-end user flows spanning three distinct stakeholder roles: food donors, NGOs, and recipients.',
      'Structured donation tracking and location-based coordination workflows to support timely redistribution.',
    ],
    tags: ['Web Platform', 'Donation Tracking', 'Coordination Flows', 'Sustainability'],
    metrics: [
      { label: 'Stakeholders', value: '3 Roles' },
      { label: 'Core Flow', value: 'Donation Tracking' },
    ],
    githubUrl: 'https://github.com/polarpubhanu/finalfoodrescue',
    liveUrl: 'https://finalfoodrescue.vercel.app/',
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
      'An NLP classification pipeline that evaluates written passages and categorizes reasoning depth into three tiers: simple, moderate, and advanced.',
    highlights: [
      'Implemented text preprocessing and feature analysis in Python to evaluate reasoning complexity across written inputs.',
      'Applied machine learning workflows with Scikit-learn to generate consistent three-level complexity predictions.',
    ],
    tags: ['Python', 'NLP', 'Machine Learning', 'Scikit-learn', 'Text Analysis'],
    metrics: [
      { label: 'Output Classes', value: '3 Levels' },
      { label: 'Approach', value: 'Text ML' },
    ],
    githubUrl: 'https://github.com/polarpubhanu/analysecognitive',
    liveUrl: 'https://analysecognitive.vercel.app/',
    iconKey: 'nlp',
  },
  {
    index: '03',
    id: 'aurelle',
    title: 'Aurelle',
    subtitle: 'Cosmetics Brand Web Page',
    category: 'Web Design & Front-End',
    accent: '#9333EA',
    panelBg: 'linear-gradient(135deg, #581C87 0%, #7E22CE 55%, #A855F7 100%)',
    summary:
      'A responsive cosmetics brand web page created to showcase beauty products with clean visual hierarchy, modern styling, and intuitive browsing across devices.',
    highlights: [
      'Designed and built a dedicated storefront-style web page featuring structured product presentation and cohesive brand aesthetics.',
      'Focused on clean layout composition, readable typography, and responsive behavior for both desktop and mobile screens.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Web Design'],
    metrics: [
      { label: 'Focus', value: 'Brand Showcase' },
      { label: 'Layout', value: 'Responsive Web' },
    ],
    githubUrl: 'https://github.com/polarpubhanu/aurelle',
    liveUrl: 'https://aurelle-three-lilac.vercel.app/',
    iconKey: 'cosmetics',
  },
];

export const STATS = [
  { value: '2', label: 'Internships' },
  { value: '3', label: 'Projects' },
  { value: '5', label: 'Certifications' },
  { value: '2027', label: 'Graduating' },
];

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  ExternalLink,
  Code2,
  Database,
  Layers,
  Cpu,
  Shield,
  Activity,
  Globe,
  Terminal,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Boxes,
  Zap,
  FolderGit2,
  Briefcase,
  Calendar,
  MapPin,
  GraduationCap,
  Award,
  BookOpen,
  Bot,
  Copy,
  Check,
} from 'lucide-react';

import Navbar from './components/Navbar';
import TiltCard from './components/TiltCard';
import MagneticButton from './components/MagneticButton';
import TechMarquee from './components/TechMarquee';
import ScrollReveal from './components/ScrollReveal';
import InteractiveAvatar from './components/InteractiveAvatar';
import AvatarBuddy from './components/AvatarBuddy';
import SakugaCanvas, { triggerSakuga } from './components/SakugaCanvas';
import LoadingScreen from './components/LoadingScreen';
import SidePeekAvatar from './components/SidePeekAvatar';

// Custom SVG Icons
const GithubIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const experiences = [
  {
    role: 'AI Software Engineering Intern',
    company: 'SAI Vision',
    location: 'Bengaluru, India',
    period: 'Aug 2026 – Oct 2026',
    type: 'Internship',
    link: 'https://saivision.in/#',
    linkLabel: 'saivision.in',
    description: [
      'Contributed to AI-powered surveillance solutions, focusing on computer vision, face detection, and face recognition workflows.',
      'Explored on-device AI model integration and lightweight face recognition architectures for resource-constrained environments.',
      'Contributed to software functionality, UI/UX design improvements, camera connectivity, and network diagnostics.',
      'Assisted in improving system troubleshooting workflows and identifying camera connectivity and configuration issues.',
    ],
    tech: ['Computer Vision', 'Face Recognition', 'On-Device AI', 'Edge Diagnostics', 'Camera Streams', 'Python'],
    icon: <Cpu className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    spotlight: 'rgba(212, 163, 115, 0.16)',
  },
  {
    role: 'Web Developer Intern',
    company: 'SkillCraft Technology',
    location: 'Remote',
    period: 'Aug 2025 – Sep 2025',
    type: 'Internship',
    link: 'https://skillcrafttech.com/',
    linkLabel: 'skillcrafttech.com',
    description: [
      'Developed backend components using Python, Node.js, PostgreSQL, and JWT-based authentication.',
      'Contributed to REST API development and automated CI/CD workflows for reliable test coverage.',
    ],
    tech: ['Python', 'Node.js', 'PostgreSQL', 'JWT Authentication', 'REST APIs', 'CI/CD'],
    icon: <Database className="w-5 h-5 text-[#6b7843] dark:text-[#ccd5ae]" />,
    spotlight: 'rgba(204, 213, 174, 0.18)',
  },
  {
    role: 'Humanoid Robotics Software Mentor',
    company: 'Dayananda Sagar Academy of Technology and Management',
    location: 'Bengaluru, India',
    period: 'Sep 2026 – Oct 2026',
    type: 'Mentorship',
    link: 'https://dsatm.edu.in/',
    linkLabel: 'dsatm.edu.in',
    description: [
      'Guided students in Python, Linux, OpenCV, and robotics software development for interactive robotic systems.',
      'Mentored engineering teams on computer vision integration, servo motor controllers, and real-time interaction loops.',
    ],
    tech: ['Python', 'Linux', 'OpenCV', 'Robotics Software', 'Servo Controls', 'Mentorship'],
    icon: <Bot className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    spotlight: 'rgba(212, 163, 115, 0.16)',
  },
  {
    role: 'Maker Space Member',
    company: 'DSATM Maker Space',
    location: 'Bengaluru, India',
    period: 'Nov 2024 – Present',
    type: 'College Community',
    link: 'https://www.linkedin.com/company/maker-space-dsatm-college/home/',
    linkLabel: 'Maker Space LinkedIn',
    description: [
      'Contributed to collaborative technical projects and hackathon-related activities within the college community.',
      'Prototyped hardware-software embedded systems, sensor telemetry architectures, and rapid engineering solutions.',
    ],
    tech: ['Embedded Systems', 'IoT', 'Hardware-Software Interfacing', 'Hackathons', 'Prototyping'],
    icon: <Zap className="w-5 h-5 text-[#6b7843] dark:text-[#ccd5ae]" />,
    spotlight: 'rgba(204, 213, 174, 0.18)',
  },
];

const projects = [
  {
    title: 'ComplaintLens – AI Quality Co-Pilot',
    category: 'AI/ML',
    badge: 'LangChain & LangGraph',
    desc: 'AI-assisted complaint management platform with complaint logging, risk assessment, searchable records, and document processing workflows. Benchmarked mock endpoints at 3.42 ms health-check latency (285.3 req/s) with circuit-breaker protection.',
    tech: ['Python', 'FastAPI', 'React', 'LangChain', 'LangGraph', 'SQLAlchemy', 'SQLite'],
    link: 'https://github.com/Strangemortal',
    metrics: '3.42ms health latency • 285 req/s',
    icon: <Sparkles className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    spotlight: 'rgba(212, 163, 115, 0.16)',
  },
  {
    title: 'TaskAssign – Workflow Management & DevOps',
    category: 'Systems',
    badge: 'Published (IJCA 2025)',
    desc: 'Built a task management platform with authentication, task workflows, protected views, and REST API support. Measured local landing-page latency at 0.80 ms, authenticated dashboard latency at 13.31 ms, with 20 passing automated tests.',
    tech: ['Django', 'SQLite', 'REST APIs', 'Docker', 'GitHub Actions', 'PyTest'],
    link: 'https://github.com/Strangemortal/TaskAssign',
    metrics: '0.80ms landing latency • 20 passing tests',
    icon: <Terminal className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    spotlight: 'rgba(212, 163, 115, 0.16)',
  },
  {
    title: 'Graph-Based Disease Dynamics ML',
    category: 'AI/ML',
    badge: 'Big Data Network Pipeline',
    desc: 'Epidemiological propagation pipeline using data preprocessing, graph topological features, clustering, and ML. Ingested 535,000 rows in 2.85s (967.5 MB peak RAM); Random Forest fitting took 130.34 ms with 0.1125 ms sample inference.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'NetworkX', 'Plotly'],
    link: 'https://github.com/Strangemortal/Graph-based-Disease-Dynamics-ML',
    metrics: '535k rows in 2.85s • 0.11ms inference',
    icon: <Activity className="w-5 h-5 text-[#6b7843] dark:text-[#ccd5ae]" />,
    spotlight: 'rgba(204, 213, 174, 0.18)',
  },
  {
    title: 'Interactive AI Humanoid Robot',
    category: 'Robotics',
    badge: 'Computer Vision & Servos',
    desc: 'Worked on robotics software integrating computer vision, face recognition, voice interaction, and servo-control workflows using Adafruit ServoKit and PCA9685. Hardened security by decoupling API credentials from language model configurations.',
    tech: ['Python', 'PyQt5', 'OpenCV', 'Adafruit ServoKit', 'PCA9685', 'Voice NLP'],
    link: 'https://github.com/Strangemortal',
    metrics: 'Multi-servo PWM control • Edge Vision',
    icon: <Bot className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    spotlight: 'rgba(212, 163, 115, 0.16)',
  },
  {
    title: 'Stegano-Share – Covert Payload Defense',
    category: 'Cybersecurity',
    badge: 'Cipher Quest – 2nd Prize',
    desc: 'High-security covert messaging system utilizing steganography to conceal encrypted payloads within images. Features symmetric cryptographic keying, SHA-256 HMAC integrity checks, and lossless payload extraction.',
    tech: ['Python', 'Django', 'Steganography', 'Cryptography', 'AES-256'],
    link: 'https://github.com/Strangemortal/Stegano-Share',
    metrics: 'E2EE Symmetric • HMAC Verification',
    icon: <Shield className="w-5 h-5 text-[#6b7843] dark:text-[#ccd5ae]" />,
    spotlight: 'rgba(204, 213, 174, 0.18)',
  },
  {
    title: 'Task Manager DevOps Infrastructure',
    category: 'DevOps',
    badge: 'Automated CI/CD',
    desc: 'Production-ready task infrastructure incorporating automated GitHub Actions CI/CD pipelines, containerization with Docker, automated unit testing with PyTest, and clean code formatting enforcement.',
    tech: ['Python', 'Docker', 'GitHub Actions', 'PyTest', 'Shell / Bash'],
    link: 'https://github.com/Strangemortal/task-manager-devops',
    metrics: 'Flake8 Clean • Continuous Integration',
    icon: <Layers className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    spotlight: 'rgba(212, 163, 115, 0.16)',
  },
];

const skillGroups = [
  {
    category: 'AI/ML & Computer Vision',
    icon: <Cpu className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    skills: ['Scikit-learn', 'NumPy', 'OpenCV', 'NetworkX', 'Graph Algorithms', 'Model Evaluation'],
  },
  {
    category: 'Generative AI',
    icon: <Sparkles className="w-5 h-5 text-[#6b7843] dark:text-[#ccd5ae]" />,
    skills: ['LangChain', 'LangGraph', 'LLM API Integration', 'Prompt Architecture', 'Co-Pilots'],
  },
  {
    category: 'Web & Backend',
    icon: <Globe className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    skills: ['React', 'FastAPI', 'Django', 'REST APIs', 'Node.js', 'JWT Auth'],
  },
  {
    category: 'Languages',
    icon: <Code2 className="w-5 h-5 text-[#6b7843] dark:text-[#ccd5ae]" />,
    skills: ['Python', 'C++', 'JavaScript', 'SQL'],
  },
  {
    category: 'Databases',
    icon: <Database className="w-5 h-5 text-[#b57c46] dark:text-[#d4a373]" />,
    skills: ['SQLite', 'PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    category: 'Tools & DevOps',
    icon: <Layers className="w-5 h-5 text-[#6b7843] dark:text-[#ccd5ae]" />,
    skills: ['Git', 'Docker', 'GitHub Actions', 'Linux', 'PyTest', 'Postman'],
  },
];

const achievements = [
  {
    title: 'Cipher Quest Winner',
    place: 'TechFusion25 Cybersecurity Competition',
    desc: 'Secured 2nd Prize in an intensive cybersecurity capture-the-flag tournament, demonstrating advanced threat analysis, steganographic payload extraction, and cryptographic decryption.',
    tag: '2nd Prize',
    link: 'https://github.com/Strangemortal/Stegano-Share',
  },
  {
    title: 'Research Publications',
    place: 'TaskAssign (IJCA 2025) & AutoFlow (IEEE ECMI 2026)',
    desc: 'Author of peer-reviewed research papers on role-free workflow paradigms (TaskAssign) and intelligent permission-aware automation (AutoFlow) accepted at IEEE ECMI and IJCA.',
    tag: 'Peer Reviewed',
    link: 'https://github.com/Strangemortal/TaskAssign',
  },
  {
    title: 'Humanoid Robot Boot Camp 2026',
    place: 'Advanced Robotics Selection',
    desc: 'Selected for intensive Humanoid Robot Boot Camp focusing on kinematics, multi-servo real-time control routines, OpenCV vision processing, and sensor fusion.',
    tag: 'Selected Cohort',
    link: 'https://github.com/Strangemortal',
  },
  {
    title: 'Technical Events & Hackathons',
    place: 'DSATM Technical Community',
    desc: 'Participated in and contributed to organizing college technical events, hackathon activities, and open-source workshops for engineering students.',
    tag: 'Organizer & Contributor',
    link: 'https://www.linkedin.com/company/maker-space-dsatm-college/home/',
  },
];

const categories = ['All', 'AI/ML', 'Systems', 'Robotics', 'DevOps', 'Cybersecurity'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleCopyEmail = (e) => {
    navigator.clipboard?.writeText('bharat.workspace974@gmail.com');
    setCopiedEmail(true);
    if (e?.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      triggerSakuga(rect.left + rect.width / 2, rect.top + rect.height / 2, 'burst');
    }
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#fefae0] dark:bg-[#161412] text-[#2c251d] dark:text-[#fefae0] font-sans relative overflow-x-hidden transition-colors duration-300">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <SakugaCanvas />
      <SidePeekAvatar enabled={!isLoading} />
      <Navbar />

      {/* Ambient subtle radial glow + editorial grid */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-100 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-[#d4a373]/20 dark:bg-[#d4a373]/10 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-[#ccd5ae]/30 dark:bg-[#ccd5ae]/10 blur-[140px]" />
      </div>

      {/* FRAMER-STYLE ASYMMETRIC SPLIT HERO */}
      <section className="relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-28 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#faedcd]/85 dark:bg-[#211e1a]/85 backdrop-blur-md shadow-sm text-xs font-mono text-[#4a3f33] dark:text-[#e9edc9]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4a373] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4a373]" />
              </span>
              <span>AI Engineer • Software Developer • Computer Vision</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight leading-[1.03] text-[#2c251d] dark:text-[#fefae0]"
            >
              Bharat Bhushan.
              <span className="block mt-1 bg-gradient-to-r from-[#b57c46] via-[#d4a373] to-[#6b7843] dark:from-[#d4a373] dark:via-[#faedcd] dark:to-[#ccd5ae] bg-clip-text text-transparent">
                Engineering Intelligent Systems.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-base sm:text-lg text-[#6b6154] dark:text-[#c7bfa8] max-w-2xl leading-relaxed"
            >
              Computer Science engineer (Class of 2027) building{' '}
              <span className="text-[#2c251d] dark:text-[#fefae0] font-medium">
                on-device Computer Vision
              </span>
              ,{' '}
              <span className="text-[#2c251d] dark:text-[#fefae0] font-medium">
                LangGraph AI Co-Pilots
              </span>
              , and{' '}
              <span className="text-[#2c251d] dark:text-[#fefae0] font-medium">
                sub-millisecond FastAPI &amp; Django architectures
              </span>{' '}
              in Bengaluru, India.
            </motion.p>

            {/* Quick Location & Email Pills (No Phone Number) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#6b6154] dark:text-[#c7bfa8]"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20">
                <MapPin className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" />
                <span>Bengaluru, India</span>
              </div>
              <a
                href="mailto:bharat.workspace974@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 hover:border-[#d4a373] hover:text-[#2c251d] dark:hover:text-[#fefae0] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" />
                <span>bharat.workspace974@gmail.com</span>
              </a>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton
                href="#projects"
                strength={0.3}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#2c251d] dark:bg-[#d4a373] text-white dark:text-zinc-950 font-heading font-bold text-sm tracking-wide hover:bg-emerald-600 dark:hover:bg-[#d4a373] transition-all shadow-lg shadow-emerald-500/10"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </MagneticButton>

              <MagneticButton
                href="https://github.com/Strangemortal"
                target="_blank"
                strength={0.25}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#faedcd] dark:bg-[#211e1a] text-[#2c251d] dark:text-[#fefae0] font-heading font-semibold text-sm hover:border-[#d4a373] transition-all"
              >
                <GithubIcon className="w-4 h-4 text-[#4a3f33] dark:text-[#e9edc9]" />
                <span>GitHub</span>
              </MagneticButton>

              <MagneticButton
                href="https://www.linkedin.com/in/bbhushank/"
                target="_blank"
                strength={0.25}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#faedcd] dark:bg-[#211e1a] text-[#2c251d] dark:text-[#fefae0] font-heading font-semibold text-sm hover:border-[#d4a373] transition-all"
              >
                <LinkedinIcon className="w-4 h-4 text-[#b57c46] dark:text-[#d4a373]" />
                <span>LinkedIn</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Avatar Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <InteractiveAvatar />
          </motion.div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <ScrollReveal yOffset={24} amount={0.1}>
        <TechMarquee />
      </ScrollReveal>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal direction="right" xOffset={-25} yOffset={20} className="lg:col-span-8">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#9c6631] dark:text-[#d4a373] text-xs font-mono font-semibold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5" /> Professional Focus
              </div>
              <AvatarBuddy
                defaultPose="thinking"
                hoverPose="coding"
                clickPose="thumbsup"
                label="Always exploring"
                hoverLabel="Python • FastAPI • CV"
                size="sm"
              />
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-black tracking-tight mb-6 text-[#2c251d] dark:text-[#fefae0]">
              Building resilient AI &amp; full-stack software.
            </h2>

            <div className="space-y-4 text-[#6b6154] dark:text-[#c7bfa8] text-base leading-relaxed">
              <p>
                I am a Computer Science engineering student at Dayananda Sagar Academy of Technology and Management (graduating 2027) with hands-on experience building Python-based AI applications, computer vision systems, full-stack web platforms, and machine learning pipelines.
              </p>
              <p>
                From engineering{' '}
                <span className="text-[#2c251d] dark:text-[#fefae0] font-medium underline decoration-[#d4a373] underline-offset-4">
                  on-device computer vision and surveillance models
                </span>{' '}
                to architecting LLM-driven co-pilots with{' '}
                <span className="text-[#2c251d] dark:text-[#fefae0] font-medium underline decoration-[#ccd5ae] underline-offset-4">
                  LangGraph &amp; FastAPI
                </span>
                , my work centers on sub-millisecond efficiency, defensive security, and scalable automation.
              </p>
              <p>
                I also actively mentor students in robotics and Linux systems, organize college hackathons through DSATM Maker Space, and publish peer-reviewed systems research.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" xOffset={25} yOffset={20} className="lg:col-span-4">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-4">
              <div className="p-5 rounded-2xl bg-[#faedcd] dark:bg-[#211e1a] border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/20 flex flex-col lg:flex-row lg:items-center lg:justify-between text-center lg:text-left">
                <div className="text-[11px] font-mono text-[#7a6f60] dark:text-[#c7bfa8] uppercase">
                  Graduation
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-black text-[#b57c46] dark:text-[#d4a373] mt-1 lg:mt-0">
                  2027
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#faedcd] dark:bg-[#211e1a] border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/20 flex flex-col lg:flex-row lg:items-center lg:justify-between text-center lg:text-left">
                <div className="text-[11px] font-mono text-[#7a6f60] dark:text-[#c7bfa8] uppercase">
                  B.Tech CGPA
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-black text-[#2c251d] dark:text-[#fefae0] mt-1 lg:mt-0">
                  8.15
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#faedcd] dark:bg-[#211e1a] border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/20 flex flex-col lg:flex-row lg:items-center lg:justify-between text-center lg:text-left">
                <div className="text-[11px] font-mono text-[#7a6f60] dark:text-[#c7bfa8] uppercase">
                  Publications
                </div>
                <div className="text-2xl sm:text-3xl font-heading font-black text-[#6b7843] dark:text-[#ccd5ae] mt-1 lg:mt-0">
                  2x
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WORK EXPERIENCE SECTION */}
      <section
        id="experience"
        className="py-24 px-6 md:px-12 lg:px-20 relative z-10 border-y border-[#ccd5ae] dark:border-[#ccd5ae]/15 bg-[#e9edc9]/55 dark:bg-[#1c1915]/80"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal yOffset={28}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#9c6631] dark:text-[#d4a373] text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                  <Briefcase className="w-3.5 h-3.5" /> Industry &amp; Mentorship
                </div>
                <h2 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-[#2c251d] dark:text-[#fefae0]">
                  Work Experience
                </h2>
              </div>
              <div className="flex flex-col sm:items-end gap-3">
                <AvatarBuddy
                  defaultPose="focused"
                  hoverPose="thumbsup"
                  clickPose="excited"
                  label="Shipping systems"
                  hoverLabel="SAI Vision • SkillCraft"
                  size="sm"
                />
                <p className="text-[#6b6154] dark:text-[#c7bfa8] font-mono text-xs sm:text-sm max-w-md sm:text-right">
                  Production computer vision engineering, backend API development, robotics mentorship, and embedded systems.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-6">
            {experiences.map((exp, index) => (
              <ScrollReveal
                key={exp.company + exp.role}
                delay={index * 0.08}
                yOffset={30}
                amount={0.1}
                className="h-full"
              >
                <TiltCard
                  spotlightColor={exp.spotlight}
                  className="h-full bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 hover:border-[#d4a373] transition-all flex flex-col justify-between group"
                >
                  <div className="p-7 sm:p-8 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3.5">
                          <div className="p-3 rounded-2xl bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 group-hover:scale-105 transition-transform">
                            {exp.icon}
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] text-[#9c6631] dark:text-[#d4a373]">
                              {exp.type}
                            </span>
                            <h3 className="text-lg sm:text-xl font-heading font-bold text-[#2c251d] dark:text-[#fefae0] mt-1">
                              {exp.company}
                            </h3>
                          </div>
                        </div>

                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-[#fefae0] dark:bg-[#161412] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-zinc-600 dark:text-zinc-300 hover:border-[#d4a373] hover:text-[#9c6631] dark:hover:text-[#d4a373] transition-all shrink-0"
                        >
                          <span className="hidden sm:inline">{exp.linkLabel}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="mb-5 pb-4 border-b border-[#ccd5ae]/60 dark:border-[#ccd5ae]/10">
                        <div className="text-base font-heading font-semibold text-[#9c6631] dark:text-[#d4a373] mb-2">
                          {exp.role}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#7a6f60] dark:text-[#c7bfa8]">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#b57c46] dark:text-[#d4a373]" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#6b7843] dark:text-[#ccd5ae]" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-2.5 mb-6">
                        {exp.description.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm text-[#6b6154] dark:text-[#c7bfa8] leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373] mt-2 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#ccd5ae]/60 dark:border-[#ccd5ae]/10">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#fefae0] dark:bg-[#161412] text-[#4a3f33] dark:text-[#e9edc9]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto relative z-10">
        <ScrollReveal yOffset={28}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
            <div className="flex items-center gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#9c6631] dark:text-[#d4a373] text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                  <FolderGit2 className="w-3.5 h-3.5" /> Selected Work
                </div>
                <h2 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-[#2c251d] dark:text-[#fefae0]">
                  Engineered Systems
                </h2>
                <p className="text-[#7a6f60] dark:text-[#c7bfa8] text-xs sm:text-sm mt-2 font-mono">
                  github.com/Strangemortal
                </p>
              </div>
              <AvatarBuddy
                defaultPose="coding"
                hoverPose="excited"
                clickPose="cool"
                size="md"
                className="hidden sm:inline-flex"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#faedcd] dark:bg-[#211e1a] border-[1.5px] border-[#ccd5ae] dark:border-[#ccd5ae]/20 shadow-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={(e) => {
                    setSelectedCategory(cat);
                    const rect = e.currentTarget.getBoundingClientRect();
                    triggerSakuga(rect.left + rect.width / 2, rect.top + rect.height / 2, 'sparkle');
                  }}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-mono transition-colors ${
                    selectedCategory === cat
                      ? 'text-white dark:text-zinc-950 font-bold'
                      : 'text-[#6b6154] dark:text-[#c7bfa8] hover:text-[#2c251d] dark:hover:text-[#fefae0]'
                  }`}
                >
                  {selectedCategory === cat && (
                    <motion.div
                      layoutId="activeFilterTab"
                      className="absolute inset-0 bg-[#2c251d] dark:bg-[#d4a373] rounded-full"
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <ScrollReveal
                key={project.title}
                delay={(index % 3) * 0.08}
                yOffset={30}
                amount={0.1}
                className="h-full"
              >
                <TiltCard
                  spotlightColor={project.spotlight}
                  className="h-full bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 hover:border-[#d4a373] transition-all flex flex-col justify-between group"
                >
                  <div className="p-7 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-5">
                        <div className="p-3 rounded-2xl bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20">
                          {project.icon}
                        </div>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2.5 rounded-full bg-[#fefae0] dark:bg-[#161412] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-950 dark:hover:bg-[#d4a373] hover:text-white dark:hover:text-zinc-950 transition-all"
                          aria-label={`View ${project.title} on GitHub`}
                          title="View on GitHub"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>

                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-[#9c6631] dark:text-[#d4a373] uppercase">
                          {project.category}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">•</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] text-[#4a3f33] dark:text-[#e9edc9]">
                          {project.badge}
                        </span>
                      </div>

                      <h3 className="text-xl font-heading font-bold mb-2.5 text-[#2c251d] dark:text-[#fefae0] group-hover:text-[#9c6631] dark:group-hover:text-[#d4a373] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-[#6b6154] dark:text-[#c7bfa8] text-sm leading-relaxed mb-5">
                        {project.desc}
                      </p>

                      <div className="mb-5 p-2.5 rounded-xl bg-[#fefae0] dark:bg-[#161412]/90 border border-[#ccd5ae]/70 dark:border-[#ccd5ae]/15 text-xs font-mono text-[#9c6631] dark:text-[#d4a373] flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 shrink-0" />
                        <span>{project.metrics}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#ccd5ae]/60 dark:border-[#ccd5ae]/10">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#fefae0] dark:bg-[#161412] text-[#4a3f33] dark:text-[#e9edc9]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* TECHNICAL SKILLS SECTION */}
      <section
        id="skills"
        className="py-24 px-6 md:px-12 lg:px-20 relative z-10 border-t border-[#ccd5ae] dark:border-[#ccd5ae]/15 bg-[#e9edc9]/55 dark:bg-[#1c1915]/80"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal yOffset={28}>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#9c6631] dark:text-[#d4a373] text-xs font-mono font-semibold uppercase tracking-wider mb-4">
                  <Boxes className="w-3.5 h-3.5" /> Technical Arsenal
                </div>
                <h2 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-[#2c251d] dark:text-[#fefae0]">
                  Technical Skills
                </h2>
              </div>
              <div className="flex flex-col sm:items-end gap-3">
                <AvatarBuddy
                  defaultPose="shrug"
                  hoverPose="cool"
                  clickPose="thumbsup"
                  label="Full-stack + AI"
                  hoverLabel="Ready to deploy!"
                  size="sm"
                />
                <p className="text-[#6b6154] dark:text-[#c7bfa8] font-mono text-xs sm:text-sm max-w-md sm:text-right">
                  Frameworks, distributed systems, computer vision, and defensive security tooling.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, index) => (
              <ScrollReveal
                key={group.category}
                delay={(index % 3) * 0.06}
                yOffset={24}
                amount={0.1}
                className="h-full"
              >
                <TiltCard
                  spotlightColor="rgba(212, 163, 115, 0.14)"
                  className="h-full bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 hover:border-[#d4a373] transition-all group"
                >
                  <div className="p-7">
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-3 rounded-2xl bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 group-hover:scale-105 transition-transform">
                        {group.icon}
                      </div>
                      <span className="text-[11px] font-mono text-zinc-400 font-semibold">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-heading font-bold text-[#2c251d] dark:text-[#fefae0] mb-4">
                      {group.category}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((s) => (
                        <span
                          key={s}
                          className="text-xs font-mono px-3 py-1.5 rounded-xl border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#fefae0] dark:bg-[#161412] text-[#2c251d] dark:text-[#faedcd]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION & ACHIEVEMENTS SECTION */}
      <section
        id="achievements"
        className="py-24 px-6 md:px-12 lg:px-20 max-w-6xl mx-auto relative z-10"
      >
        <ScrollReveal yOffset={28}>
          <div className="text-center mb-14 flex flex-col items-center">
            <AvatarBuddy
              defaultPose="excited"
              hoverPose="laughing"
              clickPose="thumbsup"
              label="IEEE & IJCA Author"
              hoverLabel="2nd Prize Cipher Quest!"
              size="md"
              className="mb-4"
            />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#9c6631] dark:text-[#d4a373] text-xs font-mono font-semibold uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" /> Academics &amp; Recognitions
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-[#2c251d] dark:text-[#fefae0]">
              Education &amp; Milestones
            </h2>
          </div>
        </ScrollReveal>

        {/* Education Spotlight */}
        <ScrollReveal yOffset={24} className="mb-8">
          <div className="p-7 sm:p-9 rounded-[28px] bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-[#d4a373] transition-colors">
            <div className="flex items-start gap-5">
              <div className="p-4 rounded-2xl bg-[#e9edc9] dark:bg-[#2c2721] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#b57c46] dark:text-[#d4a373]">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] text-[#9c6631] dark:text-[#d4a373] uppercase font-semibold">
                    Undergraduate
                  </span>
                  <span className="text-xs font-mono text-[#7a6f60] dark:text-[#c7bfa8]">
                    Expected 2027
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#2c251d] dark:text-[#fefae0]">
                  Dayananda Sagar Academy of Technology and Management
                </h3>
                <div className="text-sm sm:text-base text-[#9c6631] dark:text-[#d4a373] font-semibold mt-1">
                  B.Tech in Computer Science and Engineering
                </div>
                <div className="text-xs font-mono text-[#7a6f60] dark:text-[#c7bfa8] mt-1">
                  Bengaluru, India • Academic Standing:{' '}
                  <span className="font-bold text-[#2c251d] dark:text-[#fefae0]">CGPA 8.15 / 10</span>
                </div>
              </div>
            </div>

            <a
              href="https://dsatm.edu.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[#fefae0] dark:bg-[#161412] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-[#2c251d] dark:text-[#faedcd] hover:border-[#d4a373] transition-all shrink-0"
            >
              <span>Institution Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </ScrollReveal>

        {/* Achievements List */}
        <div className="grid gap-4">
          {achievements.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.08} yOffset={24} amount={0.1}>
              <motion.div
                whileHover={{ y: -2 }}
                className="group flex flex-col md:flex-row items-start md:items-center justify-between gap-5 bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 rounded-[24px] p-6 sm:p-7 hover:border-[#d4a373] transition-all"
              >
                <div className="flex items-start md:items-center gap-5">
                  <div className="text-[#b57c46] dark:text-[#d4a373] font-mono font-black text-2xl opacity-50 group-hover:opacity-100 transition-opacity">
                    0{index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-heading font-bold text-[#2c251d] dark:text-[#fefae0]">
                        {item.title}
                      </h3>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#e9edc9] dark:bg-[#2c2721] text-[#9c6631] dark:text-[#d4a373] uppercase font-semibold">
                        {item.tag}
                      </span>
                    </div>
                    <div className="text-[#7a6f60] dark:text-[#c7bfa8] text-xs mb-1.5 tracking-wider uppercase font-mono font-semibold">
                      {item.place}
                    </div>
                    <p className="text-[#6b6154] dark:text-[#c7bfa8] leading-relaxed text-sm max-w-3xl">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-[#fefae0] dark:bg-[#161412] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 text-zinc-600 dark:text-zinc-300 hover:border-[#d4a373] hover:text-[#9c6631] dark:hover:text-[#d4a373] transition-colors self-end md:self-center shrink-0"
                  title="View related link"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION (NO PHONE NUMBER) */}
      <section
        id="contact"
        className="py-28 px-6 relative overflow-hidden z-10 text-center border-t border-[#ccd5ae] dark:border-[#ccd5ae]/15 bg-[#faedcd]/65 dark:bg-[#1c1915]/85"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#e9edc9] dark:bg-[#2c2721] blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <ScrollReveal yOffset={30}>
            <div className="flex justify-center mb-6">
              <AvatarBuddy
                defaultPose="welcome"
                hoverPose="heart"
                clickPose="excited"
                label="Open to AI & SWE Roles"
                hoverLabel="Let’s collaborate!"
                size="lg"
              />
            </div>

            <h2 className="text-5xl sm:text-7xl md:text-8xl font-heading font-black tracking-tight mb-6 leading-none text-[#2c251d] dark:text-[#fefae0]">
              LET&apos;S{' '}
              <span className="bg-gradient-to-r from-[#b57c46] via-[#d4a373] to-[#6b7843] dark:from-[#d4a373] dark:to-[#ccd5ae] bg-clip-text text-transparent">
                BUILD
              </span>
              .
            </h2>

            <p className="text-[#6b6154] dark:text-[#c7bfa8] text-base sm:text-lg max-w-xl mx-auto mb-10">
              Available for software engineering roles, computer vision research, AI development, and innovative systems collaborations.
            </p>

            <div className="flex flex-col items-center gap-8">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <MagneticButton
                  href="mailto:bharat.workspace974@gmail.com"
                  strength={0.35}
                  className="group inline-flex items-center gap-3 px-9 py-4.5 rounded-2xl bg-[#2c251d] dark:bg-[#d4a373] text-white dark:text-zinc-950 font-heading font-black text-base hover:bg-emerald-600 dark:hover:bg-[#d4a373] transition-all shadow-xl"
                >
                  <Mail className="w-5 h-5" />
                  <span>Send an Email</span>
                  <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </MagneticButton>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-6 py-4.5 rounded-2xl border border-[#ccd5ae] dark:border-[#ccd5ae]/20 bg-[#faedcd] dark:bg-[#211e1a] text-[#2c251d] dark:text-[#faedcd] font-mono text-xs font-semibold hover:border-[#d4a373] transition-all"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>bharat.workspace974@gmail.com</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <MagneticButton
                  href="https://github.com/Strangemortal"
                  target="_blank"
                  strength={0.3}
                  className="p-4 rounded-2xl bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 hover:border-[#d4a373] text-[#2c251d] dark:text-[#faedcd] transition-all"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                >
                  <GithubIcon className="w-5 h-5" />
                </MagneticButton>

                <MagneticButton
                  href="https://www.linkedin.com/in/bbhushank/"
                  target="_blank"
                  strength={0.3}
                  className="p-4 rounded-2xl bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 hover:border-[#d4a373] text-[#b57c46] dark:text-[#d4a373] transition-all"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </MagneticButton>

                <MagneticButton
                  href="mailto:bharat.workspace974@gmail.com"
                  strength={0.3}
                  className="p-4 rounded-2xl bg-[#faedcd] dark:bg-[#211e1a] border border-[#ccd5ae] dark:border-[#ccd5ae]/20 hover:border-[#d4a373] text-[#2c251d] dark:text-[#faedcd] transition-all"
                  aria-label="Email Bharat"
                  title="bharat.workspace974@gmail.com"
                >
                  <Mail className="w-5 h-5" />
                </MagneticButton>
              </div>

              <div className="text-xs font-mono text-[#7a6f60] dark:text-[#c7bfa8]">
                Bengaluru, India • bharat.workspace974@gmail.com
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-[#ccd5ae] dark:border-[#ccd5ae]/15 text-center relative z-10 bg-[#faedcd]/80 dark:bg-[#161412]">
        <div className="flex items-center justify-center gap-3">
          <AvatarBuddy
            defaultPose="wave"
            hoverPose="yawn"
            clickPose="heart"
            size="xs"
          />
          <p className="text-[#7a6f60] dark:text-[#a89f8c] text-[11px] font-mono tracking-[0.2em] uppercase">
            &copy; {new Date().getFullYear()} Bharat Bhushan • AI Engineer &amp; Software Developer • Bengaluru, India
          </p>
        </div>
      </footer>
    </div>
  );
}

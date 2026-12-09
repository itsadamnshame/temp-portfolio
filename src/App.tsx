import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Copy,
  Check,
  Terminal,
  Database,
  Server,
  Code2,
  GraduationCap,
  Award,
  Users,
  FolderPlus,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Calendar,
  Layers
} from 'lucide-react';

/**
 * Portfolio Data Configuration
 * Populated with verified details from Adam Benedict San Luis's CV & background.
 * Projects array is intentionally kept empty with placeholder slots per user request.
 */
const PORTFOLIO_DATA = {
  personal: {
    name: 'Adam Benedict San Luis',
    shortName: 'adam.sl',
    role: 'Data Science Intern & CS Undergraduate',
    location: 'Ortigas Center, Pasig City, Metro Manila',
    email: 'ab8.dc.8sl@gmail.com',
    phone: '09777385822',
    phoneFormatted: '+63 977 738 5822',
    linkedin: 'https://www.linkedin.com/in/adam-benedict-san-luis-462832449',
    linkedinHandle: 'in/adam-benedict-san-luis-462832449',
    summary:
      'Fourth-year Computer Science undergraduate specializing in Data Science at FEU Institute of Technology with a strong foundation in time-series forecasting, Python, and full-stack API pipelines. Experienced in handling corporate transactional data and building scalable backend architectures.',
    availability: 'Open to Data Science & Software Engineering Opportunities'
  },
  projectSlots: [
    { id: '01', label: 'Project Slot 01', status: 'Pending Upload' },
    { id: '02', label: 'Project Slot 02', status: 'Pending Upload' },
    { id: '03', label: 'Project Slot 03', status: 'Pending Upload' }
  ],
  skillCategories: [
    {
      id: 'data-science',
      title: 'Data Science & Analytics',
      icon: Database,
      accent: 'from-cyan-500/20 to-blue-500/20',
      skills: [
        'Time-Series Analysis (SARIMA, Prophet)',
        'NLP Foundations (Tokenization, TF-IDF, Vector Embeddings)',
        'Pandas',
        'NumPy',
        'Scikit-Learn'
      ]
    },
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: Code2,
      accent: 'from-indigo-500/20 to-purple-500/20',
      skills: ['Python', 'SQL', 'JavaScript', 'PHP']
    },
    {
      id: 'backend-infra',
      title: 'Backend, Web & Infrastructure',
      icon: Server,
      accent: 'from-emerald-500/20 to-teal-500/20',
      skills: [
        'FastAPI',
        'Node.js',
        'HTML5',
        'CSS3',
        'Git',
        'Linux / Ubuntu',
        'Docker',
        'Cloudflare Tunnels',
        'Oracle VM VirtualBox'
      ]
    }
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      specialization: 'Specialization in Data Science',
      institution: 'FEU Institute of Technology',
      location: 'Manila, National Capital Region',
      period: '01/2023 â€“ Present',
      expectedGraduation: 'Expected Graduation: May 2027'
    }
  ],
  certifications: [
    {
      title: 'Information Technology Specialist in Python',
      issuer: 'CertNexus / Certiport',
      category: 'Programming & Data'
    },
    {
      title: 'PMI Project Management Ready',
      issuer: 'Project Management Institute (PMI) / Certiport',
      category: 'Project Management'
    }
  ],
  leadership: [
    {
      role: 'Technicals Committee',
      organization: 'Dev Day â€” FEU Institute of Technology',
      period: '11/2026',
      highlights: [
        'Managed presentation systems and audiovisual transitions for industry guest speakers during the conference.',
        'Coordinated live visual cues and stage deck operations for the thesis awarding ceremony.'
      ]
    },
    {
      role: 'Junior Officer, Partnerships Committee',
      organization: 'Junior Philippine Computer Society â€“ FEU Tech (JPCS FEU Tech)',
      period: '09/2024 â€“ 07/2025',
      highlights: [
        'Helped secure sponsorships and external support for major organization events such as DeCrypt & DecDe and Reboot & Map.',
        'Collaborated with team members to manage stakeholder relations and coordinate logistics for student tech initiatives.'
      ]
    }
  ]
};

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSkillFilter, setActiveSkillFilter] = useState('all');

  // Synchronize smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
      } catch (err) {
        console.error('Copy fallback failed', err);
      }
      textArea.remove();
    }

    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const filteredSkillCategories =
    activeSkillFilter === 'all'
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((cat) => cat.id === activeSkillFilter);

  // Theme-adaptive utility tokens
  const theme = {
    bg: darkMode ? 'bg-[#0B0F17] text-slate-100' : 'bg-slate-50 text-slate-900',
    navBg: darkMode
      ? 'bg-[#0B0F17]/80 border-slate-800/80'
      : 'bg-white/85 border-slate-200/80',
    card: darkMode
      ? 'bg-[#111827]/70 border-slate-800/90 hover:border-slate-700'
      : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-sm',
    dashedCard: darkMode
      ? 'bg-[#0F1623]/50 border-slate-800 hover:border-indigo-500/40'
      : 'bg-white/70 border-slate-300 hover:border-indigo-400',
    subText: darkMode ? 'text-slate-400' : 'text-slate-600',
    mutedText: darkMode ? 'text-slate-500' : 'text-slate-400',
    pill: darkMode
      ? 'bg-slate-800/80 text-slate-200 border-slate-700/80'
      : 'bg-slate-100 text-slate-800 border-slate-200',
    accentBadge: darkMode
      ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
      : 'bg-indigo-50 text-indigo-700 border-indigo-200',
    buttonPrimary: darkMode
      ? 'bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/20'
      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/15',
    buttonSecondary: darkMode
      ? 'bg-slate-800/90 hover:bg-slate-800 text-slate-200 border-slate-700'
      : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200 shadow-xs'
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans antialiased ${theme.bg}`}>
      {/* Subtle Ambient Background Grid & Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            darkMode ? 'bg-indigo-600' : 'bg-indigo-300'
          }`}
        />
        <div
          className={`absolute top-1/3 -left-40 w-96 h-96 rounded-full blur-3xl opacity-15 ${
            darkMode ? 'bg-cyan-500' : 'bg-cyan-200'
          }`}
        />
      </div>

      {/* Sticky Top Navigation */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${theme.navBg}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#about"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight group"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-sm">
              AS
            </span>
            <span className="group-hover:text-indigo-400 transition-colors">
              {PORTFOLIO_DATA.personal.shortName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Theme Toggle & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle color theme"
              className={`p-2.5 rounded-lg border transition-colors ${theme.buttonSecondary}`}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className={`md:hidden p-2.5 rounded-lg border transition-colors ${theme.buttonSecondary}`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-b px-4 pt-2 pb-4 space-y-1 ${
              darkMode ? 'bg-[#0B0F17] border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  darkMode
                    ? 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-24 sm:space-y-28">
        {/* 1. HERO / ABOUT SECTION */}
        <section id="about" className="scroll-mt-24">
          <div className="space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-medium bg-emerald-500/10 border-emerald-500/25 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {PORTFOLIO_DATA.personal.availability}
            </div>

            {/* Name & Role */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {PORTFOLIO_DATA.personal.name}
              </h1>
              <p className="text-lg sm:text-2xl font-medium bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                {PORTFOLIO_DATA.personal.role}
              </p>
            </div>

            {/* Location & Academic Tag */}
            <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm ${theme.subText}`}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                {PORTFOLIO_DATA.personal.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                FEU Institute of Technology (BSCS â€“ Data Science)
              </span>
            </div>

            {/* Executive Summary */}
            <p className={`max-w-3xl text-base sm:text-lg leading-relaxed ${theme.subText}`}>
              {PORTFOLIO_DATA.personal.summary}
            </p>

            {/* Primary Action Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${theme.buttonPrimary}`}
              >
                <Mail className="w-4 h-4" />
                Get in Touch
              </a>

              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${theme.buttonSecondary}`}
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <button
                onClick={() => handleCopy(PORTFOLIO_DATA.personal.email, 'email')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-mono transition-all ${theme.buttonSecondary}`}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 opacity-75" />
                    <span>{PORTFOLIO_DATA.personal.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* 2. PROJECTS SECTION (INTENTIONALLY EMPTY PLACEHOLDER SLOTS) */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Projects</h2>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-mono ${theme.accentBadge}`}
                >
                  <Sparkles className="w-3 h-3" />
                  Updating Soon
                </span>
              </div>
              <p className={`mt-1.5 text-sm sm:text-base ${theme.subText}`}>
                Dedicated showcase slots prepared for upcoming Data Science, Machine Learning, and Full-Stack builds.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PORTFOLIO_DATA.projectSlots.map((slot) => (
              <div
                key={slot.id}
                className={`rounded-2xl border-2 border-dashed p-6 sm:p-7 flex flex-col items-center justify-center text-center min-h-[220px] transition-colors ${theme.dashedCard}`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 border ${
                    darkMode
                      ? 'bg-slate-800/70 border-slate-700 text-slate-400'
                      : 'bg-slate-100 border-slate-200 text-slate-500'
                  }`}
                >
                  <FolderPlus className="w-5 h-5" />
                </div>

                <span className="font-mono text-xs uppercase tracking-wider text-indigo-400 mb-1">
                  {slot.label}
                </span>
                <h3 className="text-base font-semibold">Coming Soon</h3>
                <p className={`mt-1.5 text-xs max-w-[220px] leading-relaxed ${theme.mutedText}`}>
                  Repository link, architecture notes, and live deployment will be published here.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Technical Skills</h2>
              <p className={`mt-1.5 text-sm sm:text-base ${theme.subText}`}>
                Core stack across statistical modeling, data pipelines, and backend infrastructure.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All' },
                { id: 'data-science', label: 'Data Science' },
                { id: 'languages', label: 'Languages' },
                { id: 'backend-infra', label: 'Backend & Infra' }
              ].map((tab) => {
                const isActive = activeSkillFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSkillFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                      isActive
                        ? 'bg-indigo-500 text-white border-indigo-500'
                        : `${theme.buttonSecondary}`
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 ${
              filteredSkillCategories.length > 1 ? 'md:grid-cols-3' : 'md:grid-cols-1'
            } gap-5`}
          >
            {filteredSkillCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={category.id}
                  className={`rounded-2xl border p-6 transition-all ${theme.card}`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.accent} border border-indigo-500/20 flex items-center justify-center`}
                    >
                      <IconComponent className="w-5 h-5 text-indigo-400" />
                    </div>
                    <h3 className="font-semibold text-base leading-snug">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-mono ${theme.pill}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. EDUCATION & CERTIFICATIONS SECTION */}
        <section id="education" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Education & Certifications</h2>
            <p className={`mt-1.5 text-sm sm:text-base ${theme.subText}`}>
              Academic background and verified industry credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Education Card */}
            <div className={`lg:col-span-7 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between ${theme.card}`}>
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-indigo-400" />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono ${theme.accentBadge}`}
                  >
                    <Calendar className="w-3 h-3" />
                    {PORTFOLIO_DATA.education[0].period}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold leading-snug">
                    {PORTFOLIO_DATA.education[0].degree}
                  </h3>
                  <p className="text-sm font-medium text-cyan-400 mt-1">
                    {PORTFOLIO_DATA.education[0].specialization}
                  </p>
                </div>

                <div className={`text-sm space-y-1 ${theme.subText}`}>
                  <p className="font-medium">{PORTFOLIO_DATA.education[0].institution}</p>
                  <p className="text-xs">{PORTFOLIO_DATA.education[0].location}</p>
                </div>
              </div>

              <div
                className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-mono ${
                  darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                }`}
              >
                <span>Status: 4th Year Undergraduate</span>
                <span className="text-indigo-400">{PORTFOLIO_DATA.education[0].expectedGraduation}</span>
              </div>
            </div>

            {/* Certifications Stack */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {PORTFOLIO_DATA.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className={`flex-1 rounded-2xl border p-5 sm:p-6 flex items-start gap-4 transition-all ${theme.card}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Award className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-400">
                      {cert.category}
                    </span>
                    <h3 className="font-semibold text-base leading-snug">{cert.title}</h3>
                    <p className={`text-xs ${theme.subText}`}>{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. LEADERSHIP & VOLUNTEERING SECTION */}
        <section id="leadership" className="scroll-mt-24 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Leadership & Volunteering</h2>
            <p className={`mt-1.5 text-sm sm:text-base ${theme.subText}`}>
              Student organization leadership, partnerships, and technical event operations.
            </p>
          </div>

          <div className="space-y-4">
            {PORTFOLIO_DATA.leadership.map((item, idx) => (
              <div key={idx} className={`rounded-2xl border p-6 sm:p-7 transition-all ${theme.card}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-start sm:items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base sm:text-lg">{item.role}</h3>
                      <p className="text-sm text-cyan-400 font-medium">{item.organization}</p>
                    </div>
                  </div>

                  <span
                    className={`self-start sm:self-center px-3 py-1 rounded-full border text-xs font-mono ${theme.pill}`}
                  >
                    {item.period}
                  </span>
                </div>

                <ul className={`space-y-2 text-sm leading-relaxed pl-1 ${theme.subText}`}>
                  {item.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24">
          <div
            className={`rounded-3xl border p-6 sm:p-10 relative overflow-hidden ${
              darkMode
                ? 'bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#111827] border-slate-800'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-indigo-400">
                <Terminal className="w-4 h-4" />
                <span>CONTACT & CONNECT</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Letâ€™s connect on Data Science & Engineering roles
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${theme.subText}`}>
                Based in Ortigas Center, Pasig City. Reach out directly via email, phone, or LinkedIn for internship opportunities and technical collaborations.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Email Card */}
              <div className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${theme.card}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-indigo-400">Email</span>
                  <button
                    onClick={() => handleCopy(PORTFOLIO_DATA.personal.email, 'email')}
                    aria-label="Copy email address"
                    className={`p-1.5 rounded-lg border text-xs transition-colors ${theme.buttonSecondary}`}
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                  className="text-sm font-medium truncate hover:text-indigo-400 transition-colors"
                >
                  {PORTFOLIO_DATA.personal.email}
                </a>
              </div>

              {/* Phone Card */}
              <div className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${theme.card}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400">Mobile</span>
                  <button
                    onClick={() => handleCopy(PORTFOLIO_DATA.personal.phone, 'phone')}
                    aria-label="Copy phone number"
                    className={`p-1.5 rounded-lg border text-xs transition-colors ${theme.buttonSecondary}`}
                  >
                    {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <a
                  href={`tel:${PORTFOLIO_DATA.personal.phone}`}
                  className="text-sm font-medium hover:text-cyan-400 transition-colors"
                >
                  {PORTFOLIO_DATA.personal.phoneFormatted}
                </a>
              </div>

              {/* LinkedIn Card */}
              <div className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${theme.card}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-sky-400">LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </div>
                <a
                  href={PORTFOLIO_DATA.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium truncate hover:text-sky-400 transition-colors"
                >
                  {PORTFOLIO_DATA.personal.linkedinHandle}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`border-t py-8 px-4 sm:px-6 lg:px-8 text-xs font-mono ${
          darkMode ? 'border-slate-800/80 text-slate-500' : 'border-slate-200 text-slate-500'
        }`}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>Â© {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Ortigas Center, Pasig City</span>
            <span>â€¢</span>
            <span>Built for Vercel</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

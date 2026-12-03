import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Terminal,
  Cpu,
  Code2,
  Smartphone,
  Server,
  Wrench,
  Briefcase,
  CheckCircle,
  FolderGit2,
  ArrowUpRight,
  Quote,
  Plus,
  Star,
  GraduationCap,
  Palette,
  Menu,
  X,
  Github,
} from 'lucide-react';

const THEMES = [
  {
    name: 'Cyber Cyan',
    bg: 'bg-[#070B14]',
    navBg: 'bg-[#070B14]/85',
    cardBg: 'bg-[#0D1322]/90',
    cardHover: 'hover:bg-[#131C31]',
    border: 'border-slate-800/90',
    borderHover: 'hover:border-cyan-500/50',
    accentText: 'text-cyan-400',
    accentHoverText: 'hover:text-cyan-400',
    accentBg: 'bg-cyan-500',
    accentHoverBg: 'hover:bg-cyan-400',
    accentBtnText: 'text-slate-950',
    badgeBg: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300',
    gradient: 'from-cyan-400 via-sky-300 to-indigo-400',
    glow: 'bg-cyan-500/15',
    dotColor: 'rgba(34, 211, 238, 0.06)',
  },
  {
    name: 'Amber Gold',
    bg: 'bg-[#09090B]',
    navBg: 'bg-[#09090B]/85',
    cardBg: 'bg-[#121216]/90',
    cardHover: 'hover:bg-[#19191F]',
    border: 'border-zinc-800',
    borderHover: 'hover:border-amber-500/50',
    accentText: 'text-amber-400',
    accentHoverText: 'hover:text-amber-400',
    accentBg: 'bg-amber-400',
    accentHoverBg: 'hover:bg-amber-300',
    accentBtnText: 'text-zinc-950',
    badgeBg: 'bg-amber-500/10 border-amber-500/25 text-amber-300',
    gradient: 'from-amber-300 via-orange-300 to-yellow-200',
    glow: 'bg-indigo-500/10',
    dotColor: 'rgba(251, 191, 36, 0.06)',
  },
];

const INITIAL_TESTIMONIALS = [
  {
    id: 1,
    name: 'Rohan Sharma',
    role: 'Product Lead, Retail & POS',
    category: 'Mobile & POS',
    rating: 5,
    date: 'Oct 2026',
    quote:
      'Shiv architected our multi-vendor thermal printer SDK across Android and iOS without a hitch. His grasp of hardware edge cases saved us weeks of QA.',
  },
  {
    id: 2,
    name: 'Ananya Verma',
    role: 'Operations Manager',
    category: 'Web App',
    rating: 5,
    date: 'Aug 2026',
    quote:
      'The Customer Visit Report portal transformed how our field sales team logs daily meetings. Fast, intuitive, and rock-solid on every device.',
  },
  {
    id: 3,
    name: 'Vikram Patel',
    role: 'Engineering Manager',
    category: 'Analytics Dashboard',
    rating: 5,
    date: 'Jun 2026',
    quote:
      'Consistently delivers clean, maintainable React and Node.js code. Great communicator who takes full ownership from API integration to final UI polish.',
  },
];

export default function App() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [testimonials, setTestimonials] = useState(() => {
    try {
      const saved = localStorage.getItem('shiv_portfolio_testimonials');
      return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
    } catch {
      return INITIAL_TESTIMONIALS;
    }
  });

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    category: 'Mobile & POS',
    quote: '',
  });

  const theme = THEMES[themeIndex];

  useEffect(() => {
    try {
      localStorage.setItem('shiv_portfolio_testimonials', JSON.stringify(testimonials));
    } catch {
      // Ignore storage quota errors
    }
  }, [testimonials]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('shivkumartripathi36@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddTestimonial = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.quote.trim()) return;

    const newItem = {
      id: Date.now(),
      name: formData.name.trim(),
      role: formData.role.trim() || 'Client / Collaborator',
      category: formData.category,
      rating: 5,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      quote: formData.quote.trim(),
    };

    setTestimonials([newItem, ...testimonials]);
    setFormData({ name: '', role: '', category: 'Mobile & POS', quote: '' });
    setIsModalOpen(false);
  };

  const filteredTestimonials =
    activeCategory === 'All'
      ? testimonials
      : testimonials.filter((t) => t.category === activeCategory);

  return (
    <div
      className={`min-h-screen ${theme.bg} text-white font-sans antialiased transition-colors duration-300 relative`}
      style={{
        backgroundImage: `radial-gradient(${theme.dotColor} 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }}
    >
      {/* Ambient Top Glow */}
      <div
        className={`pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[22rem] rounded-full ${theme.glow} blur-3xl -z-0`}
      />

      {/* Sticky Navigation */}
      <nav className={`sticky top-0 z-40 ${theme.navBg} backdrop-blur-xl border-b ${theme.border}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-bold text-lg">
            <span
              className={`w-9 h-9 rounded-xl ${theme.accentBg} ${theme.accentBtnText} flex items-center justify-center font-black text-sm shadow-md`}
            >
              ST
            </span>
            <span className="text-white">
              Shiv<span className={theme.accentText}>.dev</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            <a href="#skills" className={`text-sm font-medium text-slate-300 ${theme.accentHoverText} transition`}>
              Skills
            </a>
            <a href="#experience" className={`text-sm font-medium text-slate-300 ${theme.accentHoverText} transition`}>
              Experience
            </a>
            <a href="#projects" className={`text-sm font-medium text-slate-300 ${theme.accentHoverText} transition`}>
              Projects
            </a>
            <a href="#testimonials" className={`text-sm font-medium text-slate-300 ${theme.accentHoverText} transition`}>
              Testimonials
            </a>
            <a href="#education" className={`text-sm font-medium text-slate-300 ${theme.accentHoverText} transition`}>
              Education
            </a>

            <button
              onClick={() => setThemeIndex((prev) => (prev + 1) % THEMES.length)}
              title="Switch Color Theme"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${theme.border} ${theme.cardBg} text-xs font-medium text-slate-300 cursor-pointer transition`}
            >
              <Palette className={`w-3.5 h-3.5 ${theme.accentText}`} />
              <span>{theme.name}</span>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className={`${theme.accentBg} ${theme.accentHoverBg} ${theme.accentBtnText} px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer shadow-sm`}
            >
              + Add Review
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setThemeIndex((prev) => (prev + 1) % THEMES.length)}
              className={`p-2 rounded-lg border ${theme.border} ${theme.cardBg}`}
              aria-label="Switch Theme"
            >
              <Palette className={`w-4 h-4 ${theme.accentText}`} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className={`md:hidden px-6 py-4 border-t ${theme.border} ${theme.bg} space-y-3`}>
            {['skills', 'experience', 'projects', 'testimonials', 'education'].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-300 capitalize py-1"
              >
                {section}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsModalOpen(true);
              }}
              className={`w-full ${theme.accentBg} ${theme.accentBtnText} py-2.5 rounded-lg text-sm font-semibold`}
            >
              + Add Review
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold mb-6 ${theme.badgeBg}`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Software Engineering &amp; Consulting Roles</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-4 text-white">
              Hi, I’m{' '}
              <span className={`block sm:inline bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent`}>
                Shiv Kumar Tripathi
              </span>
            </h1>

            <p className={`text-lg sm:text-xl font-semibold ${theme.accentText} mb-5`}>
              Full Stack &amp; Mobile Application Developer
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              Results-driven Full Stack Developer with 5+ years of experience architecting scalable, high-performance web
              and mobile applications. Specialized in React, React Native, Android/iOS development, Node.js, and MongoDB,
              with deep expertise in API design, real-time systems, and POS hardware integrations.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="mailto:shivkumartripathi36@gmail.com"
                className={`inline-flex items-center gap-2 ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentBtnText} font-semibold px-6 py-3.5 rounded-xl transition shadow-lg`}
              >
                <Mail className="w-4 h-4" />
                Hire / Contact Me
              </a>

              <button
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2 ${theme.cardBg} ${theme.cardHover} border ${theme.border} text-white font-medium px-4 py-3.5 rounded-xl transition cursor-pointer`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className={`w-4 h-4 ${theme.accentText}`} />
                    <span className="text-sm">shivkumartripathi36@gmail.com</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <a href="tel:+918299535242" className={`inline-flex items-center gap-1.5 ${theme.accentHoverText} transition`}>
                <Phone className={`w-4 h-4 ${theme.accentText}`} />
                +91 8299535242
              </a>

              <a
                href="https://github.com/Shiv-k-Tripathi"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 ${theme.accentHoverText} transition`}
              >
                <Github className={`w-4 h-4 ${theme.accentText}`} />
                github.com/Shiv-k-Tripathi
              </a>

              <span className="inline-flex items-center gap-1.5">
                <MapPin className={`w-4 h-4 ${theme.accentText}`} />
                Pune, India
              </span>
            </div>
          </div>

          {/* Code Profile Card */}
          <div className="lg:col-span-5">
            <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 shadow-2xl`}>
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/60">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  engineer.profile.ts
                </span>
              </div>

              <pre className="text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto text-slate-300">
                <code>{`const shiv = {
  role: "Full Stack & Mobile Dev",
  experience: "5+ Years",
  company: "Amonex Technology",
  coreStack: [
    "React.js", "React Native",
    "Node.js", "MongoDB"
  ],
  hardwareSDK: [
    "Android / iOS POS",
    "Bluetooth / WiFi / USB"
  ]
};`}</code>
              </pre>

              <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-slate-800/60">
                <div>
                  <p className="text-[11px] uppercase text-slate-400">Experience</p>
                  <p className="text-sm font-bold mt-0.5 text-white">5+ Years</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase text-slate-400">Core Focus</p>
                  <p className="text-sm font-bold mt-0.5 text-white">Web, Mobile &amp; POS</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase text-slate-400">Location</p>
                  <p className="text-sm font-bold mt-0.5 text-white">Pune, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Skills Section */}
        <section id="skills" className={`max-w-6xl mx-auto px-6 py-16 border-t ${theme.border}`}>
          <div className="flex items-center gap-2 mb-2">
            <Cpu className={`w-4 h-4 ${theme.accentText}`} />
            <span className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>Capabilities</span>
          </div>
          <h2 className="text-3xl font-bold mb-10 text-white">Technical Stack &amp; Hardware Integrations</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Frontend',
                icon: Code2,
                items: ['React.js', 'React Native', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Ant Design'],
              },
              {
                title: 'Mobile & Hardware',
                icon: Smartphone,
                items: [
                  'Android Development',
                  'iOS Development',
                  'Thermal Printer SDKs',
                  'Bluetooth / Wi-Fi / USB / LAN',
                ],
              },
              {
                title: 'Backend & Database',
                icon: Server,
                items: ['Node.js', 'Express.js', 'GraphQL', 'MongoDB', 'Mongoose', 'REST APIs'],
              },
              {
                title: 'DevOps & Tools',
                icon: Wrench,
                items: ['Docker', 'Git', 'GitLab', 'CI/CD Pipelines'],
              },
            ].map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className={`${theme.cardBg} border ${theme.border} ${theme.borderHover} rounded-2xl p-6 transition shadow-sm`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${theme.badgeBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${theme.border} text-slate-300`}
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

        {/* Experience Section */}
        <section id="experience" className={`max-w-6xl mx-auto px-6 py-16 border-t ${theme.border}`}>
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className={`w-4 h-4 ${theme.accentText}`} />
            <span className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>Career History</span>
          </div>
          <h2 className="text-3xl font-bold mb-10 text-white">Professional Experience</h2>

          <div className="space-y-6">
            <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 sm:p-8 shadow-sm`}>
              <div
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 mb-6 border-b ${theme.border}`}
              >
                <div>
                  <h3 className="text-2xl font-bold text-white">Full Stack Developer</h3>
                  <p className={`text-sm font-medium mt-1 ${theme.accentText}`}>
                    Amonex Technology Pvt. Ltd. <span className="text-slate-400">• Pune, India</span>
                  </p>
                </div>
                <span
                  className={`self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-bold border ${theme.badgeBg}`}
                >
                  August 2021 – Present
                </span>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Designed and developed cross-platform mobile and web applications using React and React Native.',
                  'Built a unified thermal printer SDK supporting Android and iOS platforms for POS and billing systems.',
                  'Implemented printer connectivity via Bluetooth, USB, Wi-Fi, and LAN, ensuring compatibility across multiple hardware vendors.',
                  'Managed device discovery, pairing, connection lifecycle, and error handling across mobile platforms.',
                  'Optimized print performance for receipts, invoices, and custom layouts in high-volume retail environments.',
                  'Collaborated closely with product, QA, and backend teams within an Agile development workflow.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                    <CheckCircle className={`w-4 h-4 ${theme.accentText} shrink-0 mt-0.5`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className={`max-w-6xl mx-auto px-6 py-16 border-t ${theme.border}`}>
          <div className="flex items-center gap-2 mb-2">
            <FolderGit2 className={`w-4 h-4 ${theme.accentText}`} />
            <span className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>
              Production Systems
            </span>
          </div>
          <h2 className="text-3xl font-bold mb-10 text-white">Featured Projects</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                role: 'App Developer',
                title: 'Recaho POS — Point of Sale System',
                description:
                  'Modular printing SDK for Android and iOS powering retail and restaurant POS billing workflows with seamless multi-vendor thermal printer support.',
                highlights: [
                  'Cross-platform Bluetooth, Wi-Fi, USB & LAN printer discovery and lifecycle management',
                  'Consistent receipt & kitchen ticket rendering across diverse hardware models',
                ],
                tags: ['React Native', 'Android', 'iOS', 'Thermal SDK', 'POS'],
              },
              {
                role: 'Frontend Developer',
                title: 'TBSL CVR — Customer Visit Report System',
                description:
                  'React.js web platform enabling B2B and B2C field sales teams to log, track, and manage customer visits in real time.',
                highlights: [
                  'Reusable form architecture for rapid field data entry and streamlined UX',
                  'Real-time API integration for instant storage and retrieval of visit reports',
                ],
                tags: ['React.js', 'JavaScript', 'Ant Design', 'REST API'],
              },
              {
                role: 'Frontend Developer',
                title: 'Sigma Product — Medical Price Comparison',
                description:
                  'Data-driven pricing intelligence dashboard built to compare medical products and service rates across competitors.',
                highlights: [
                  'Multi-parameter filtering, sorting, and side-by-side price comparison tables',
                  'Actionable market visibility tools supporting competitive pricing decisions',
                ],
                tags: ['React.js', 'TypeScript', 'Data Visualization', 'UI/UX'],
              },
            ].map((project) => (
              <article
                key={project.title}
                className={`${theme.cardBg} border ${theme.border} ${theme.borderHover} rounded-2xl p-6 flex flex-col justify-between transition shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${theme.badgeBg}`}>
                      {project.role}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-2.5 text-white">{project.title}</h3>
                  <p className="text-sm leading-relaxed mb-5 text-slate-400">{project.description}</p>
                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((item) => (
                      <li key={item} className="text-xs flex items-start gap-2 text-slate-300">
                        <span className={`w-1.5 h-1.5 rounded-full ${theme.accentBg} mt-1.5 shrink-0`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`flex flex-wrap gap-1.5 pt-4 border-t ${theme.border}`}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-2.5 py-1 rounded-md border ${theme.border} text-slate-300`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className={`max-w-6xl mx-auto px-6 py-16 border-t ${theme.border}`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Quote className={`w-4 h-4 ${theme.accentText}`} />
                <span className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>Wall of Love</span>
              </div>
              <h2 className="text-3xl font-bold text-white">Client &amp; Team Testimonials</h2>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className={`inline-flex items-center gap-2 self-start sm:self-auto ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentBtnText} text-sm font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer shadow-sm`}
            >
              <Plus className="w-4 h-4" />
              Leave a Testimonial
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {['All', 'Mobile & POS', 'Web App', 'Analytics Dashboard'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                  activeCategory === cat
                    ? `${theme.accentBg} ${theme.accentBtnText} border-transparent`
                    : `${theme.cardBg} text-slate-400 ${theme.border}`
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTestimonials.map((t) => (
              <article
                key={t.id}
                className={`${theme.cardBg} border ${theme.border} ${theme.borderHover} rounded-2xl p-6 flex flex-col justify-between transition shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(t.rating || 5)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-slate-400">{t.category}</span>
                  </div>
                  <p className="text-sm leading-relaxed mb-6 text-slate-300">"{t.quote}"</p>
                </div>

                <div className={`flex items-center justify-between pt-4 border-t ${theme.border}`}>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center font-bold text-sm ${theme.badgeBg}`}
                    >
                      {t.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-white">{t.name}</h3>
                      <p className="text-xs text-slate-400">{t.role}</p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400">{t.date}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className={`max-w-6xl mx-auto px-6 py-16 border-t ${theme.border}`}>
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className={`w-4 h-4 ${theme.accentText}`} />
            <span className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>Academics</span>
          </div>
          <h2 className="text-3xl font-bold mb-8 text-white">Education</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                degree: 'Master of Computer Applications (MCA)',
                institution: 'Pursuing — Graduate Computer Science',
              },
              {
                degree: 'Bachelor of Science (B.Sc)',
                institution: 'Dr. Ram Manohar Lohia Avadh University',
              },
              {
                degree: 'Diploma in Engineering',
                institution: 'M.P. Polytechnic, Gorakhpur',
              },
            ].map((edu) => (
              <div
                key={edu.degree}
                className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 flex items-start gap-4`}
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${theme.badgeBg}`}
                >
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm mt-1 text-slate-400">{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`border-t ${theme.border} mt-10`}>
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Shiv Kumar Tripathi • Pune, India</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/Shiv-k-Tripathi"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 ${theme.accentHoverText} transition`}
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a href="mailto:shivkumartripathi36@gmail.com" className={`${theme.accentHoverText} transition`}>
              shivkumartripathi36@gmail.com
            </a>
            <a href="tel:+918299535242" className={`${theme.accentHoverText} transition`}>
              +91 8299535242
            </a>
          </div>
        </div>
      </footer>

      {/* Add Testimonial Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${theme.cardBg} border ${theme.border} rounded-2xl max-w-md w-full p-6 shadow-2xl`}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-white">Add a Testimonial</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTestimonial} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rahul Deshmukh"
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${theme.border} ${theme.bg} text-sm text-white focus:outline-none`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">Role / Company</label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="e.g. Tech Lead, Fintech"
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${theme.border} ${theme.bg} text-sm text-white focus:outline-none`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">Project Area</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${theme.border} ${theme.bg} text-sm text-white focus:outline-none`}
                >
                  <option value="Mobile & POS">Mobile &amp; POS</option>
                  <option value="Web App">Web App</option>
                  <option value="Analytics Dashboard">Analytics Dashboard</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">Feedback *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  placeholder="Share your experience working with Shiv..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${theme.border} ${theme.bg} text-sm text-white focus:outline-none`}
                />
              </div>

              <button
                type="submit"
                className={`w-full ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentBtnText} font-semibold py-3 rounded-xl transition cursor-pointer`}
              >
                Publish Testimonial
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
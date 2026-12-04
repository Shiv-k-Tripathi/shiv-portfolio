import { useState, useEffect, useCallback } from "react";
import {
  Code2,
  Smartphone,
  Server,
  Wrench,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Star,
  Quote,
  Plus,
  X,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  Menu,
  Terminal,
  Cpu,
  Layers,
  Palette,
  ArrowUpRight,
  CheckCircle,
  Loader2,
  Send,
  MessageSquare,
} from "lucide-react";
import {
  profileData,
  skillCategories,
  experienceData,
  projectsData,
  educationData,
  initialTestimonials,
} from "./data/portfolioData";

function GitHubIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const themes = {
  cyber: {
    name: "Cyber Cyan",
    bg: "bg-[#070B14]",
    surface: "bg-[#0D1322]/90",
    surfaceHover: "hover:bg-[#131C31]",
    border: "border-slate-800/90",
    borderHover: "hover:border-cyan-500/50",
    textPrimary: "text-white",
    textSecondary: "text-slate-300",
    textMuted: "text-slate-400",
    accentText: "text-cyan-400",
    hoverText: "hover:text-cyan-400",
    accentBg: "bg-cyan-500",
    accentBgHover: "hover:bg-cyan-400",
    accentBtnText: "text-slate-950",
    accentSoft: "bg-cyan-500/10 border-cyan-500/25 text-cyan-300",
    gradient: "from-cyan-400 via-sky-300 to-indigo-400",
    glow: "bg-cyan-500/15",
    gridColor: "rgba(34,211,238,0.06)",
    navBg: "bg-[#070B14]/85",
  },
  royal: {
    name: "Midnight Gold",
    bg: "bg-[#09090B]",
    surface: "bg-[#121216]/90",
    surfaceHover: "hover:bg-[#19191F]",
    border: "border-zinc-800",
    borderHover: "hover:border-amber-500/50",
    textPrimary: "text-zinc-50",
    textSecondary: "text-zinc-300",
    textMuted: "text-zinc-400",
    accentText: "text-amber-400",
    hoverText: "hover:text-amber-400",
    accentBg: "bg-amber-400",
    accentBgHover: "hover:bg-amber-300",
    accentBtnText: "text-zinc-950",
    accentSoft: "bg-amber-500/10 border-amber-500/25 text-amber-300",
    gradient: "from-amber-300 via-orange-300 to-yellow-200",
    glow: "bg-amber-500/10",
    gridColor: "rgba(251,191,36,0.05)",
    navBg: "bg-[#09090B]/85",
  },
  light: {
    name: "Crisp Daylight",
    bg: "bg-slate-50",
    surface: "bg-white",
    surfaceHover: "hover:bg-slate-50",
    border: "border-slate-200",
    borderHover: "hover:border-indigo-400",
    textPrimary: "text-slate-900",
    textSecondary: "text-slate-700",
    textMuted: "text-slate-500",
    accentText: "text-indigo-600",
    hoverText: "hover:text-indigo-600",
    accentBg: "bg-indigo-600",
    accentBgHover: "hover:bg-indigo-500",
    accentBtnText: "text-white",
    accentSoft: "bg-indigo-50 border-indigo-200 text-indigo-700",
    gradient: "from-indigo-600 via-blue-600 to-cyan-600",
    glow: "bg-indigo-500/10",
    gridColor: "rgba(79,70,229,0.06)",
    navBg: "bg-white/85",
  },
};

const categoryIcons = {
  Frontend: Code2,
  "Mobile & Hardware": Smartphone,
  "Backend & Database": Server,
  "DevOps & Tools": Wrench,
};

const TESTIMONIALS_STORAGE_KEY = "shiv_portfolio_testimonials";

export default function App() {
  const [themeKey, setThemeKey] = useState("cyber");
  const t = themes[themeKey];

  // Testimonials state - initialize with localStorage fallback to initialTestimonials
  const [testimonials, setTestimonials] = useState(() => {
    const saved = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTestimonials;
  });

  const [selectedTestimonialCat, setSelectedTestimonialCat] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);
  const [isSubmittingTestimonial, setIsSubmittingTestimonial] = useState(false);

  // Contact form state
  const [contactFormData, setContactFormData] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [contactErrors, setContactErrors] = useState({});
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [contactStatus, setContactStatus] = useState(null); // null, 'success', 'error'

  // Email validation regex (matches API validation)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateContactForm = () => {
    const errors = {};
    if (!contactFormData.name.trim()) errors.name = "Name is required";
    if (!contactFormData.email.trim()) errors.email = "Email is required";
    else if (!emailRegex.test(contactFormData.email)) errors.email = "Valid email is required";
    if (!contactFormData.message.trim()) errors.message = "Message is required";
    setContactErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    category: "Mobile & POS",
    rating: 5,
    message: "",
  });

  // Fetch testimonials from API on mount
  useEffect(() => {
    const fetchTestimonials = async () => {
      setIsLoadingTestimonials(true);
      try {
        const res = await fetch("/api/testimonials");
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data?.length > 0) {
            // Transform API data to match frontend structure
            const formatted = data.data.map((t) => ({
              id: t.id,
              name: t.name,
              role: t.role,
              category: t.category,
              rating: t.rating,
              date: t.date,
              message: t.message,
            }));
            setTestimonials(formatted);
            localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(formatted));
            setIsLoadingTestimonials(false);
            return;
          }
        }
        // Fallback to localStorage or initialTestimonials
        const saved = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
        if (saved) {
          setTestimonials(JSON.parse(saved));
        } else {
          setTestimonials(initialTestimonials);
        }
      } catch (error) {
        console.error("Failed to fetch testimonials:", error);
        // Fallback to localStorage or initialTestimonials
        const saved = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
        if (saved) {
          setTestimonials(JSON.parse(saved));
        } else {
          setTestimonials(initialTestimonials);
        }
      } finally {
        setIsLoadingTestimonials(false);
      }
    };

    fetchTestimonials();
  }, []);

  // Keep localStorage in sync (for fallback/offline)
  useEffect(() => {
    if (!isLoadingTestimonials) {
      localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(testimonials));
    }
  }, [testimonials, isLoadingTestimonials]);

  useEffect(() => {
    document.title = `${profileData.name} | ${profileData.role}`;

    const setMetaTag = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMetaTag(
      "description",
      `${profileData.name} — ${profileData.role} based in ${profileData.location}. ${profileData.summary}`
    );
    setMetaTag(
      "keywords",
      "Shiv Kumar Tripathi, Full Stack Developer, React.js, React Native, Node.js, MongoDB, POS Integration, Android SDK, Bluetooth Printing, Pune Developer"
    );
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    showToast("Email copied to clipboard!");
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const cycleTheme = () => {
    const keys = Object.keys(themes);
    const next = keys[(keys.indexOf(themeKey) + 1) % keys.length];
    setThemeKey(next);
    showToast(`Theme switched to ${themes[next].name}`);
  };

  const testimonialCategories = [
    "All",
    ...new Set(testimonials.map((item) => item.category).filter(Boolean)),
  ];

  const filteredTestimonials =
    selectedTestimonialCat === "All"
      ? testimonials
      : testimonials.filter((item) => item.category === selectedTestimonialCat);

  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingTestimonial(true);

    const payload = {
      name: formData.name.trim(),
      role: formData.role.trim() || "Colleague / Client",
      category: formData.category,
      rating: Number(formData.rating),
      message: formData.message.trim(),
    };

    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        // Optimistically add to local state (will be approved later)
        const newEntry = {
          id: data.data.id,
          name: data.data.name,
          role: data.data.role,
          category: data.data.category,
          rating: data.data.rating,
          date: data.data.date,
          message: data.data.message,
        };
        setTestimonials([newEntry, ...testimonials]);
        setFormData({
          name: "",
          role: "",
          category: "Mobile & POS",
          rating: 5,
          message: "",
        });
        setIsModalOpen(false);
        showToast(data.message || "Submitted for approval! Will appear after review.");
      } else {
        showToast(data.error || "Failed to submit testimonial");
      }
    } catch (error) {
      console.error("Testimonial submit error:", error);
      showToast("Network error. Please try again.");
    } finally {
      setIsSubmittingTestimonial(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    if (!validateContactForm()) {
      setContactStatus("error");
      showToast("Please fix the errors in the form");
      return;
    }

    setIsSubmittingContact(true);
    setContactStatus(null);

    const payload = {
      name: contactFormData.name.trim(),
      email: contactFormData.email.trim(),
      subject: contactFormData.subject.trim(),
      phone: contactFormData.phone.trim(),
      message: contactFormData.message.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        setContactStatus("success");
        showToast(data.message || "Message sent successfully!");
        setContactFormData({ name: "", email: "", subject: "", phone: "", message: "" });
        setContactErrors({});
      } else {
        setContactStatus("error");
        // If API returns validation error for email, show it
        if (data.error && data.error.toLowerCase().includes("email")) {
          setContactErrors(prev => ({ ...prev, email: data.error }));
        }
        showToast(data.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Contact submit error:", error);
      setContactStatus("error");
      showToast("Network error. Please try again.");
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error for this field when user types
    if (contactErrors[name]) {
      setContactErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (contactStatus) setContactStatus(null);
  };

  const navLinks = [
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  const githubUrl = profileData.github || "https://github.com/Shiv-k-Tripathi";

  return (
    <div
      className={`min-h-screen ${t.bg} ${t.textPrimary} font-sans antialiased transition-colors duration-300 relative`}
      style={{
        backgroundImage: `radial-gradient(${t.gridColor} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }}
    >
      {/* Subtle Top Ambient Glow */}
      <div
        className={`pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[22rem] rounded-full ${t.glow} blur-3xl -z-0`}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 ${t.surface} border ${t.border} px-4 py-3 rounded-xl shadow-2xl animate-slide-up`}
        >
          <CheckCircle2 className={`w-5 h-5 ${t.accentText} shrink-0`} />
          <span className={`text-sm font-medium ${t.textPrimary}`}>
            {toastMessage}
          </span>
        </div>
      )}

      {/* Glass Navbar */}
      <nav
        className={`sticky top-0 z-40 ${t.navBg} backdrop-blur-xl border-b ${t.border}`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-bold text-lg">
            <span
              className={`w-9 h-9 rounded-xl ${t.accentBg} ${t.accentBtnText} flex items-center justify-center font-black text-sm shadow-md`}
            >
              ST
            </span>
            <span className={t.textPrimary}>
              Shiv<span className={t.accentText}>.dev</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium ${t.textSecondary} ${t.hoverText} transition`}
              >
                {link.label}
              </a>
            ))}

            {/* Theme Switcher Button */}
            <button
              onClick={cycleTheme}
              title="Switch Color Theme"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${t.border} ${t.surface} text-xs font-medium ${t.textSecondary} cursor-pointer transition`}
            >
              <Palette className={`w-3.5 h-3.5 ${t.accentText}`} />
              <span>{t.name}</span>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className={`${t.accentBg} ${t.accentBgHover} ${t.accentBtnText} px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer shadow-sm`}
            >
              + Add Review
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={cycleTheme}
              className={`p-2 rounded-lg border ${t.border} ${t.surface}`}
              aria-label="Switch Theme"
            >
              <Palette className={`w-4 h-4 ${t.accentText}`} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 ${t.textPrimary}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden ${t.surface} border-b ${t.border} px-6 py-4 space-y-3`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-sm font-medium ${t.textSecondary}`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsModalOpen(true);
              }}
              className={`w-full ${t.accentBg} ${t.accentBtnText} py-2.5 rounded-lg text-sm font-semibold`}
            >
              + Leave a Testimonial
            </button>
          </div>
        )}
      </nav>

      {/* Split Hero Section */}
      <header className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold mb-6 ${t.accentSoft}`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{profileData.availability}</span>
            </div>

            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-4 ${t.textPrimary}`}
            >
              Hi, I&apos;m{" "}
              <span
                className={`block sm:inline bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}
              >
                {profileData.name}
              </span>
            </h1>

            <p
              className={`text-lg sm:text-xl font-semibold ${t.accentText} mb-5`}
            >
              {profileData.role}
            </p>

            <p
              className={`${t.textSecondary} text-base sm:text-lg leading-relaxed mb-8 max-w-2xl`}
            >
              {profileData.summary}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href={`mailto:${profileData.email}`}
                className={`inline-flex items-center gap-2 ${t.accentBg} ${t.accentBgHover} ${t.accentBtnText} font-semibold px-6 py-3.5 rounded-xl transition shadow-lg`}
              >
                <Mail className="w-4 h-4" />
                Hire / Contact Me
              </a>

              <button
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2 ${t.surface} ${t.surfaceHover} border ${t.border} ${t.textPrimary} font-medium px-4 py-3.5 rounded-xl transition cursor-pointer`}
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className={`w-4 h-4 ${t.accentText}`} />
                )}
                <span className="text-sm">{profileData.email}</span>
              </button>
            </div>

            {/* Metadata Strip */}
            <div
              className={`flex flex-wrap items-center gap-5 text-sm ${t.textMuted}`}
            >
              <a
                href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                className={`inline-flex items-center gap-1.5 ${t.hoverText} transition`}
              >
                <Phone className={`w-4 h-4 ${t.accentText}`} />
                {profileData.phone}
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 ${t.hoverText} transition`}
              >
                <GitHubIcon className={`w-4 h-4 ${t.accentText}`} />
                github.com/Shiv-k-Tripathi
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className={`w-4 h-4 ${t.accentText}`} />
                {profileData.location}
              </span>
            </div>
          </div>

          {/* Right Column: Engineering Profile Bento Card */}
          <div className="lg:col-span-5">
            <div
              className={`${t.surface} border ${t.border} rounded-2xl p-6 shadow-2xl`}
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/60">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span
                  className={`text-xs font-mono ${t.textMuted} flex items-center gap-1.5`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  engineer.profile.ts
                </span>
              </div>

              <pre
                className={`text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto ${t.textSecondary}`}
              >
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
                {profileData.highlights.map((stat) => (
                  <div key={stat.label}>
                    <p className={`text-[11px] uppercase ${t.textMuted}`}>
                      {stat.label}
                    </p>
                    <p className={`text-sm font-bold mt-0.5 ${t.textPrimary}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content">
        {/* Technical Stack Bento Grid */}
        <section
          id="skills"
          className={`max-w-6xl mx-auto px-6 py-16 border-t ${t.border}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Cpu className={`w-4 h-4 ${t.accentText}`} />
            <span
              className={`text-xs font-bold uppercase tracking-widest ${t.accentText}`}
            >
              Capabilities
            </span>
          </div>
          <h2 className={`text-3xl font-bold mb-10 ${t.textPrimary}`}>
            Technical Stack &amp; Hardware Integrations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((group) => {
              const IconComponent = categoryIcons[group.title] || Layers;
              return (
                <div
                  key={group.title}
                  className={`${t.surface} border ${t.border} ${t.borderHover} rounded-2xl p-6 transition shadow-sm`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${t.accentSoft}`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className={`text-lg font-bold ${t.textPrimary}`}>
                      {group.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${t.border} ${t.textSecondary}`}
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
        <section
          id="experience"
          className={`max-w-6xl mx-auto px-6 py-16 border-t ${t.border}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className={`w-4 h-4 ${t.accentText}`} />
            <span
              className={`text-xs font-bold uppercase tracking-widest ${t.accentText}`}
            >
              Career History
            </span>
          </div>
          <h2 className={`text-3xl font-bold mb-10 ${t.textPrimary}`}>
            Professional Experience
          </h2>

          <div className="space-y-6">
            {experienceData.map((exp) => (
              <div
                key={exp.id}
                className={`${t.surface} border ${t.border} rounded-2xl p-6 sm:p-8 shadow-sm`}
              >
                <div
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 mb-6 border-b ${t.border}`}
                >
                  <div>
                    <h3 className={`text-2xl font-bold ${t.textPrimary}`}>
                      {exp.role}
                    </h3>
                    <p className={`text-sm font-medium mt-1 ${t.accentText}`}>
                      {exp.company}{" "}
                      <span className={t.textMuted}>• {exp.location}</span>
                    </p>
                  </div>
                  <span
                    className={`self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-bold border ${t.accentSoft}`}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exp.bullets.map((point, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-3 text-sm leading-relaxed ${t.textSecondary}`}
                    >
                      <CheckCircle
                        className={`w-4 h-4 ${t.accentText} shrink-0 mt-0.5`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className={`max-w-6xl mx-auto px-6 py-16 border-t ${t.border}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <FolderGit2 className={`w-4 h-4 ${t.accentText}`} />
            <span
              className={`text-xs font-bold uppercase tracking-widest ${t.accentText}`}
            >
              Production Systems
            </span>
          </div>
          <h2 className={`text-3xl font-bold mb-10 ${t.textPrimary}`}>
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <article
                key={project.id}
                className={`${t.surface} border ${t.border} ${t.borderHover} rounded-2xl p-6 flex flex-col justify-between transition shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-md border ${t.accentSoft}`}
                    >
                      {project.role}
                    </span>
                    <ArrowUpRight className={`w-4 h-4 ${t.textMuted}`} />
                  </div>

                  <h3 className={`text-xl font-bold mb-2.5 ${t.textPrimary}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-5 ${t.textMuted}`}>
                    {project.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((h, i) => (
                      <li
                        key={i}
                        className={`text-xs flex items-start gap-2 ${t.textSecondary}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${t.accentBg} mt-1.5 shrink-0`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`flex flex-wrap gap-1.5 pt-4 border-t ${t.border}`}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-2.5 py-1 rounded-md border ${t.border} ${t.textSecondary}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Testimonials Wall */}
        <section
          id="testimonials"
          className={`max-w-6xl mx-auto px-6 py-16 border-t ${t.border}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Quote className={`w-4 h-4 ${t.accentText}`} />
                <span
                  className={`text-xs font-bold uppercase tracking-widest ${t.accentText}`}
                >
                  Wall of Love
                </span>
              </div>
              <h2 className={`text-3xl font-bold ${t.textPrimary}`}>
                Client &amp; Team Testimonials
              </h2>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className={`inline-flex items-center gap-2 self-start sm:self-auto ${t.accentBg} ${t.accentBgHover} ${t.accentBtnText} text-sm font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer shadow-sm`}
            >
              <Plus className="w-4 h-4" />
              Leave a Testimonial
            </button>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {testimonialCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedTestimonialCat(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                  selectedTestimonialCat === cat
                    ? `${t.accentBg} ${t.accentBtnText} border-transparent`
                    : `${t.surface} ${t.textMuted} ${t.border}`
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoadingTestimonials ? (
              <>
                {[1, 2, 3].map((i) => (
                  <article
                    key={i}
                    className={`${t.surface} border ${t.border} rounded-2xl p-6 animate-pulse`}
                  >
                    <div className="h-4 bg-slate-700/50 rounded w-3/4 mb-4" />
                    <div className="h-4 bg-slate-700/50 rounded w-1/2 mb-2" />
                    <div className="h-4 bg-slate-700/50 rounded w-5/6 mb-2" />
                    <div className="h-4 bg-slate-700/50 rounded w-full mb-6" />
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-700/50" />
                      <div>
                        <div className="h-4 bg-slate-700/50 rounded w-32" />
                        <div className="h-3 bg-slate-700/50 rounded w-24 mt-1" />
                      </div>
                    </div>
                  </article>
                ))}
              </>
            ) : filteredTestimonials.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Quote className={`w-12 h-12 mx-auto mb-4 ${t.textMuted} opacity-50`} />
                <p className={`${t.textSecondary} text-lg`}>
                  No testimonials yet. Be the first to leave one!
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={`mt-4 inline-flex items-center gap-2 ${t.accentBg} ${t.accentBgHover} ${t.accentBtnText} px-5 py-2.5 rounded-xl font-semibold transition`}
                >
                  <Plus className="w-4 h-4" />
                  Leave a Testimonial
                </button>
              </div>
            ) : (
              filteredTestimonials.map((item) => (
                <article
                  key={item.id}
                  className={`${t.surface} border ${t.border} ${t.borderHover} rounded-2xl p-6 flex flex-col justify-between transition shadow-sm`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-4 h-4 ${
                              idx < item.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-600"
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`text-xs font-medium ${t.textMuted}`}>
                        {item.category}
                      </span>
                    </div>

                    <p
                      className={`text-sm leading-relaxed mb-6 ${t.textSecondary}`}
                    >
                      &ldquo;{item.message}&rdquo;
                    </p>
                  </div>

                  <div
                    className={`flex items-center justify-between pt-4 border-t ${t.border}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full border flex items-center justify-center font-bold text-sm ${t.accentSoft}`}
                      >
                        {item.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className={`font-bold text-sm ${t.textPrimary}`}>
                          {item.name}
                        </h3>
                        <p className={`text-xs ${t.textMuted}`}>{item.role}</p>
                      </div>
                    </div>
                    <span className={`text-xs ${t.textMuted}`}>{item.date}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Education Section */}
        <section
          id="education"
          className={`max-w-6xl mx-auto px-6 py-16 border-t ${t.border}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className={`w-4 h-4 ${t.accentText}`} />
            <span
              className={`text-xs font-bold uppercase tracking-widest ${t.accentText}`}
            >
              Academics
            </span>
          </div>
          <h2 className={`text-3xl font-bold mb-8 ${t.textPrimary}`}>
            Education
          </h2>

          <div
            className={`grid grid-cols-1 ${
              educationData.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
            } gap-6`}
          >
            {educationData.map((edu) => (
              <div
                key={edu.degree}
                className={`${t.surface} border ${t.border} rounded-2xl p-6 flex items-start gap-4`}
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${t.accentSoft}`}
                >
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${t.textPrimary}`}>
                    {edu.degree}
                  </h3>
                  <p className={`text-sm mt-1 ${t.textMuted}`}>
                    {edu.institution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className={`max-w-6xl mx-auto px-6 py-16 border-t ${t.border}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className={`w-4 h-4 ${t.accentText}`} />
            <span
              className={`text-xs font-bold uppercase tracking-widest ${t.accentText}`}
            >
              Get In Touch
            </span>
          </div>
          <h2 className={`text-3xl font-bold mb-10 ${t.textPrimary}`}>
            Let&apos;s Work Together
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className={`${t.surface} border ${t.border} rounded-2xl p-6`}>
                <h3 className={`text-xl font-bold mb-6 ${t.textPrimary}`}>
                  Contact Information
                </h3>
                <div className="space-y-5">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="flex items-center gap-4 p-4 rounded-xl border transition group"
                    style={{ borderColor: "transparent" }}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${t.accentSoft} group-hover:scale-105 transition-transform`}
                    >
                      <Mail className={`w-5 h-5 ${t.accentText}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-medium uppercase tracking-wide ${t.textMuted}`}>
                        Email
                      </p>
                      <p className={`${t.textPrimary} font-medium`}>
                        {profileData.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-4 p-4 rounded-xl border transition group"
                    style={{ borderColor: "transparent" }}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${t.accentSoft} group-hover:scale-105 transition-transform`}
                    >
                      <Phone className={`w-5 h-5 ${t.accentText}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-medium uppercase tracking-wide ${t.textMuted}`}>
                        Phone
                      </p>
                      <p className={`${t.textPrimary} font-medium`}>
                        {profileData.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 rounded-xl border" style={{ borderColor: "transparent" }}>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${t.accentSoft}`}>
                      <MapPin className={`w-5 h-5 ${t.accentText}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-medium uppercase tracking-wide ${t.textMuted}`}>
                        Location
                      </p>
                      <p className={`${t.textPrimary} font-medium`}>
                        {profileData.location}
                      </p>
                    </div>
                  </div>

                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl border transition group"
                    style={{ borderColor: "transparent" }}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${t.accentSoft} group-hover:scale-105 transition-transform`}
                    >
                      <GitHubIcon className={`w-5 h-5 ${t.accentText}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-medium uppercase tracking-wide ${t.textMuted}`}>
                        GitHub
                      </p>
                      <p className={`${t.textPrimary} font-medium`}>
                        github.com/Shiv-k-Tripathi
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Availability Badge */}
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${t.accentSoft}`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className={`text-sm font-semibold ${t.accentText}`}>
                  {profileData.availability}
                </span>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`${t.surface} border ${t.border} rounded-2xl p-6 sm:p-8`}>
              <h3 className={`text-xl font-bold mb-6 ${t.textPrimary}`}>
                Send a Message
              </h3>

              <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className={`block text-sm mb-1 ${t.textSecondary}`}
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={contactFormData.name}
                      onChange={handleContactChange}
                      placeholder="John Doe"
                      className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition ${
                        contactErrors.name || (contactStatus === "error" && !contactFormData.name)
                          ? "border-red-500"
                          : ""
                      }`}
                      disabled={isSubmittingContact}
                      aria-invalid={contactErrors.name ? "true" : "false"}
                      aria-describedby={contactErrors.name ? "name-error" : undefined}
                    />
                    {contactErrors.name && (
                      <p id="name-error" className="mt-1 text-sm text-red-400" role="alert">
                        {contactErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className={`block text-sm mb-1 ${t.textSecondary}`}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      value={contactFormData.email}
                      onChange={handleContactChange}
                      placeholder="john@example.com"
                      className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition ${
                        contactErrors.email || (contactStatus === "error" && !contactFormData.email)
                          ? "border-red-500"
                          : ""
                      }`}
                      disabled={isSubmittingContact}
                      aria-invalid={contactErrors.email ? "true" : "false"}
                      aria-describedby={contactErrors.email ? "email-error" : undefined}
                    />
                    {contactErrors.email && (
                      <p id="email-error" className="mt-1 text-sm text-red-400" role="alert">
                        {contactErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className={`block text-sm mb-1 ${t.textSecondary}`}
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={contactFormData.subject}
                      onChange={handleContactChange}
                      placeholder="Project Inquiry"
                      className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition`}
                      disabled={isSubmittingContact}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className={`block text-sm mb-1 ${t.textSecondary}`}
                    >
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={contactFormData.phone}
                      onChange={handleContactChange}
                      placeholder="+91 98765 43210"
                      className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition`}
                      disabled={isSubmittingContact}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className={`block text-sm mb-1 ${t.textSecondary}`}
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={contactFormData.message}
                    onChange={handleContactChange}
                    placeholder="Tell me about your project, timeline, and budget..."
                    className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition resize-none ${
                        contactErrors.message || (contactStatus === "error" && !contactFormData.message)
                          ? "border-red-500"
                          : ""
                      }`}
                    disabled={isSubmittingContact}
                    aria-invalid={contactErrors.message ? "true" : "false"}
                    aria-describedby={contactErrors.message ? "message-error" : undefined}
                  />
                  {contactErrors.message && (
                    <p id="message-error" className="mt-1 text-sm text-red-400" role="alert">
                      {contactErrors.message}
                    </p>
                  )}
                </div>

                {/* Status Messages */}
                {contactStatus === "success" && (
                  <div
                    className={`flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 animate-slide-up`}
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium">Message sent successfully! I&apos;ll get back to you soon.</span>
                  </div>
                )}
                {contactStatus === "error" && (
                  <div
                    className={`flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 animate-slide-up`}
                  >
                    <X className="w-5 h-5 shrink-0" />
                    <span className="text-sm font-medium">Failed to send message. Please try again.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmittingContact}
                  className={`w-full inline-flex items-center justify-center gap-2 ${t.accentBg} ${t.accentBgHover} ${t.accentBtnText} font-semibold py-3 rounded-lg transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmittingContact ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`border-t ${t.border} mt-10`}>
        <div
          className={`max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm ${t.textMuted}`}
        >
          <p>
            &copy; {new Date().getFullYear()} {profileData.name} &bull; Pune, India
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 ${t.hoverText} transition`}
            >
              <GitHubIcon className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={`mailto:${profileData.email}`}
              className={`${t.hoverText} transition`}
            >
              {profileData.email}
            </a>
            <a
              href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
              className={`${t.hoverText} transition`}
            >
              {profileData.phone}
            </a>
          </div>
        </div>
      </footer>

      {/* Submission Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div
            className={`${t.surface} border ${t.border} rounded-2xl max-w-md w-full p-6 shadow-2xl animate-slide-up`}
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className={`text-xl font-bold ${t.textPrimary}`}>
                Share Your Experience
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className={`${t.textMuted} ${t.hoverText} p-1 cursor-pointer transition`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleTestimonialSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="testimonial-name"
                  className={`block text-sm mb-1 ${t.textSecondary}`}
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="testimonial-name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Rohan Sharma"
                  className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition`}
                  disabled={isSubmittingTestimonial}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="testimonial-role"
                    className={`block text-sm mb-1 ${t.textSecondary}`}
                  >
                    Role / Company
                  </label>
                  <input
                    type="text"
                    id="testimonial-role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    placeholder="Product Lead"
                    className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition`}
                    disabled={isSubmittingTestimonial}
                  />
                </div>
                <div>
                  <label
                    htmlFor="testimonial-category"
                    className={`block text-sm mb-1 ${t.textSecondary}`}
                  >
                    Category
                  </label>
                  <select
                    id="testimonial-category"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition`}
                    disabled={isSubmittingTestimonial}
                  >
                    <option value="Mobile &amp; POS">Mobile &amp; POS</option>
                    <option value="Web App">Web App</option>
                    <option value="Analytics Dashboard">
                      Analytics Dashboard
                    </option>
                    <option value="API &amp; Backend">API &amp; Backend</option>
                    <option value="Web Dashboard">Web Dashboard</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="testimonial-rating"
                  className={`block text-sm mb-1 ${t.textSecondary}`}
                >
                  Rating
                </label>
                <select
                  id="testimonial-rating"
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData({ ...formData, rating: e.target.value })
                  }
                  className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition`}
                  disabled={isSubmittingTestimonial}
                >
                  <option value={5}>5 Stars &mdash; Excellent</option>
                  <option value={4}>4 Stars &mdash; Great</option>
                  <option value={3}>3 Stars &mdash; Good</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="testimonial-message"
                  className={`block text-sm mb-1 ${t.textSecondary}`}
                >
                  Testimonial *
                </label>
                <textarea
                  id="testimonial-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Write a few sentences about working with Shiv..."
                  className={`w-full ${t.bg} border ${t.border} rounded-lg px-3 py-2 ${t.textPrimary} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500/50 transition resize-none`}
                  disabled={isSubmittingTestimonial}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingTestimonial}
                className={`w-full inline-flex items-center justify-center gap-2 ${t.accentBg} ${t.accentBgHover} ${t.accentBtnText} font-semibold py-2.5 rounded-lg transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmittingTestimonial ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Submit for Approval
                  </>
                )}
              </button>

              <p className={`text-xs text-center ${t.textMuted}`}>
                Your testimonial will be reviewed before appearing publicly.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Global styles for animations */}
      <style jsx global>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
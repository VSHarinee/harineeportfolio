import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  CheckCircle2,
  ArrowUpRight,
  Lock,
  Smartphone,
  ArrowLeft,
  Award
} from 'lucide-react';

const ScrollReveal = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-600 ease-out transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};

const TypewriterText = ({ text, speed = 70, className = '', cursorClassName = 'bg-blue-400' }) => {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const timer = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span className={className}>
      {displayed}
      <span
        className={`inline-block w-[3px] h-[0.85em] ml-1 align-middle rounded-sm caret-blink ${cursorClassName}`}
        aria-hidden="true"
      />
    </span>
  );
};

const TypewriterRotator = ({ phrases, typingSpeed = 55, deletingSpeed = 30, pauseMs = 1800 }) => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setPhraseIdx(0);
    setText('');
    setIsDeleting(false);
  }, [phrases]);

  useEffect(() => {
    const current = phrases[phraseIdx] || '';
    let timeout;

    if (!isDeleting && text.length < current.length) {
      timeout = setTimeout(() => {
        setText(current.slice(0, text.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && text.length === current.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
    } else if (isDeleting && text.length > 0) {
      timeout = setTimeout(() => {
        setText(current.slice(0, text.length - 1));
      }, deletingSpeed);
    } else if (isDeleting && text.length === 0) {
      setIsDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIdx, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className="inline-flex items-center font-mono text-xs sm:text-sm text-blue-400">
      <span>{text}</span>
      <span className="inline-block w-[2px] h-4 ml-1 bg-blue-400 caret-blink" aria-hidden="true" />
    </span>
  );
};

const GitHubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const ADDITIONAL_FLUTTER_PROJECTS = [
  {
    title: 'Farm to Fork',
    period: 'Flutter Project',
    role: 'Farmer & Vendor Connection App',
    badge: 'Farmer Dashboard & Workflows',
    highlights: [
      'Built a mobile application connecting farmers with potential vendors.',
      'Worked on the farmer dashboard screen and the farmer-side features of the application.'
    ],
    tech: ['Flutter','Firebase Auth', 'Firestore Database'],
    repos: [{ label: 'GitHub Repo', url: 'https://github.com/VSHarinee/sdflutterfarmer-master' }]
  },
  {
    title: 'Contact Management App',
    period: 'Flutter Project',
    role: 'Contacts & Favorites Mobile App',
    badge: 'Login • Contacts • Favorites UI',
    highlights: [
      'Implemented user login along with flows to save and browse contacts.',
      'Added favorite people support with a clean, polished UI for viewing contacts.'
    ],
    tech: ['Flutter','Firebase Auth', 'Firestore Database'],
    repos: [{ label: 'GitHub Repo', url: 'https://github.com/VSHarinee/contactmanage' }]
  },
  {
    title: 'Hospital Memo Tracker',
    period: 'Apathon 2025',
    role: 'Hospital Maintenance & Memo Workflow App',
    badge: 'Apathon 2025 • Best Performer',
    highlights: [
      'Built a hospital memo and repair tracking app for staff across doctors, nurses, and hospital service/technician departments.',
      'Routed department-specific issues—such as electrical complaints (e.g., a non-working fan in a ward) to electrical technicians and plumbing issues to plumbing staff—hiding claimed items from other technicians once taken up.',
      'Supported hierarchical approval steps for closing memos.',
      'Recognized as a best performer during Apathon 2025 and offered an internship at ZAdroit IT Solutions.'
    ],
    tech: ['Flutter','Firebase Auth', 'Firestore Database'],
    repos: [{ label: 'GitHub Repo', url: 'https://github.com/VSHarinee/memotracker' }]
  },
  {
    title: 'Lap Remote',
    period: 'Personal Utility Project',
    role: 'Wi-Fi Mobile Remote for Laptop',
    badge: 'Flutter + Python Local Server',
    highlights: [
      'Created for convenient remote control from across the room when watching content on a monitor without getting up from bed.',
      'Connected phone and laptop over the same Wi-Fi network with a Python server initiated on the laptop.',
      'Supports cursor movement, left and right click, browsing navigation (previous/next), volume and brightness controls, and typing into focused text fields from the mobile app.'
    ],
    tech: ['Flutter', 'Python'],
    isPrivate: true
  }
];

const FlutterPortfolio = ({ projects = [], skills = {}, onBackToGeneral }) => {
  const flutterPhrases = [
    'Flutter Mobile Development',
    'Location, IoT, Workflow & Utility Apps',
    'ICCISS 2026 Best Paper Awardee'
  ];

  // Existing Flutter projects from general portfolio `projects` + the 4 additional Flutter projects
  const existingFlutterProjects = projects.filter((project) =>
    project.tech?.some((item) => item.toLowerCase() === 'flutter')
  );
  const allFlutterProjects = [...existingFlutterProjects, ...ADDITIONAL_FLUTTER_PROJECTS];

  // Combined Flutter, Firebase, and supporting developer tools from your existing `skills` object
  const combinedFlutterTools = [
    ...(skills['Frontend & Mobile'] || []).filter((s) => s === 'Flutter'),
    ...(skills['Databases'] || []).filter((s) => s === 'Firebase'),
    ...(skills['Testing & Developer Tools'] || []).filter((s) =>
      ['Android Studio', 'Git','GitHub', 'Postman'].includes(s)
    )
  ];

  return (
    <>
      {/* Flutter Hero */}
      <section id="flutter-hero" className="relative z-10 px-4 sm:px-6 lg:px-8 pt-24 pb-8 sm:pt-28 sm:pb-10">
        <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
        <div className="max-w-6xl mx-auto w-full space-y-6">
          <button
            onClick={onBackToGeneral}
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} className="text-rose-400" />
            <span>Back to General Portfolio</span>
          </button>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="hero-in inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/30 px-3.5 py-1.5 text-xs font-medium text-blue-300">
                <Smartphone size={14} className="text-blue-400" />
                <span>Flutter Development Profile</span>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-center">
  <div className="lg:col-span-8 space-y-5">
    {/* ...badge & rotator... */}
    <h1 className="font-display text-3xl sm:text-5xl xl:text-[54px] font-bold leading-[1.08] tracking-tight">
      <TypewriterText
        text={"Flutter Developer – Harinee V\u00A0S"}
        speed={70}
        className="bg-gradient-to-r from-white via-rose-200 to-blue-400 bg-clip-text text-transparent"
        cursorClassName="bg-blue-400"
      />
    </h1>
  </div>

  <div className="lg:col-span-4 hero-in" style={{ animationDelay: '210ms' }}>
    {/* ...Flutter Summary box... */}
  </div>
</div>

              <p
                className="hero-in text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed"
                style={{ animationDelay: '140ms' }}
              >
                Focused view of my Flutter mobile work across location-aware reminders, ESP32 eye strain monitoring,
                farmer-to-vendor workflows in Farm to Fork, a contact manager app, a hospital memo and
                maintenance tracker from Apathon 2025, and Lap Remote—a Wi-Fi remote paired with a local Python server.
              </p>
            </div>

            <div className="lg:col-span-5 hero-in" style={{ animationDelay: '210ms' }}>
              <div className="bg-[#0c0d14]/95 border border-zinc-800 hover:border-blue-500/45 rounded-2xl p-6 space-y-4 shadow-2xl">
                <p className="font-mono text-xs tracking-wider text-blue-400">Flutter Summary</p>

                <div className="bg-[#11131f] border border-zinc-800/90 rounded-xl p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-3xl font-bold font-display text-blue-400 leading-none">
                      {allFlutterProjects.length}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-zinc-200 mt-1.5">Flutter Projects Built</p>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                    Mobile Portfolio
                  </span>
                </div>

                {/* Bold, high-visibility callout for Apathon 2025 & ZAdroit IT Solutions */}
                <div className="bg-gradient-to-r from-rose-500/15 via-[#14111d] to-blue-500/15 border border-rose-500/45 rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Award size={17} className="text-rose-400 flex-shrink-0" />
                    <span className="font-display text-sm sm:text-base font-bold text-white">
                      Apathon 2025 Best Performer
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-rose-200 leading-snug">
                    Earned best performer recognition during Apathon 2025 and received an internship offer from{' '}
                    <span className="text-blue-300 underline decoration-blue-400/50 underline-offset-2">
                      ZAdroit IT Solutions
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flutter Projects */}
      <section id="flutter-projects" className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="mb-6">
              <p className="font-mono text-xs tracking-wider mb-1.5 text-blue-400">Flutter Projects</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Projects built with Flutter</h2>
              <div className="mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-rose-500 to-blue-500" />
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-5">
            {allFlutterProjects.map((project, index) => (
              <ScrollReveal key={project.title} delay={index * 70} className="h-full">
                <div className="bg-[#0c0d14] rounded-2xl border border-zinc-800 hover:border-rose-500/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full shadow-xl">
                  <div>
                    <div className="p-6 border-b border-zinc-800/90">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-mono text-zinc-400">{project.period}</span>
                        {project.badge && (
                          <span className="bg-gradient-to-r from-rose-500/15 to-blue-500/15 text-blue-300 border border-blue-500/35 px-3 py-0.5 rounded-full text-xs font-medium">
                            {project.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">{project.title}</h3>
                      <p className="text-rose-400 text-sm font-medium">{project.role}</p>
                    </div>

                    <div className="p-6">
                      <ul className="space-y-3 text-zinc-300 text-sm leading-relaxed">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="bg-[#131624] border border-zinc-800 px-2.5 py-1 rounded-md text-xs text-zinc-200 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-zinc-800/70">
                      {project.repos &&
                        project.repos.map((repo) => (
                          <a
                            key={repo.url}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium bg-gradient-to-r from-rose-600/20 to-blue-600/20 hover:from-rose-600/35 hover:to-blue-600/35 border border-rose-500/40 text-white px-3 py-1.5 rounded-lg transition-all"
                          >
                            <GitHubIcon size={14} />
                            <span>{repo.label}</span>
                            <ArrowUpRight size={13} className="text-blue-400" />
                          </a>
                        ))}

                      {project.isPrivate && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-zinc-900 border border-zinc-700/90 text-zinc-400 px-3 py-1.5 rounded-lg">
                          <Lock size={13} className="text-rose-400" />
                          <span>No public repo</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Flutter & Supporting Tools (Single Unified Card) */}
      <section id="flutter-stack" className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="mb-6">
              <p className="font-mono text-xs tracking-wider mb-1.5 text-blue-400">Stack</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Flutter &amp; supporting tools</h2>
              <div className="mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-rose-500 to-blue-500" />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="bg-[#0c0d14] p-6 rounded-2xl border border-zinc-800 hover:border-blue-500/45 transition-all duration-300">
              <h3 className="font-display text-sm font-semibold text-rose-400 mb-4">
                Mobile Framework, Backend &amp; Developer Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {combinedFlutterTools.map((item) => (
                  <span
                    key={item}
                    className="bg-[#131624] border border-zinc-800 px-3 py-1.5 rounded-lg text-xs text-zinc-200 font-mono"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default FlutterPortfolio;
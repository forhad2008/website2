import React, {useCallback, useEffect, useRef, useState} from 'react';
import type {User} from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {RevealLayer} from './components/RevealLayer';
import {LevelQuizSection} from './components/LevelQuizSection';
import {SampleNotesModal} from './components/SampleNotesModal';
import {AdminPanelModal} from './components/AdminPanelModal';
import {
  buildWhatsAppUrl,
  type CourseTrack,
  loadSiteContent,
  METHOD_PILLARS,
  saveSiteContent,
  type ScheduleKey,
  type SiteContent,
  THEME_STORAGE_KEY,
  WHATSAPP_NUMBER_DISPLAY,
} from './data/courseData';
import {
  saveSiteContentToCloud,
  subscribeToAuth,
  subscribeToSiteContent,
  verifyAdminAccess,
} from './firebase';

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85';

const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85';

const NAV_ITEMS = [
  {label: 'কোর্স', href: '#courses'},
  {label: 'ফলাফল', href: '#results'},
  {label: 'কুইজ', href: '#quiz'},
  {label: 'পদ্ধতি', href: '#method'},
  {label: 'যোগাযোগ', href: '#contact'},
] as const;

type TestimonialFilter = 'all' | 'spoken' | 'academic' | 'admission-ielts';

export default function App() {
  const mouse = useRef({x: -999, y: -999});
  const smooth = useRef({x: -999, y: -999});
  const rafRef = useRef<number | null>(null);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    return 'light';
  });

  const [siteContent, setSiteContent] = useState<SiteContent>(() => loadSiteContent());
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [cursorPos, setCursorPos] = useState({x: -999, y: -999});
  const [activeNav, setActiveNav] = useState<string>('কোর্স');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSchedule, setActiveSchedule] = useState<ScheduleKey>('foundation');
  const [testimonialFilter, setTestimonialFilter] = useState<TestimonialFilter>('all');
  const [openFaqId, setOpenFaqId] = useState<string>('f1');
  const [activeNotesCourse, setActiveNotesCourse] = useState<CourseTrack | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string>(
    () => loadSiteContent().courses[0]?.title || 'Spoken English & Fluency',
  );
  const [studyMode, setStudyMode] = useState<'সরাসরি (কুমিল্লা, বাংলাদেশ)' | 'লাইভ অনলাইন'>(
    'সরাসরি (কুমিল্লা, বাংলাদেশ)',
  );
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const preload = new Image();
    preload.src = BG_IMAGE_2;

    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setIsPastHero(rect.bottom <= 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.current.x = e.touches[0].clientX;
        mouse.current.y = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});

    const tick = () => {
      const dx = mouse.current.x - smooth.current.x;
      const dy = mouse.current.y - smooth.current.y;

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        smooth.current.x += dx * 0.1;
        smooth.current.y += dy * 0.1;
        setCursorPos({x: smooth.current.x, y: smooth.current.y});
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    let active = true;
    const unsubscribe = subscribeToAuth(async (user) => {
      if (!active) return;
      setAuthUser(user);
      setAuthReady(true);
      if (!user) {
        setIsAdmin(false);
        return;
      }
      try {
        const allowed = await verifyAdminAccess(user);
        if (active) {
          setIsAdmin(allowed);
        }
      } catch {
        if (active) {
          setIsAdmin(false);
        }
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!authReady) return;
    const unsubscribe = subscribeToSiteContent(
      (cloudContent) => {
        if (cloudContent) {
          setSiteContent(cloudContent);
          saveSiteContent(cloudContent);
        }
      },
      (error) => {
        console.error(error);
      },
    );
    return () => unsubscribe();
  }, [authReady]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSaveSiteContent = useCallback(async (updated: SiteContent) => {
    await saveSiteContentToCloud(updated);
    setSiteContent(updated);
    saveSiteContent(updated);
  }, []);

  const scrollToSection = useCallback((href: string, label?: string) => {
    if (label) {
      setActiveNav(label);
    }
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  }, []);

  const handleSelectCourseForInquiry = useCallback(
    (courseTitle: string) => {
      setSelectedCourse(courseTitle);
      setFormSubmitted(false);
      setFormError('');
      scrollToSection('#contact', 'যোগাযোগ');
    },
    [scrollToSection],
  );

  const handleCloseNotes = useCallback(() => {
    setActiveNotesCourse(null);
  }, []);

  const handleCloseAdmin = useCallback(() => {
    setAdminOpen(false);
  }, []);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleCopyAddress = async () => {
    const text = `${siteContent.centerLocation.cityLabel} — ${siteContent.centerLocation.areaDetail}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanPhone = studentPhone.trim();

    if (cleanName.length < 2) {
      setFormError('অনুগ্রহ করে আপনার পুরো নাম লিখুন।');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setFormError('অনুগ্রহ করে একটি সঠিক মোবাইল বা হোয়াটসঅ্যাপ নম্বর দিন।');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  const inquiryWhatsAppMessage = `আসসালামু আলাইকুম আলাউদ্দিন স্যার, আমি ${
    studentName.trim() || 'একজন শিক্ষার্থী'
  } (${studentPhone.trim() || 'নম্বর'})। আমি "${selectedCourse}" (${studyMode}) কোর্সে ভর্তি হতে আগ্রহী।`;

  const currentSchedule = siteContent.schedules[activeSchedule];
  const filteredTestimonials =
    testimonialFilter === 'all'
      ? siteContent.testimonials
      : siteContent.testimonials.filter((item) => item.trackCategory === testimonialFilter);

  const isDark = theme === 'dark';
  const useLightNav = !isDark && isPastHero;

  return (
    <div
      className="min-h-screen bg-white text-black dark:bg-[#0a0a0a] dark:text-white tracking-[-0.02em] transition-colors duration-300"
      style={{fontFamily: "'Inter', 'Noto Sans Bengali', sans-serif"}}
    >
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-3 md:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 p-4 sm:p-5">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero', 'কোর্স');
          }}
          className={`lg:justify-self-start flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-md transition-colors ${
            useLightNav
              ? 'text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black'
              : 'text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
          }`}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 256 256"
            fill="currentColor"
            className="w-6 h-6 sm:w-[26px] sm:h-[26px] shrink-0"
            aria-hidden="true"
          >
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-xl sm:text-2xl font-playfair italic">
            Alauddin Sir
          </span>
        </a>

        <div
          className={`hidden md:flex lg:justify-self-center backdrop-blur-md rounded-full px-1.5 lg:px-2 py-1.5 lg:py-2 items-center gap-0.5 lg:gap-1 shrink-0 transition-colors border ${
            useLightNav
              ? 'bg-white/85 border-black/15 shadow-sm'
              : 'bg-white/20 border-white/30'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href, item.label);
                }}
                className={`px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  useLightNav
                    ? isActive
                      ? 'text-black font-semibold'
                      : 'text-black/75 hover:bg-black/10 hover:text-black'
                    : isActive
                      ? 'text-white'
                      : 'text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('#contact', 'যোগাযোগ')}
          className={`hidden md:block lg:justify-self-end text-xs lg:text-sm font-semibold px-4 lg:px-6 py-2 lg:py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            useLightNav
              ? 'bg-black text-white hover:bg-neutral-800'
              : 'bg-white text-gray-900 hover:bg-gray-100'
          }`}
        >
          ভর্তি হোন
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
          aria-expanded={mobileMenuOpen}
          className={`md:hidden flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-md transition-colors shrink-0 cursor-pointer border ${
            useLightNav
              ? 'bg-white/85 border-black/15 text-black hover:bg-black/5'
              : 'bg-white/20 border-white/30 text-white hover:bg-white/30'
          }`}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-[110] rounded-2xl bg-neutral-950/95 border border-white/20 text-white backdrop-blur-xl p-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href, item.label);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-white/15 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('#contact', 'যোগাযোগ')}
              className="w-full bg-white text-gray-900 hover:bg-gray-100 text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              ভর্তি হোন
            </button>
            <a
              href={buildWhatsAppUrl(
                'আসসালামু আলাইকুম আলাউদ্দিন স্যার, কুমিল্লায় আপনার ইংরেজি কোর্স সম্পর্কে জানতে চাই।',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 border border-white/20 text-white hover:bg-white/10 text-sm font-medium px-6 py-3 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#e8702a]" aria-hidden="true" />
              <span>হোয়াটসঅ্যাপ {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}

      <section
        id="hero"
        className="relative w-full overflow-hidden h-screen bg-black"
        style={{height: '100dvh'}}
      >
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom"
          style={{backgroundImage: `url("${BG_IMAGE_1}")`}}
          aria-hidden="true"
        />

        <RevealLayer
          image={BG_IMAGE_2}
          cursorX={cursorPos.x}
          cursorY={cursorPos.y}
        />

        <div className="relative z-50 h-full w-full flex flex-col items-center justify-center px-5 pt-12 pb-16 sm:block sm:p-0">
          <div className="w-full max-w-md sm:max-w-none flex flex-col items-center text-center py-6 px-3 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.45)_0%,transparent_75%)] sm:bg-none sm:p-0 sm:rounded-none">
            <div className="sm:absolute sm:top-[14%] sm:left-0 sm:right-0 flex flex-col items-center text-center sm:px-5 pointer-events-none mb-5 sm:mb-0">
              <h1 className="text-white leading-[0.95] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)] sm:drop-shadow-none">
                <span
                  className="block font-playfair italic font-normal text-[2.65rem] min-[400px]:text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
                  style={{letterSpacing: '-0.05em', animationDelay: '0.25s'}}
                >
                  Master English
                </span>
                <span
                  className="block font-normal text-[2.65rem] min-[400px]:text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
                  style={{letterSpacing: '-0.08em', animationDelay: '0.42s'}}
                >
                  with Alauddin Sir
                </span>
              </h1>
            </div>

            <div className="w-full sm:w-auto sm:absolute sm:bottom-24 sm:left-10 sm:right-10 md:left-14 md:right-14 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div
                className="hidden sm:block max-w-[270px] text-left hero-anim hero-fade"
                style={{animationDelay: '0.7s'}}
              >
                <p className="text-sm text-white/80 leading-relaxed">
                  সঠিক গ্রামার, সাবলীল স্পোকেন এবং একাডেমিক রাইটিংয়ের পরিপূর্ণ গাইডলাইন—সরাসরি আলাউদ্দিন স্যারের তত্ত্বাবধানে, কুমিল্লা, বাংলাদেশ।
                </p>
              </div>

              <div
                className="w-full max-w-xs mx-auto sm:mx-0 sm:max-w-[270px] flex flex-col items-center text-center sm:items-start sm:text-left gap-5 hero-anim hero-fade"
                style={{animationDelay: '0.85s'}}
              >
                <p className="text-[13px] sm:text-sm text-white/90 sm:text-white/80 leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] sm:drop-shadow-none">
                  কুমিল্লায় Spoken English, HSC ও বিশ্ববিদ্যালয় ভর্তি এবং IELTS-এর ছোট ব্যাচে ভর্তি চলছে। হোয়াটসঅ্যাপ:{' '}
                  <span className="whitespace-nowrap">{WHATSAPP_NUMBER_DISPLAY}</span>।
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('#courses', 'কোর্স')}
                  className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-8 py-3 rounded-full shadow-lg shadow-black/35 sm:shadow-none transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  কোর্স দেখুন
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="bg-white text-black dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300">
        <section
          id="courses"
          className="border-t border-black/10 dark:border-white/10 py-20 sm:py-28 px-5 sm:px-10 md:px-14"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
                01. কোর্সসমূহ
              </p>
              <button
                type="button"
                role="switch"
                aria-checked={!isDark}
                onClick={toggleTheme}
                aria-label={
                  isDark
                    ? 'Dark Mode চালু আছে, Light Mode চালু করতে ক্লিক করুন'
                    : 'Light Mode চালু আছে, Dark Mode চালু করতে ক্লিক করুন'
                }
                className={`group inline-flex items-center gap-2.5 sm:gap-3 px-3.5 py-2 rounded-full border text-xs sm:text-[13px] font-medium tracking-tight transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? 'bg-[#11131a] border-white/15 text-white hover:border-white/30 shadow-[0_6px_24px_rgba(0,0,0,0.45)] focus-visible:outline-white'
                    : 'bg-gradient-to-r from-white via-[#f7faff] to-[#edf4ff] border-blue-500/35 text-neutral-900 hover:border-blue-500/60 shadow-[0_6px_24px_rgba(37,99,235,0.18)] focus-visible:outline-blue-600'
                }`}
              >
                {isDark ? (
                  <Moon className="w-4 h-4 fill-white text-white shrink-0" aria-hidden="true" />
                ) : (
                  <Sun className="w-4 h-4 text-[#2563eb] shrink-0" aria-hidden="true" />
                )}
                <span
                  className="w-px h-3.5 bg-black/15 dark:bg-white/15 shrink-0"
                  aria-hidden="true"
                />
                <span>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
                <span
                  className="w-px h-3.5 bg-black/15 dark:bg-white/15 shrink-0"
                  aria-hidden="true"
                />
                <span
                  className={`relative inline-flex items-center w-10 h-[22px] rounded-full p-0.5 transition-all duration-300 shrink-0 ${
                    isDark
                      ? 'bg-[#252836] border border-white/10'
                      : 'bg-gradient-to-r from-[#2563eb] to-[#3b82f6] shadow-[0_0_12px_rgba(59,130,246,0.5)]'
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`block w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-transform duration-300 ease-out ${
                      isDark ? 'translate-x-0' : 'translate-x-[18px]'
                    }`}
                  />
                </span>
              </button>
            </div>

            {siteContent.noticeText && (
              <div className="mb-6 py-2.5 border-y border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-black/75 dark:text-white/75">
                <p>
                  <span className="font-medium text-[#c85212] dark:text-[#e8702a] mr-2">
                    নোটিশ:
                  </span>
                  {siteContent.noticeText}
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('#quiz', 'কুইজ')}
                  className="text-xs font-medium text-black hover:text-[#c85212] dark:text-white dark:hover:text-[#e8702a] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  ফ্রি লেভেল কুইজ দিন
                </button>
              </div>
            )}

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10">
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white max-w-2xl leading-tight">
                প্রতিটি ধাপের জন্য সুশৃঙ্খল{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  English
                </span>{' '}
                কোর্স
              </h2>
              <p className="text-sm text-black/70 dark:text-white/70 max-w-sm leading-relaxed">
                প্রতিটি ব্যাচে স্পষ্ট গ্রামারের পাশাপাশি বাস্তব স্পোকেন ও রাইটিং অনুশীলন করানো হয় সরাসরি আলাউদ্দিন স্যারের তত্ত্বাবধানে।
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10 dark:bg-white/10 dark:border-white/10">
              {siteContent.courses.map((track) => (
                <article
                  key={track.id}
                  className="bg-white dark:bg-[#0a0a0a] p-7 sm:p-9 flex flex-col justify-between gap-6 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-black/60 dark:text-white/60">
                      <span className="tabular-nums">{track.index}</span>
                      <span>{track.meta}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-medium text-black dark:text-white tracking-tight">
                      {track.title}
                    </h3>
                    <p className="mt-3 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                      {track.description}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-3 border-y border-black/10 dark:border-white/10 py-3.5 text-xs">
                      <div>
                        <p className="text-black/50 dark:text-white/50">কোর্স ফি</p>
                        <p className="mt-1 font-medium text-black dark:text-white tabular-nums">
                          {track.fee}
                        </p>
                      </div>
                      <div>
                        <p className="text-black/50 dark:text-white/50">বাকি আসন</p>
                        <p className="mt-1 font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                          {track.seatsLeft} / {track.totalSeats}টি
                        </p>
                      </div>
                      <div>
                        <p className="text-black/50 dark:text-white/50">ব্যাচ শুরু</p>
                        <p className="mt-1 font-medium text-black dark:text-white tabular-nums">
                          {track.startDate}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {track.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="text-xs sm:text-sm text-black/70 dark:text-white/70 leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="text-[#c85212] dark:text-[#e8702a] mt-0.5" aria-hidden="true">
                            —
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleSelectCourseForInquiry(track.title)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-[#c85212] dark:text-white dark:hover:text-[#e8702a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>এই ব্যাচে আবেদন করুন</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveNotesCourse(track)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-black/70 hover:text-black dark:text-white/75 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                        <span>নমুনা নোট ও সিলেবাস</span>
                      </button>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `আসসালামু আলাইকুম আলাউদ্দিন স্যার, "${track.title}" (${track.fee}, শুরু: ${track.startDate}) ব্যাচের আসন সম্পর্কে জানতে চাই।`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-black/65 hover:text-black decoration-black/30 dark:text-white/65 dark:hover:text-white underline underline-offset-4 dark:decoration-white/30 transition-colors whitespace-nowrap shrink-0"
                    >
                      হোয়াটসঅ্যাপে জিজ্ঞাসা করুন
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="results"
          className="border-t border-black/10 dark:border-white/10 py-20 sm:py-28 px-5 sm:px-10 md:px-14"
        >
          <div className="max-w-6xl mx-auto">
            <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
              02. সাফল্য ও শিক্ষার্থীদের মতামত
            </p>
            <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-black/10 dark:border-white/10">
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white max-w-2xl leading-tight">
                কুমিল্লার শিক্ষার্থীদের বাস্তব{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  অগ্রগতি
                </span>{' '}
                ও ফলাফল
              </h2>

              <div
                className="inline-flex flex-wrap gap-1 p-1 bg-black/[0.05] border border-black/10 dark:bg-white/[0.05] dark:border-white/10 rounded-xl self-start lg:self-auto"
                role="tablist"
                aria-label="শিক্ষার্থীদের রিভিউ ফিল্টার"
              >
                {(
                  [
                    ['all', 'সবগুলো'],
                    ['spoken', 'Spoken'],
                    ['academic', 'HSC & Academic'],
                    ['admission-ielts', 'IELTS & Admission'],
                  ] as const
                ).map(([filterKey, label]) => {
                  const active = testimonialFilter === filterKey;
                  return (
                    <button
                      key={filterKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTestimonialFilter(filterKey)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-black text-white dark:bg-white dark:text-gray-900'
                          : 'text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10">
              <div className="py-6 sm:pr-6">
                <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                  Band 7.0 – 8.0
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65 dark:text-white/65">
                  IELTS Writing ও Speaking ফোকাসড মক টেস্টে নিয়মিত সাফল্য
                </p>
              </div>
              <div className="py-6 sm:px-6">
                <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                  HSC A+ ও ৯০%+
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65 dark:text-white/65">
                  ফ্রি-হ্যান্ড রাইটিং ও নির্ভুল গ্রামারে কুমিল্লা বোর্ডে ধারাবাহিক ফলাফল
                </p>
              </div>
              <div className="py-6 sm:pl-6">
                <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                  ১২ – ২০ জন / ব্যাচ
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65 dark:text-white/65">
                  ছোট ব্যাচে প্রতিটি শিক্ষার্থীর খাতা ও উচ্চারণ ব্যক্তিগতভাবে যাচাই
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors"
                >
                  <div>
                    <p className="text-xs text-[#c85212] dark:text-[#e8702a] font-medium">
                      {item.achievement}
                    </p>
                    <p className="mt-4 text-sm text-black/80 dark:text-white/80 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="pt-4 border-t border-black/10 dark:border-white/10">
                    <p className="text-sm font-medium text-black dark:text-white">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-black/60 dark:text-white/60">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-xs text-black/50 dark:text-white/50">
                      {item.trackLabel}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <LevelQuizSection onRecommendEnroll={handleSelectCourseForInquiry} />

        <section
          id="method"
          className="border-t border-black/10 dark:border-white/10 py-20 sm:py-28 px-5 sm:px-10 md:px-14"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
                04. শিক্ষাদান পদ্ধতি ও সময়সূচি
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white leading-tight">
                যেভাবে শিক্ষার্থীরা ইংরেজিতে{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  দক্ষতা
                </span>{' '}
                অর্জন করে
              </h2>
              <p className="mt-4 text-sm sm:text-base text-black/70 dark:text-white/70 leading-relaxed max-w-xl">
                মুখস্থ বিদ্যা পরীক্ষার হলে বা ইন্টারভিউতে কাজে আসে না। আলাউদ্দিন স্যার ইংরেজিকে একটি সহজ ও যৌক্তিক কাঠামোর মাধ্যমে শেখান, যাতে আপনি নির্ভয়ে লিখতে ও বলতে পারেন।
              </p>

              <div className="mt-10 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                {METHOD_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                        {pillar.number}
                      </span>
                      <h3 className="text-base sm:text-lg font-medium text-black dark:text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-sm text-black/70 dark:text-white/70 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="schedule"
              className="lg:col-span-6 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-9 transition-colors"
            >
              <div className="flex items-center gap-2 text-xs text-black/60 dark:text-white/60">
                <Calendar className="w-4 h-4 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                <span>কুমিল্লা সাপ্তাহিক ব্যাচ</span>
                <span aria-hidden="true">·</span>
                <span>সরাসরি ও অনলাইন</span>
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-normal text-black dark:text-white">
                ব্যাচের সময়সূচি ও আসন তথ্য
              </h3>

              <div
                className="mt-6 flex flex-wrap gap-1.5 p-1 bg-black/[0.05] border border-black/10 dark:bg-white/[0.05] dark:border-white/10 rounded-xl"
                role="tablist"
                aria-label="ব্যাচের সময়সূচি"
              >
                {(
                  [
                    ['foundation', 'Spoken'],
                    ['academic', 'HSC & Admission'],
                    ['ielts', 'IELTS'],
                  ] as const
                ).map(([key, label]) => {
                  const active = activeSchedule === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSchedule(key)}
                      className={`flex-1 min-w-[100px] px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-black text-white dark:bg-white dark:text-gray-900'
                          : 'text-black/70 hover:text-black hover:bg-black/[0.05] dark:text-white/75 dark:hover:text-white dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-5 border-t border-black/10 dark:border-white/10 pt-6">
                <div>
                  <p className="text-xs text-black/55 dark:text-white/55">কোর্স ট্র্যাক</p>
                  <p className="mt-1 text-lg font-medium text-black dark:text-white">
                    {currentSchedule.label}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-black/10 dark:border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-black/55 dark:text-white/55">ক্লাসের দিন</p>
                    <p className="mt-1 text-sm text-black/90 dark:text-white/90">
                      {currentSchedule.days}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-black/55 dark:text-white/55">ক্লাসের সময়</p>
                    <p className="mt-1 text-sm text-black/90 dark:text-white/90 tabular-nums">
                      {currentSchedule.timing}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-black/10 dark:border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-black/55 dark:text-white/55">ক্লাসের ধরন</p>
                    <p className="mt-1 text-sm text-black/90 dark:text-white/90">
                      {currentSchedule.mode}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-black/55 dark:text-white/55">আসন সংখ্যা</p>
                    <p className="mt-1 text-sm text-black/90 dark:text-white/90">
                      {currentSchedule.cohortCap}
                    </p>
                  </div>
                </div>

                <div className="border-t border-black/10 dark:border-white/10 pt-5">
                  <p className="text-xs text-black/55 dark:text-white/55">সাপ্তাহিক অনুশীলন</p>
                  <p className="mt-1 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                    {currentSchedule.focus}
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `আসসালামু আলাইকুম আলাউদ্দিন স্যার, আমি ${currentSchedule.label} ব্যাচে (${currentSchedule.days}, ${currentSchedule.timing}) আসন বুক করতে চাই।`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>হোয়াটসঅ্যাপে সিট বুক করুন</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleSelectCourseForInquiry(currentSchedule.label)}
                    className="inline-flex items-center justify-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>ভর্তি ফর্ম</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="cumilla"
          className="border-t border-black/10 dark:border-white/10 py-20 sm:py-28 px-5 sm:px-10 md:px-14"
        >
          <div
            id="contact"
            className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
          >
            <div className="lg:col-span-5">
              <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
                05. ভর্তি, ঠিকানা ও যোগাযোগ
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white leading-tight">
                কুমিল্লা, বাংলাদেশে{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  সরাসরি
                </span>{' '}
                ক্লাস
              </h2>
              <p className="mt-4 text-sm sm:text-base text-black/70 dark:text-white/70 leading-relaxed">
                ভর্তি, ব্যাচের সময় বা লেভেল যাচাইয়ের জন্য সরাসরি আলাউদ্দিন স্যারের সাথে হোয়াটসঅ্যাপে যোগাযোগ করুন অথবা কুমিল্লা সেন্টারে আসুন।
              </p>

              <div className="mt-8 space-y-6 border-t border-black/10 dark:border-white/10 pt-8">
                <div className="flex items-start gap-3.5">
                  <BookOpen
                    className="w-5 h-5 text-[#c85212] dark:text-[#e8702a] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-black/55 dark:text-white/55">প্রশিক্ষক</p>
                    <p className="mt-1 text-base font-medium text-black dark:text-white">
                      আলাউদ্দিন স্যার (Alauddin Sir)
                    </p>
                    <p className="mt-0.5 text-sm text-black/70 dark:text-white/70">
                      Spoken English, Academic Grammar, University Admission ও IELTS
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#c85212] dark:text-[#e8702a] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <p className="text-xs text-black/55 dark:text-white/55">কুমিল্লা সেন্টার ঠিকানা ও ম্যাপ</p>
                    <p className="mt-1 text-base font-medium text-black dark:text-white">
                      {siteContent.centerLocation.cityLabel}
                    </p>
                    <p className="mt-1 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                      {siteContent.centerLocation.areaDetail}
                    </p>
                    <p className="mt-1 text-xs text-black/60 dark:text-white/60 leading-relaxed">
                      {siteContent.centerLocation.landmarkNote}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-black/65 dark:text-white/65 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                      <span>{siteContent.centerLocation.visitingHours}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <a
                        href={siteContent.centerLocation.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs font-medium px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                        <span>Google Maps-এ দেখুন</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1.5 border border-black/15 hover:bg-black/5 text-black/80 dark:border-white/15 dark:hover:bg-white/10 dark:text-white/80 text-xs font-medium px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                            <span>ঠিকানা কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>ঠিকানা কপি</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-[#c85212] dark:text-[#e8702a] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-black/55 dark:text-white/55">সরাসরি হোয়াটসঅ্যাপ</p>
                    <p className="mt-1 text-lg font-medium text-black dark:text-white tabular-nums whitespace-nowrap">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          'আসসালামু আলাইকুম আলাউদ্দিন স্যার, আমি কুমিল্লায় আপনার ইংরেজি ব্যাচে ভর্তি হতে চাই।',
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>হোয়াটসঅ্যাপে মেসেজ দিন</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="w-4 h-4 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                            <span>নম্বর কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>নম্বর কপি করুন</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-9 transition-colors">
              <h3 className="text-2xl font-medium text-black dark:text-white">
                ব্যাচে ভর্তির আবেদন ফর্ম
              </h3>
              <p className="mt-1.5 text-sm text-black/70 dark:text-white/70">
                নিচের তথ্য পূরণ করে সরাসরি আলাউদ্দিন স্যারের হোয়াটসঅ্যাপে আপনার ভর্তির বার্তা পাঠান।
              </p>

              {formSubmitted ? (
                <div className="mt-6 rounded-xl border border-black/15 bg-white dark:border-white/15 dark:bg-white/[0.04] p-6">
                  <div className="flex items-center gap-2.5 text-base font-medium text-black dark:text-white">
                    <Check className="w-5 h-5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                    <span>আবেদনের বার্তা প্রস্তুত</span>
                  </div>
                  <p className="mt-2 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                    <span className="text-black dark:text-white">{selectedCourse}</span> ({studyMode}) ব্যাচে ভর্তির জন্য নিচের বাটনে চাপ দিয়ে সরাসরি হোয়াটসঅ্যাপে{' '}
                    <span className="text-black dark:text-white tabular-nums whitespace-nowrap">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </span>{' '}
                    নম্বরে পাঠিয়ে দিন।
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(inquiryWhatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>হোয়াটসঅ্যাপে পাঠান</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-3 rounded-full transition-colors cursor-pointer"
                    >
                      তথ্য পরিবর্তন করুন
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2"
                      >
                        শিক্ষার্থীর নাম
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="আপনার পুরো নাম"
                        className="w-full rounded-xl bg-white border border-black/20 px-4 py-3 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black/50 dark:bg-white/[0.06] dark:border-white/20 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/50"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="student-phone"
                        className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2"
                      >
                        মোবাইল / হোয়াটসঅ্যাপ নম্বর
                      </label>
                      <input
                        id="student-phone"
                        type="tel"
                        value={studentPhone}
                        onChange={(e) => {
                          setStudentPhone(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="01XXX-XXXXXX"
                        className="w-full rounded-xl bg-white border border-black/20 px-4 py-3 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black/50 dark:bg-white/[0.06] dark:border-white/20 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="course-track"
                      className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2"
                    >
                      কোর্স নির্বাচন করুন
                    </label>
                    <select
                      id="course-track"
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full rounded-xl bg-white border border-black/20 px-4 py-3 text-sm text-black focus:outline-none focus:border-black/50 dark:bg-[#141414] dark:border-white/20 dark:text-white dark:focus:border-white/50"
                    >
                      {siteContent.courses.map((track) => (
                        <option key={track.id} value={track.title}>
                          {track.title} ({track.fee})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2">
                      ক্লাসের মাধ্যম
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(
                        ['সরাসরি (কুমিল্লা, বাংলাদেশ)', 'লাইভ অনলাইন'] as const
                      ).map((mode) => {
                        const active = studyMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setStudyMode(mode)}
                            className={`px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                              active
                                ? 'border-[#e8702a] bg-[#e8702a]/10 text-black dark:bg-[#e8702a]/15 dark:text-white'
                                : 'border-black/15 bg-white text-black/75 hover:bg-black/[0.03] dark:border-white/15 dark:bg-white/[0.03] dark:text-white/75 dark:hover:bg-white/[0.06]'
                            }`}
                          >
                            {mode}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs text-[#c85212] dark:text-[#e8702a]" role="alert">
                      {formError}
                    </p>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      হোয়াটসঅ্যাপে এগিয়ে যান
                    </button>
                    <p className="text-xs text-black/55 dark:text-white/55">
                      সরাসরি যোগাযোগ:{' '}
                      <span className="whitespace-nowrap tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="border-t border-black/10 dark:border-white/10 py-20 sm:py-24 px-5 sm:px-10 md:px-14"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
                06. সাধারণ প্রশ্নোত্তর
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-normal tracking-tight text-black dark:text-white leading-tight">
                ভর্তি ও ক্লাস সম্পর্কে প্রায়শই জিজ্ঞাসিত{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  প্রশ্ন
                </span>
              </h2>
              <p className="mt-4 text-sm text-black/70 dark:text-white/70 leading-relaxed">
                এখানে উত্তর না পেলে যেকোনো প্রশ্ন সরাসরি হোয়াটসঅ্যাপে করতে পারেন।
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
              {siteContent.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-medium text-black group-hover:text-[#c85212] dark:text-white dark:group-hover:text-[#e8702a] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-black/60 dark:text-white/60 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-black/75 dark:text-white/75 leading-relaxed pr-8">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-black/10 text-black/65 dark:bg-[#0a0a0a] dark:border-white/10 dark:text-white/65 py-10 px-5 sm:px-10 md:px-14 transition-colors duration-300">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-playfair italic text-lg text-black dark:text-white">
              Alauddin Sir
            </span>
            <span aria-hidden="true">·</span>
            <span>ইংরেজি কোর্স</span>
            <span aria-hidden="true">·</span>
            <span>কুমিল্লা, বাংলাদেশ</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#courses"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#courses', 'কোর্স');
              }}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              কোর্স
            </a>
            <a
              href="#results"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#results', 'ফলাফল');
              }}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              ফলাফল
            </a>
            <a
              href="#quiz"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#quiz', 'কুইজ');
              }}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              কুইজ
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#faq');
              }}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              প্রশ্নোত্তর
            </a>
            <a
              href={buildWhatsAppUrl('আসসালামু আলাইকুম আলাউদ্দিন স্যার।')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
            >
              হোয়াটসঅ্যাপ: {WHATSAPP_NUMBER_DISPLAY}
            </a>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs text-black/55 hover:text-black dark:text-white/55 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>অ্যাডমিন প্যানেল</span>
            </button>
          </div>
        </div>
      </footer>

      <SampleNotesModal
        course={activeNotesCourse}
        onClose={handleCloseNotes}
        onEnroll={handleSelectCourseForInquiry}
      />

      <AdminPanelModal
        isOpen={adminOpen}
        onClose={handleCloseAdmin}
        content={siteContent}
        onSaveContent={handleSaveSiteContent}
        user={authUser}
        isAdmin={isAdmin}
        authReady={authReady}
      />
    </div>
  );
}

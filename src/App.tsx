import {useCallback, useEffect, useRef, useState} from 'react';
import {Menu, MessageCircle, X} from 'lucide-react';
import type {PageId} from './components/PageHeader';
import {SampleNotesModal} from './components/SampleNotesModal';
import {ContactPage} from './pages/ContactPage';
import {CoursesPage} from './pages/CoursesPage';
import {HERO_REVEAL_IMAGE, HomePage} from './pages/HomePage';
import {MethodPage} from './pages/MethodPage';
import {QuizPage} from './pages/QuizPage';
import {ResultsPage} from './pages/ResultsPage';
import {
  buildWhatsAppUrl,
  type CourseTrack,
  DEFAULT_SITE_CONTENT,
  THEME_STORAGE_KEY,
  WHATSAPP_NUMBER_DISPLAY,
} from './data/courseData';

const NAV_ITEMS: {label: string; page: PageId; hash: string}[] = [
  {label: 'কোর্স', page: 'courses', hash: '#/courses'},
  {label: 'ফলাফল', page: 'results', hash: '#/results'},
  {label: 'কুইজ', page: 'quiz', hash: '#/quiz'},
  {label: 'পদ্ধতি', page: 'method', hash: '#/method'},
  {label: 'যোগাযোগ', page: 'contact', hash: '#/contact'},
];

const PAGE_HASH_MAP: Record<PageId, string> = {
  home: '#/',
  courses: '#/courses',
  results: '#/results',
  quiz: '#/quiz',
  method: '#/method',
  contact: '#/contact',
};

function parseHashToPage(hash: string): PageId {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (clean === 'courses') return 'courses';
  if (clean === 'results') return 'results';
  if (clean === 'quiz') return 'quiz';
  if (clean === 'method' || clean === 'schedule' || clean === 'faq') return 'method';
  if (clean === 'contact' || clean === 'cumilla') return 'contact';
  return 'home';
}

function normalizeCourseTitle(title: string): string {
  const courses = DEFAULT_SITE_CONTENT.courses;
  if (courses.some((c) => c.title === title)) {
    return title;
  }
  const lower = title.toLowerCase();
  if (lower.includes('spoken') || lower.includes('foundation')) {
    return courses[0]?.title || title;
  }
  if (lower.includes('hsc') || lower.includes('academic')) {
    return courses[1]?.title || title;
  }
  if (lower.includes('admission')) {
    return courses[2]?.title || title;
  }
  if (lower.includes('ielts') || lower.includes('executive')) {
    return courses[3]?.title || title;
  }
  return courses[0]?.title || title;
}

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

  const siteContent = DEFAULT_SITE_CONTENT;

  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window !== 'undefined') {
      return parseHashToPage(window.location.hash);
    }
    return 'home';
  });

  const [cursorPos, setCursorPos] = useState({x: -999, y: -999});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNotesCourse, setActiveNotesCourse] = useState<CourseTrack | null>(null);

  const [selectedCourse, setSelectedCourse] = useState<string>(
    () => DEFAULT_SITE_CONTENT.courses[0]?.title || 'Spoken English & Fluency',
  );
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = parseHashToPage(window.location.hash);
      setCurrentPage(nextPage);
      setMobileMenuOpen(false);
      window.scrollTo({top: 0, behavior: 'auto'});
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const preload = new Image();
    preload.src = HERO_REVEAL_IMAGE;
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') {
      setIsPastHero(true);
      return;
    }

    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setIsPastHero(rect.bottom <= 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return;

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
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setMobileMenuOpen(false);
    setCurrentPage(page);
    const targetHash = PAGE_HASH_MAP[page];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, []);

  const handleSelectCourseForInquiry = useCallback(
    (courseTitle: string) => {
      setSelectedCourse(normalizeCourseTitle(courseTitle));
      setFormSubmitted(false);
      navigateTo('contact');
    },
    [navigateTo],
  );

  const handleCloseNotes = useCallback(() => {
    setActiveNotesCourse(null);
  }, []);

  const isDark = theme === 'dark';
  const useLightNav = !isDark && (currentPage !== 'home' || isPastHero);
  const showInnerBarSurface = currentPage !== 'home';

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-black dark:bg-[#0a0a0a] dark:text-white tracking-[-0.02em] transition-colors duration-300"
      style={{fontFamily: "'Inter', 'Noto Sans Bengali', sans-serif"}}
    >
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-3 md:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 p-4 sm:p-5 transition-colors ${
          showInnerBarSurface
            ? 'bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md border-b border-black/10 dark:border-white/10'
            : ''
        }`}
      >
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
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
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={item.hash}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.page);
                }}
                className={`px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  useLightNav
                    ? isActive
                      ? 'bg-black text-white font-semibold'
                      : 'text-black/75 hover:bg-black/10 hover:text-black'
                    : isActive
                      ? 'bg-white text-gray-900 font-semibold'
                      : 'text-white/85 hover:bg-white/20 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigateTo('contact')}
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
            <a
              href="#/"
              aria-current={currentPage === 'home' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-white/15 text-white'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              হোম
            </a>
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.hash}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.page);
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
              onClick={() => navigateTo('contact')}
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

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            siteContent={siteContent}
            cursorPos={cursorPos}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectCourseForInquiry={handleSelectCourseForInquiry}
            onOpenSampleNotes={setActiveNotesCourse}
          />
        )}
        {currentPage === 'courses' && (
          <CoursesPage
            siteContent={siteContent}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectCourseForInquiry={handleSelectCourseForInquiry}
            onOpenSampleNotes={setActiveNotesCourse}
          />
        )}
        {currentPage === 'results' && (
          <ResultsPage
            siteContent={siteContent}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectCourseForInquiry={handleSelectCourseForInquiry}
          />
        )}
        {currentPage === 'quiz' && (
          <QuizPage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onRecommendEnroll={handleSelectCourseForInquiry}
          />
        )}
        {currentPage === 'method' && (
          <MethodPage
            siteContent={siteContent}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectCourseForInquiry={handleSelectCourseForInquiry}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            siteContent={siteContent}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            selectedCourse={selectedCourse}
            onChangeCourse={setSelectedCourse}
            formSubmitted={formSubmitted}
            onSetFormSubmitted={setFormSubmitted}
          />
        )}
      </div>

      <footer className="bg-white border-t border-black/10 text-black/65 dark:bg-[#0a0a0a] dark:border-white/10 dark:text-white/65 py-10 px-5 sm:px-10 md:px-14 transition-colors duration-300">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="flex flex-wrap items-center gap-3 hover:text-black dark:hover:text-white transition-colors"
          >
            <span className="font-playfair italic text-lg text-black dark:text-white">
              Alauddin Sir
            </span>
            <span aria-hidden="true">·</span>
            <span>ইংরেজি কোর্স</span>
            <span aria-hidden="true">·</span>
            <span>কুমিল্লা, বাংলাদেশ</span>
          </a>
          <div className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.page}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.page);
                }}
                className={`transition-colors ${
                  currentPage === item.page
                    ? 'text-black dark:text-white font-medium'
                    : 'hover:text-black dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl('আসসালামু আলাইকুম আলাউদ্দিন স্যার।')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
            >
              হোয়াটসঅ্যাপ: {WHATSAPP_NUMBER_DISPLAY}
            </a>
          </div>
        </div>
      </footer>

      <SampleNotesModal
        course={activeNotesCourse}
        onClose={handleCloseNotes}
        onEnroll={handleSelectCourseForInquiry}
      />
    </div>
  );
}

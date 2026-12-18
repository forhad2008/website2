import {
  ArrowRight,
  Calendar,
  Clock,
  FileText,
  MapPin,
  MessageCircle,
  Play,
} from 'lucide-react';
import {RevealLayer} from '../components/RevealLayer';
import {ThemeToggleSwitch} from '../components/ThemeToggleSwitch';
import heroRevealImage from '../assets/hero-reveal.png';
import type {PageId} from '../components/PageHeader';
import {
  buildWhatsAppUrl,
  type CourseTrack,
  type SiteContent,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/courseData';

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85';

export const HERO_REVEAL_IMAGE = heroRevealImage;

interface HomePageProps {
  siteContent: SiteContent;
  cursorPos: {x: number; y: number};
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectCourseForInquiry: (courseTitle: string) => void;
  onOpenSampleNotes: (course: CourseTrack) => void;
}

export function HomePage({
  siteContent,
  cursorPos,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectCourseForInquiry,
  onOpenSampleNotes,
}: HomePageProps) {
  return (
    <>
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
          image={HERO_REVEAL_IMAGE}
          cursorX={cursorPos.x}
          cursorY={cursorPos.y}
        />

        <div className="relative z-50 h-full w-full flex flex-col items-center justify-center px-5 pt-12 pb-16 sm:block sm:p-0">
          <div className="w-full max-w-md sm:max-w-none flex flex-col items-center text-center py-6 px-3 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.45)_0%,transparent_75%)] sm:bg-none sm:p-0 sm:rounded-none">
            <div className="sm:absolute sm:top-[17%] lg:top-[18%] sm:left-0 sm:right-0 flex flex-col items-center text-center sm:px-8 pointer-events-none mb-5 sm:mb-0">
              <h1 className="text-white leading-[1.06] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)] sm:drop-shadow-none">
                <span
                  className="block font-hero-display font-bold text-[clamp(2.2rem,5.8vw,4.65rem)] tracking-[-0.03em] hero-anim hero-reveal"
                  style={{animationDelay: '0.25s'}}
                >
                  Master English
                </span>
                <span
                  className="block font-hero-sub font-medium text-[clamp(1.5rem,3.9vw,3.15rem)] tracking-[-0.02em] mt-1 sm:mt-1.5 text-white/85 hero-anim hero-reveal"
                  style={{animationDelay: '0.42s'}}
                >
                  with Alauddin Sir
                </span>
              </h1>
            </div>

            <div className="w-full sm:w-auto sm:absolute sm:bottom-14 md:bottom-16 lg:bottom-20 sm:left-10 sm:right-10 md:left-14 md:right-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div
                className="hidden sm:block max-w-[240px] md:max-w-[270px] lg:max-w-[295px] text-left hero-anim hero-fade"
                style={{animationDelay: '0.7s'}}
              >
                <p className="text-xs md:text-sm lg:text-[15px] text-white/80 leading-relaxed">
                  সঠিক গ্রামার, সাবলীল স্পোকেন এবং একাডেমিক রাইটিংয়ের পরিপূর্ণ গাইডলাইন—সরাসরি আলাউদ্দিন স্যারের তত্ত্বাবধানে, কুমিল্লা, বাংলাদেশ।
                </p>
              </div>

              <div
                className="w-full max-w-[300px] mx-auto sm:mx-0 sm:max-w-[240px] md:max-w-[270px] lg:max-w-[295px] flex flex-col items-center text-center sm:items-start sm:text-left gap-4 sm:gap-5 hero-anim hero-fade"
                style={{animationDelay: '0.85s'}}
              >
                <p className="text-[13px] sm:text-xs md:text-sm lg:text-[15px] text-white/90 sm:text-white/80 leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] sm:drop-shadow-none">
                  কুমিল্লায় Spoken English, HSC ও বিশ্ববিদ্যালয় ভর্তি এবং IELTS-এর ছোট ব্যাচে ভর্তি চলছে। হোয়াটসঅ্যাপ:{' '}
                  <span className="whitespace-nowrap">{WHATSAPP_NUMBER_DISPLAY}</span>।
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs sm:text-sm font-medium px-7 py-2.5 sm:py-3 rounded-full shadow-lg shadow-black/35 sm:shadow-none transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  কোর্স দেখুন
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="bg-white text-black dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300">
        {/* 01. Featured Courses Overview */}
        <section className="border-t border-black/10 dark:border-white/10 py-20 sm:py-24 px-5 sm:px-10 md:px-14">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
                01. কোর্সসমূহ
              </p>
              <ThemeToggleSwitch isDark={isDark} onToggle={onToggleTheme} />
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
                  onClick={() => onNavigate('quiz')}
                  className="text-xs font-medium text-black hover:text-[#c85212] dark:text-white dark:hover:text-[#e8702a] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  ফ্রি লেভেল কুইজ দিন
                </button>
              </div>
            )}

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10 dark:border-white/10">
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white max-w-2xl leading-tight">
                প্রতিটি ধাপের জন্য সুশৃঙ্খল{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  English
                </span>{' '}
                কোর্স
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                <span>সব কোর্স ও সিলেবাস দেখুন</span>
                <ArrowRight className="w-4 h-4 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10 dark:bg-white/10 dark:border-white/10">
              {siteContent.courses.map((track) => (
                <article
                  key={track.id}
                  className="bg-white dark:bg-[#0a0a0a] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-black/60 dark:text-white/60">
                      <span className="tabular-nums">{track.index}</span>
                      <span>{track.meta}</span>
                    </div>
                    <h3 className="mt-3 text-xl sm:text-2xl font-medium text-black dark:text-white tracking-tight">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                      {track.description}
                    </p>
                    <div className="mt-5 grid grid-cols-3 gap-3 border-t border-black/10 dark:border-white/10 pt-3.5 text-xs">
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
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectCourseForInquiry(track.title)}
                      className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>আবেদন করুন</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenSampleNotes(track)}
                      className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                      <span>নমুনা নোট</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Results Snapshot & Level Quiz Invitation */}
        <section className="border-t border-black/10 dark:border-white/10 py-20 sm:py-24 px-5 sm:px-10 md:px-14">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10">
              <div>
                <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
                  02. সাফল্য ও মূল্যায়ন
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-normal tracking-tight text-black dark:text-white leading-tight">
                  কুমিল্লার শিক্ষার্থীদের বাস্তব{' '}
                  <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                    অগ্রগতি
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                <span>শিক্ষার্থীদের মতামত দেখুন</span>
                <ArrowRight className="w-4 h-4 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
              </button>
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

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                    03. ফ্রি লেভেল যাচাই কুইজ
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-normal text-black dark:text-white leading-snug">
                    ৫ মিনিটে যাচাই করুন আপনার বর্তমান{' '}
                    <span className="font-playfair italic">English</span> লেভেল
                  </h3>
                  <p className="mt-3 text-sm text-black/70 dark:text-white/70 leading-relaxed">
                    ১৫টি প্রশ্নের সময়নিয়ন্ত্রিত কুইজ দিয়ে তাৎক্ষণিক ব্যাখ্যাসহ জেনে নিন কোন ব্যাচটি আপনার জন্য সবচেয়ে উপযুক্ত।
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>কুইজ পেজে যান</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('method')}
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                    <span>পদ্ধতি ও সময়সূচি</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                    04. কুমিল্লা সেন্টার ও ভর্তি
                  </p>
                  <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white">
                    সরাসরি ও অনলাইন ক্লাস
                  </h3>
                  <div className="space-y-2 text-xs sm:text-sm text-black/75 dark:text-white/75 pt-1">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#c85212] dark:text-[#e8702a] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{siteContent.centerLocation.cityLabel}</span>
                    </p>
                    <p className="flex items-start gap-2 tabular-nums">
                      <Clock className="w-4 h-4 text-[#c85212] dark:text-[#e8702a] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{siteContent.centerLocation.visitingHours}</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>ভর্তি ফর্ম ও ঠিকানা</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'আসসালামু আলাইকুম আলাউদ্দিন স্যার, কুমিল্লায় আপনার ইংরেজি কোর্সে ভর্তি সম্পর্কে জানতে চাই।',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                    <span>হোয়াটসঅ্যাপ</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

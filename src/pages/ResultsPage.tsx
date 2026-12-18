import {useState} from 'react';
import {ArrowRight, Play} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import type {SiteContent} from '../data/courseData';

interface ResultsPageProps {
  siteContent: SiteContent;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectCourseForInquiry: (courseTitle: string) => void;
}

type TestimonialFilter = 'all' | 'spoken' | 'academic' | 'admission-ielts';

export function ResultsPage({
  siteContent,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectCourseForInquiry,
}: ResultsPageProps) {
  const [testimonialFilter, setTestimonialFilter] = useState<TestimonialFilter>('all');

  const filteredTestimonials =
    testimonialFilter === 'all'
      ? siteContent.testimonials
      : siteContent.testimonials.filter((item) => item.trackCategory === testimonialFilter);

  return (
    <main className="bg-white text-black dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="02. সাফল্য ও শিক্ষার্থীদের মতামত"
        titlePrefix="কুমিল্লার শিক্ষার্থীদের বাস্তব"
        titleAccent="অগ্রগতি"
        titleSuffix="ও ফলাফল"
        description="নিয়মিত অনুশীলন, লাইন-বাই-লাইন খাতা মূল্যায়ন এবং ছোট ব্যাচের ব্যক্তিগত তত্ত্বাবধানে শিক্ষার্থীরা বোর্ড পরীক্ষা, ভর্তি ও IELTS-এ ধারাবাহিক সাফল্য পাচ্ছে।"
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      >
        <div
          className="inline-flex flex-wrap gap-1 p-1 bg-black/[0.05] border border-black/10 dark:bg-white/[0.05] dark:border-white/10 rounded-xl"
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
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
      </PageHeader>

      <section className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10">
          <div className="py-7 sm:pr-6">
            <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
              Band 7.0 – 8.0
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
              IELTS Writing ও Speaking ফোকাসড মক টেস্টে নিয়মিত সাফল্য
            </p>
          </div>
          <div className="py-7 sm:px-6">
            <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
              HSC A+ ও ৯০%+
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
              ফ্রি-হ্যান্ড রাইটিং ও নির্ভুল গ্রামারে কুমিল্লা বোর্ডে ধারাবাহিক ফলাফল
            </p>
          </div>
          <div className="py-7 sm:pl-6">
            <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
              ১২ – ২০ জন / ব্যাচ
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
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
              <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-end justify-between gap-3">
                <div>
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
                <button
                  type="button"
                  onClick={() => onSelectCourseForInquiry(item.trackLabel)}
                  className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  ব্যাচে আবেদন →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a]">
              পরবর্তী ধাপ
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-normal text-black dark:text-white">
              আপনি কোন ব্যাচ থেকে শুরু করবেন নিশ্চিত নন?
            </h2>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70 leading-relaxed">
              ৫ মিনিটের ফ্রি লেভেল কুইজ দিয়ে নিজের গ্রামার ও ব্যবহারিক ইংরেজির অবস্থান যাচাই করুন অথবা সরাসরি ভর্তি ফর্মে আবেদন করুন।
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>ফ্রি লেভেল কুইজ দিন</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>ভর্তি ফর্ম</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

import {useState} from 'react';
import {ArrowRight, Calendar, ChevronDown, MessageCircle} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import {
  buildWhatsAppUrl,
  METHOD_PILLARS,
  type ScheduleKey,
  type SiteContent,
} from '../data/courseData';

interface MethodPageProps {
  siteContent: SiteContent;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectCourseForInquiry: (courseTitle: string) => void;
}

export function MethodPage({
  siteContent,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectCourseForInquiry,
}: MethodPageProps) {
  const [activeSchedule, setActiveSchedule] = useState<ScheduleKey>('foundation');
  const [openFaqId, setOpenFaqId] = useState<string>('f1');

  const currentSchedule = siteContent.schedules[activeSchedule];

  return (
    <main className="bg-white text-black dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="04. শিক্ষাদান পদ্ধতি, সময়সূচি ও প্রশ্নোত্তর"
        titlePrefix="যেভাবে শিক্ষার্থীরা ইংরেজিতে"
        titleAccent="দক্ষতা"
        titleSuffix="অর্জন করে"
        description="মুখস্থ বিদ্যা পরীক্ষার হলে বা ইন্টারভিউতে কাজে আসে না। আলাউদ্দিন স্যার ইংরেজিকে একটি সহজ ও যৌক্তিক কাঠামোর মাধ্যমে শেখান, যাতে আপনি নির্ভয়ে লিখতে ও বলতে পারেন।"
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      />

      <section className="max-w-6xl mx-auto pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] mb-4">
            শিক্ষাদানের ৪টি মূল স্তম্ভ
          </p>
          <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
            {METHOD_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                    {pillar.number}
                  </span>
                  <h2 className="text-base sm:text-lg font-medium text-black dark:text-white">
                    {pillar.title}
                  </h2>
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
          <h2 className="mt-3 text-2xl sm:text-3xl font-normal text-black dark:text-white">
            ব্যাচের সময়সূচি ও আসন তথ্য
          </h2>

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
                onClick={() => onSelectCourseForInquiry(currentSchedule.label)}
                className="inline-flex items-center justify-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>ভর্তি ফর্ম</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto mt-20 pt-16 border-t border-black/10 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-4">
          <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium">
            সাধারণ প্রশ্নোত্তর (FAQ)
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
      </section>
    </main>
  );
}

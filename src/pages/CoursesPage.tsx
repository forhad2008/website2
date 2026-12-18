import {useState} from 'react';
import {ArrowRight, FileText, MessageCircle} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import {
  buildWhatsAppUrl,
  type CourseTrack,
  type ScheduleKey,
  type SiteContent,
} from '../data/courseData';

interface CoursesPageProps {
  siteContent: SiteContent;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectCourseForInquiry: (courseTitle: string) => void;
  onOpenSampleNotes: (course: CourseTrack) => void;
}

type CourseFilter = 'all' | 'spoken' | 'hsc' | 'admission' | 'ielts';

const COURSE_SCHEDULE_MAP: Record<string, ScheduleKey> = {
  spoken: 'foundation',
  hsc: 'academic',
  admission: 'academic',
  ielts: 'ielts',
};

export function CoursesPage({
  siteContent,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectCourseForInquiry,
  onOpenSampleNotes,
}: CoursesPageProps) {
  const [filter, setFilter] = useState<CourseFilter>('all');

  const visibleCourses =
    filter === 'all'
      ? siteContent.courses
      : siteContent.courses.filter((course) => course.id === filter);

  return (
    <main className="bg-white text-black dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="01. কোর্সসমূহ ও বিস্তারিত সিলেবাস"
        titlePrefix="প্রতিটি ধাপের জন্য সুশৃঙ্খল"
        titleAccent="English"
        titleSuffix="কোর্স"
        description="প্রতিটি ব্যাচে স্পষ্ট গ্রামারের পাশাপাশি বাস্তব স্পোকেন ও রাইটিং অনুশীলন করানো হয় সরাসরি আলাউদ্দিন স্যারের তত্ত্বাবধানে।"
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      >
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

        <div
          className="inline-flex flex-wrap gap-1 p-1 bg-black/[0.05] border border-black/10 dark:bg-white/[0.05] dark:border-white/10 rounded-xl"
          role="tablist"
          aria-label="কোর্স ফিল্টার"
        >
          {(
            [
              ['all', 'সব কোর্স'],
              ['spoken', 'Spoken English'],
              ['hsc', 'HSC & Academic'],
              ['admission', 'Admission'],
              ['ielts', 'IELTS Track'],
            ] as const
          ).map(([key, label]) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(key)}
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

      <section className="max-w-6xl mx-auto pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10 dark:bg-white/10 dark:border-white/10">
          {visibleCourses.map((track) => (
            <article
              key={track.id}
              className="bg-white dark:bg-[#0a0a0a] p-7 sm:p-9 flex flex-col justify-between gap-6 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-black/60 dark:text-white/60">
                  <span className="tabular-nums">{track.index}</span>
                  <span>{track.meta}</span>
                </div>
                <h2 className="mt-4 text-2xl font-medium text-black dark:text-white tracking-tight">
                  {track.title}
                </h2>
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

                <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10">
                  <p className="text-xs font-medium text-black/55 dark:text-white/55 mb-2">
                    মূল সিলেবাসের অংশবিশেষ
                  </p>
                  <p className="text-xs text-black/75 dark:text-white/75 leading-relaxed">
                    {track.sampleNote.syllabusTopics.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-black/10 dark:border-white/10 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onSelectCourseForInquiry(track.title)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>এই ব্যাচে আবেদন করুন</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenSampleNotes(track)}
                    className="flex-1 min-w-fit inline-flex items-center justify-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-[#c85212] dark:text-[#e8702a] shrink-0" aria-hidden="true" />
                    <span>নমুনা নোট ও সিলেবাস</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `আসসালামু আলাইকুম আলাউদ্দিন স্যার, "${track.title}" (${track.fee}, শুরু: ${track.startDate}) ব্যাচের আসন সম্পর্কে জানতে চাই।`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-fit inline-flex items-center justify-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#c85212] dark:text-[#e8702a] shrink-0" aria-hidden="true" />
                    <span>হোয়াটসঅ্যাপে জিজ্ঞাসা করুন</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Batch Comparison Summary */}
        <div className="mt-16 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
            <div>
              <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a]">
                একনজরে সব ব্যাচ
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-medium text-black dark:text-white">
                কোর্স ফি, সময়সূচি ও আসন তুলনা
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('method')}
              className="text-xs sm:text-sm font-medium text-black/75 hover:text-[#c85212] dark:text-white/75 dark:hover:text-[#e8702a] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              সম্পূর্ণ শিক্ষাদান পদ্ধতি দেখুন
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 text-black/55 dark:text-white/55">
                  <th className="py-3 pr-4 font-medium">কোর্স</th>
                  <th className="py-3 px-4 font-medium">ক্লাসের দিন</th>
                  <th className="py-3 px-4 font-medium">সময়</th>
                  <th className="py-3 px-4 font-medium">ফি</th>
                  <th className="py-3 pl-4 font-medium text-right">বাকি আসন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {siteContent.courses.map((track) => {
                  const schedule = siteContent.schedules[COURSE_SCHEDULE_MAP[track.id] || 'foundation'];
                  return (
                    <tr key={track.id}>
                      <td className="py-3.5 pr-4 font-medium text-black dark:text-white whitespace-nowrap">
                        {track.title}
                      </td>
                      <td className="py-3.5 px-4 text-black/75 dark:text-white/75 whitespace-nowrap">
                        {schedule.days}
                      </td>
                      <td className="py-3.5 px-4 text-black/75 dark:text-white/75 tabular-nums whitespace-nowrap">
                        {schedule.timing}
                      </td>
                      <td className="py-3.5 px-4 text-black dark:text-white tabular-nums whitespace-nowrap">
                        {track.fee}
                      </td>
                      <td className="py-3.5 pl-4 text-right text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums whitespace-nowrap">
                        {track.seatsLeft} / {track.totalSeats}টি
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

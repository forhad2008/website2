import React, {useState} from 'react';
import {
  BookOpen,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import {
  buildWhatsAppUrl,
  type SiteContent,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/courseData';

interface ContactPageProps {
  siteContent: SiteContent;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  selectedCourse: string;
  onChangeCourse: (courseTitle: string) => void;
  formSubmitted: boolean;
  onSetFormSubmitted: (submitted: boolean) => void;
}

export function ContactPage({
  siteContent,
  isDark,
  onToggleTheme,
  onNavigate,
  selectedCourse,
  onChangeCourse,
  formSubmitted,
  onSetFormSubmitted,
}: ContactPageProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [studyMode, setStudyMode] = useState<'সরাসরি (কুমিল্লা, বাংলাদেশ)' | 'লাইভ অনলাইন'>(
    'সরাসরি (কুমিল্লা, বাংলাদেশ)',
  );
  const [formError, setFormError] = useState('');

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
    onSetFormSubmitted(true);
  };

  const inquiryWhatsAppMessage = `আসসালামু আলাইকুম আলাউদ্দিন স্যার, আমি ${
    studentName.trim() || 'একজন শিক্ষার্থী'
  } (${studentPhone.trim() || 'নম্বর'})। আমি "${selectedCourse}" (${studyMode}) কোর্সে ভর্তি হতে আগ্রহী।`;

  return (
    <main className="bg-white text-black dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="05. ভর্তি, ঠিকানা ও যোগাযোগ"
        titlePrefix="কুমিল্লা, বাংলাদেশে"
        titleAccent="সরাসরি"
        titleSuffix="ক্লাস"
        description="ভর্তি, ব্যাচের সময় বা লেভেল যাচাইয়ের জন্য সরাসরি আলাউদ্দিন স্যারের সাথে হোয়াটসঅ্যাপে যোগাযোগ করুন অথবা কুমিল্লা সেন্টারে আসুন।"
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      />

      <section className="max-w-6xl mx-auto pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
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

          <div className="flex items-start gap-3.5 border-t border-black/10 dark:border-white/10 pt-6">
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

          <div className="flex items-start gap-3.5 border-t border-black/10 dark:border-white/10 pt-6">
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

        <div className="lg:col-span-7 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-9 transition-colors">
          <h2 className="text-2xl font-medium text-black dark:text-white">
            ব্যাচে ভর্তির আবেদন ফর্ম
          </h2>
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
                  onClick={() => onSetFormSubmitted(false)}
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
                  onChange={(e) => onChangeCourse(e.target.value)}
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
      </section>
    </main>
  );
}

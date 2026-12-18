import {useEffect, useState} from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clock,
  MessageCircle,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import {buildWhatsAppUrl, QUIZ_QUESTIONS} from '../data/courseData';

const QUIZ_DURATION_SECONDS = 5 * 60;

interface LevelQuizSectionProps {
  onRecommendEnroll: (courseTitle: string) => void;
  embedded?: boolean;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getRecommendation(score: number): {
  levelLabel: string;
  courseTitle: string;
  summary: string;
} {
  if (score <= 5) {
    return {
      levelLabel: 'Foundation / Beginner Level',
      courseTitle: 'Spoken English & Fluency',
      summary:
        'আপনার বেসিক গ্রামার ও বাক্য গঠনের ভিত্তি আরও শক্ত করা প্রয়োজন। জড়তা কাটিয়ে সাবলীল ইংরেজি শুরু করতে Spoken & Foundation ব্যাচটি সবচেয়ে উপযুক্ত।',
    };
  }
  if (score <= 10) {
    return {
      levelLabel: 'Intermediate Academic Level',
      courseTitle: 'HSC & Academic Grammar',
      summary:
        'আপনার ইংরেজির ভিত্তি ভালো, তবে Preposition, Conditional এবং সূক্ষ্ম গ্রামার নিয়মে আরও অনুশীলন দরকার। HSC & Academic বা Admission ব্যাচ থেকে দ্রুত উন্নতি করতে পারবেন।',
    };
  }
  return {
    levelLabel: 'Advanced / Test-Ready Level',
    courseTitle: 'IELTS Intensive Track',
    summary:
      'আপনার গ্রামার ও ব্যবহারিক ইংরেজির দখল বেশ শক্ত। University Admission বা IELTS Intensive Track-এ সরাসরি উচ্চতর স্কোরের জন্য প্রস্তুতি নিতে পারেন।',
  };
}

export function LevelQuizSection({onRecommendEnroll, embedded = false}: LevelQuizSectionProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(QUIZ_DURATION_SECONDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQuestion.id];

  useEffect(() => {
    if (!hasStarted || showResults || isExpired) {
      return;
    }

    const timerId = window.setInterval(() => {
      setTimeLeftSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [hasStarted, showResults, isExpired]);

  useEffect(() => {
    if (hasStarted && !showResults && !isExpired && timeLeftSeconds === 0) {
      setIsExpired(true);
      setAnswers({});
      setCurrentIndex(0);
    }
  }, [hasStarted, showResults, isExpired, timeLeftSeconds]);

  const correctCount = QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const answeredCount = Object.keys(answers).length;
  const recommendation = getRecommendation(correctCount);
  const elapsedSeconds = QUIZ_DURATION_SECONDS - timeLeftSeconds;
  const isLowTime = timeLeftSeconds <= 60;

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setTimeLeftSeconds(QUIZ_DURATION_SECONDS);
    setIsExpired(false);
    setShowResults(false);
    setHasStarted(true);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!hasStarted || isExpired || showResults) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNextOrSubmit = () => {
    if (isExpired) return;
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleEarlySubmit = () => {
    if (isExpired || answeredCount < totalQuestions) return;
    setShowResults(true);
  };

  const whatsAppQuizMessage = `আসসালামু আলাইকুম আলাউদ্দিন স্যার, আমি ওয়েবসাইটে ৫ মিনিটের English Level Quiz-এ (${formatTimer(
    elapsedSeconds,
  )} সময়ে) ${totalQuestions}-এর মধ্যে ${correctCount} পেয়েছি (${
    recommendation.levelLabel
  })। আমার জন্য "${recommendation.courseTitle}" বা উপযুক্ত ব্যাচ সম্পর্কে জানতে চাই।`;

  const handleStartFromIntro = () => {
    handleStartQuiz();
    window.setTimeout(() => {
      document.getElementById('quiz-card')?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 50);
  };

  return (
    <section
      id="quiz"
      className={
        embedded
          ? 'pt-10 sm:pt-12'
          : 'scroll-mt-20 border-t border-black/10 dark:border-white/10 py-16 sm:py-28 px-5 sm:px-10 md:px-14'
      }
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          {embedded ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a]">
                  স্কোর ও লেভেল নির্দেশিকা
                </p>
                <h2 className="mt-2 text-2xl font-medium text-black dark:text-white">
                  আপনার ফলাফল অনুযায়ী ব্যাচ
                </h2>
              </div>

              <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 text-sm">
                <div className="py-4">
                  <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                    ০ – ৫ সঠিক · Foundation
                  </p>
                  <p className="mt-1 font-medium text-black dark:text-white">
                    Spoken English &amp; Fluency
                  </p>
                  <p className="mt-1 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                    বেসিক গ্রামার, বাক্য গঠন ও কথা বলার জড়তা কাটানোর জন্য আদর্শ।
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                    ৬ – ১০ সঠিক · Intermediate
                  </p>
                  <p className="mt-1 font-medium text-black dark:text-white">
                    HSC &amp; Academic Grammar
                  </p>
                  <p className="mt-1 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                    বোর্ড ও ভর্তি পরীক্ষার নির্ভুল গ্রামার এবং ফ্রি-হ্যান্ড রাইটিং উন্নতির জন্য।
                  </p>
                </div>
                <div className="py-4">
                  <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                    ১১ – ১৫ সঠিক · Advanced
                  </p>
                  <p className="mt-1 font-medium text-black dark:text-white">
                    IELTS Intensive Track
                  </p>
                  <p className="mt-1 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                    উচ্চতর ব্যান্ড স্কোর ও বিশ্ববিদ্যালয় ভর্তির চূড়ান্ত প্রস্তুতির জন্য।
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
                03. ফ্রি লেভেল যাচাই কুইজ
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white leading-tight">
                ৫ মিনিটে যাচাই করুন আপনার{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  English
                </span>{' '}
                লেভেল
              </h2>
              <p className="mt-4 text-sm sm:text-base text-black/70 dark:text-white/70 leading-relaxed">
                ভর্তির আগে নিজের গ্রামার ও ব্যবহারিক ইংরেজির বর্তমান অবস্থান দেখে নিন। ১৫টি প্রশ্নের উত্তর নির্ধারিত ৫ মিনিটের মধ্যে জমা দিলে তাৎক্ষণিক ব্যাখ্যা ও উপযুক্ত কোর্সের পরামর্শ পাবেন।
              </p>
            </>
          )}

          {!hasStarted && (
            <div className="mt-6 lg:hidden">
              <button
                type="button"
                onClick={handleStartFromIntro}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>কুইজ শুরু করুন</span>
              </button>
            </div>
          )}

          <div className="mt-6 sm:mt-8 border-t border-black/10 dark:border-white/10 pt-5 sm:pt-6 space-y-2.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
            <p className="tabular-nums">
              মোট প্রশ্ন: {totalQuestions}টি · নির্ধারিত সময়: ০৫:০০ মিনিট
            </p>
            <p>
              কুইজ শুরু করার সাথে সাথে টাইমার চলবে—৫ মিনিট শেষ হওয়ার আগেই সব উত্তর জমা না দিলে প্রথম থেকে আবার দিতে হবে।
            </p>
          </div>
        </div>

        <div
          id="quiz-card"
          className="scroll-mt-24 lg:col-span-7 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-5 sm:p-9 transition-colors"
        >
          {!hasStarted ? (
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center justify-between gap-4 pb-3.5 sm:pb-5 border-b border-black/10 dark:border-white/10 text-xs text-black/60 dark:text-white/60">
                <span>লেভেল এসেসমেন্ট নির্দেশিকা</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-black dark:text-white tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                  <span>০৫:০০ মিনিট</span>
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-medium text-black dark:text-white">
                  ১৫টি প্রশ্নের সময়নিয়ন্ত্রিত কুইজ
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-black/75 dark:text-white/75 leading-relaxed">
                  নিচের &ldquo;কুইজ শুরু করুন&rdquo; বাটনে ক্লিক করার সাথে সাথে ৫ মিনিটের কাউন্টডাউন শুরু হবে। সময় শেষ হওয়ার আগেই সবগুলো প্রশ্নের উত্তর দিয়ে জমা দিন।
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-y border-black/10 dark:border-white/10 py-3 sm:py-4 text-xs">
                <div>
                  <p className="text-black/50 dark:text-white/50">প্রশ্ন সংখ্যা</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-black dark:text-white tabular-nums">
                    {totalQuestions}টি MCQ
                  </p>
                </div>
                <div>
                  <p className="text-black/50 dark:text-white/50">মোট সময়</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                    ০৫:০০ মিনিট
                  </p>
                </div>
                <div>
                  <p className="text-black/50 dark:text-white/50">সময় শেষ হলে</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-black dark:text-white leading-snug">
                    পুনরায় শুরু
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartQuiz}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>কুইজ শুরু করুন</span>
              </button>
            </div>
          ) : isExpired ? (
            <div className="space-y-6" role="alert">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#c85212] dark:text-[#e8702a]">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  <span>সময় শেষ</span>
                </div>
                <span className="text-sm font-medium text-[#c85212] dark:text-[#e8702a] tabular-nums">
                  ০০:০০ বাকি
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-medium text-black dark:text-white">
                  ৫ মিনিট শেষ — উত্তর জমা দেওয়া যায়নি
                </h3>
                <p className="mt-3 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                  নির্ধারিত ৫ মিনিটের মধ্যে সবগুলো উত্তর জমা না দেওয়ায় এই কুইজটি সম্পন্ন হয়নি এবং পূর্বের উত্তরগুলো বাতিল করা হয়েছে। সঠিক ফলাফল ও কোর্স পরামর্শ পেতে আবার প্রথম থেকে উত্তর দিন।
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>আবার প্রথম থেকে শুরু করুন</span>
                </button>
              </div>
            </div>
          ) : !showResults ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/10 dark:border-white/10">
                <span className="text-xs text-black/60 dark:text-white/60">
                  {currentQuestion.category}
                </span>

                <div className="flex items-center gap-4">
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium tabular-nums ${
                      isLowTime
                        ? 'text-[#c85212] dark:text-[#e8702a]'
                        : 'text-black dark:text-white'
                    }`}
                    aria-live="polite"
                  >
                    <Clock
                      className={`w-4 h-4 shrink-0 ${
                        isLowTime
                          ? 'text-[#c85212] dark:text-[#e8702a]'
                          : 'text-black/65 dark:text-white/65'
                      }`}
                      aria-hidden="true"
                    />
                    <span>বাকি সময়: {formatTimer(timeLeftSeconds)}</span>
                    {isLowTime && (
                      <span className="text-xs font-normal">(১ মিনিটের কম)</span>
                    )}
                  </div>

                  <span className="text-xs text-black/60 dark:text-white/60 tabular-nums">
                    প্রশ্ন {currentIndex + 1} / {totalQuestions}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="w-full h-1 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#e8702a] transition-transform duration-300 origin-left"
                    style={{
                      transform: `scaleX(${(currentIndex + 1) / totalQuestions})`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-black/50 dark:text-white/50 tabular-nums">
                  <span>অগ্রগতি: {answeredCount} / {totalQuestions} উত্তর দেওয়া হয়েছে</span>
                  <span>মোট সময়: {formatTimer(timeLeftSeconds)} / 05:00</span>
                </div>
              </div>

              <h3 className="mt-6 text-lg sm:text-xl font-medium text-black dark:text-white leading-relaxed">
                {currentQuestion.prompt}
              </h3>

              <div
                className="mt-6 space-y-3"
                role="radiogroup"
                aria-label={`প্রশ্ন ${currentIndex + 1}`}
              >
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full min-h-[46px] px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#e8702a] bg-[#e8702a]/10 text-black dark:bg-[#e8702a]/15 dark:text-white font-medium'
                          : 'border-black/15 bg-white text-black/80 hover:border-black/35 dark:border-white/15 dark:bg-white/[0.04] dark:text-white/85 dark:hover:border-white/35'
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                          isSelected
                            ? 'border-[#e8702a] bg-[#e8702a]'
                            : 'border-black/25 dark:border-white/30'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentIndex === 0}
                  className="px-5 py-2.5 rounded-full border border-black/20 text-black hover:bg-black/5 disabled:opacity-40 disabled:cursor-not-allowed dark:border-white/20 dark:text-white dark:hover:bg-white/10 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  আগের প্রশ্ন
                </button>

                <div className="flex items-center gap-3">
                  {answeredCount === totalQuestions && currentIndex < totalQuestions - 1 && (
                    <button
                      type="button"
                      onClick={handleEarlySubmit}
                      className="text-xs sm:text-sm font-medium text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      ফলাফল জমা দিন
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNextOrSubmit}
                    disabled={selectedOption === undefined}
                    className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {currentIndex === totalQuestions - 1
                        ? 'উত্তর জমা দিন'
                        : 'পরবর্তী প্রশ্ন'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
                <div>
                  <p className="text-xs text-[#c85212] dark:text-[#e8702a] font-medium">
                    {recommendation.levelLabel}
                  </p>
                  <h3 className="mt-1 text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                    আপনার স্কোর: {correctCount} / {totalQuestions}
                  </h3>
                  <p className="mt-1 text-xs text-black/60 dark:text-white/60 tabular-nums">
                    ব্যবহৃত সময়: {formatTimer(elapsedSeconds)} / 05:00
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/20 text-black hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>পুনরায় পরীক্ষা দিন</span>
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-white/[0.04] p-5">
                <p className="text-xs text-black/55 dark:text-white/55">
                  প্রস্তাবিত কোর্স
                </p>
                <p className="mt-1 text-lg font-medium text-black dark:text-white">
                  {recommendation.courseTitle}
                </p>
                <p className="mt-2 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                  {recommendation.summary}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRecommendEnroll(recommendation.courseTitle)}
                    className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>এই ব্যাচে আবেদন করুন</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(whatsAppQuizMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                    <span>স্কোর হোয়াটসঅ্যাপে পাঠান</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <p className="text-xs font-medium text-black/60 dark:text-white/60">
                  উত্তর ও ব্যাখ্যা
                </p>
                <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userChoice = answers[q.id];
                    const isCorrect = userChoice === q.correctIndex;
                    return (
                      <div key={q.id} className="py-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-xs sm:text-sm font-medium text-black dark:text-white">
                            <span className="tabular-nums mr-1.5">{idx + 1}.</span>
                            {q.prompt}
                          </p>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                              isCorrect
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-[#c85212] dark:text-[#e8702a]'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>সঠিক</span>
                              </>
                            ) : (
                              <>
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>সঠিক: {q.options[q.correctIndex]}</span>
                              </>
                            )}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-black/65 dark:text-white/65 leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

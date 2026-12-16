import {useEffect, useRef, useState} from 'react';
import {ArrowRight, BookOpen, Check, Copy, X} from 'lucide-react';
import type {CourseTrack} from '../data/courseData';

interface SampleNotesModalProps {
  course: CourseTrack | null;
  onClose: () => void;
  onEnroll: (courseTitle: string) => void;
}

export function SampleNotesModal({
  course,
  onClose,
  onEnroll,
}: SampleNotesModalProps) {
  const [copiedNote, setCopiedNote] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const courseId = course?.id ?? null;

  useEffect(() => {
    setCopiedNote(false);
  }, [courseId]);

  useEffect(() => {
    if (!courseId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [courseId]);

  if (!course) return null;

  const handleCopyNotes = async () => {
    const lines = [
      `${course.title} — ${course.sampleNote.topic}`,
      '',
      course.sampleNote.explanation,
      '',
      ...course.sampleNote.examples.map(
        (ex, i) => `${i + 1}. ${ex.english}\n   (${ex.bangla})`,
      ),
      '',
      'কোর্স সিলেবাস:',
      ...course.sampleNote.syllabusTopics.map((topic) => `- ${topic}`),
      '',
      'আলাউদ্দিন স্যার · কুমিল্লা, বাংলাদেশ · হোয়াটসঅ্যাপ: +880 1761-440629',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2200);
    } catch {
      setCopiedNote(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-notes-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-black/15 bg-white text-black dark:border-white/15 dark:bg-[#0f1014] dark:text-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#c85212] dark:text-[#e8702a] font-medium">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>ফ্রি স্যাম্পল লেকচার নোট ও সিলেবাস</span>
            </div>
            <h3
              id="sample-notes-title"
              className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight"
            >
              {course.title}
            </h3>
            <p className="mt-1.5 text-xs text-black/60 dark:text-white/60 tabular-nums">
              {course.fee} · বাকি আসন: {course.seatsLeft}/{course.totalSeats} · শুরু:{' '}
              {course.startDate}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="w-10 h-10 rounded-full border border-black/15 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <p className="text-xs font-medium text-black/55 dark:text-white/55">
              নমুনা টপিক
            </p>
            <h4 className="mt-1 text-lg font-medium">{course.sampleNote.topic}</h4>
            <p className="mt-2 text-sm text-black/75 dark:text-white/75 leading-relaxed">
              {course.sampleNote.explanation}
            </p>
          </div>

          <div className="divide-y divide-black/10 border border-black/10 rounded-xl bg-neutral-50 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
            {course.sampleNote.examples.map((ex, idx) => (
              <div key={ex.english} className="p-4 sm:p-5">
                <p className="text-sm font-medium text-black dark:text-white leading-relaxed">
                  <span className="text-[#c85212] dark:text-[#e8702a] tabular-nums mr-2">
                    0{idx + 1}.
                  </span>
                  {ex.english}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-black/65 dark:text-white/65 leading-relaxed">
                  {ex.bangla}
                </p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-medium text-black/55 dark:text-white/55 mb-3">
              কোর্সের মূল সিলেবাস
            </p>
            <ul className="space-y-2 border-t border-black/10 dark:border-white/10 pt-4">
              {course.sampleNote.syllabusTopics.map((topic) => (
                <li
                  key={topic}
                  className="text-sm text-black/80 dark:text-white/80 flex items-start gap-2.5"
                >
                  <span
                    className="text-[#c85212] dark:text-[#e8702a] mt-0.5"
                    aria-hidden="true"
                  >
                    —
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyNotes}
            className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedNote ? (
              <>
                <Check className="w-4 h-4 text-[#c85212] dark:text-[#e8702a]" aria-hidden="true" />
                <span>নোট কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>নমুনা নোট কপি করুন</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnroll(course.title);
            }}
            className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>এই ব্যাচে আবেদন করুন</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

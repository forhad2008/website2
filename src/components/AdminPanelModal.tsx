import React, {useEffect, useRef, useState} from 'react';
import type {User} from 'firebase/auth';
import {
  Check,
  Download,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_SITE_CONTENT,
  type ScheduleKey,
  type SiteContent,
} from '../data/courseData';
import {
  signInAdminWithGoogle,
  signOutAdmin,
} from '../firebase';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: SiteContent;
  onSaveContent: (updated: SiteContent) => Promise<void>;
  user: User | null;
  isAdmin: boolean;
  authReady: boolean;
}

type AdminTab =
  | 'general'
  | 'courses'
  | 'schedules'
  | 'testimonials'
  | 'faqs'
  | 'backup';

export function AdminPanelModal({
  isOpen,
  onClose,
  content,
  onSaveContent,
  user,
  isAdmin,
  authReady,
}: AdminPanelModalProps) {
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('general');
  const [draft, setDraft] = useState<SiteContent>(content);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusIsError, setStatusIsError] = useState(false);
  const [saving, setSaving] = useState(false);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const contentRef = useRef(content);
  contentRef.current = content;

  useEffect(() => {
    if (isOpen) {
      setDraft(contentRef.current);
      setStatusMessage('');
      setStatusIsError(false);
      setAuthError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  if (!isOpen) return null;

  const notifyStatus = (msg: string, isErr = false) => {
    setStatusMessage(msg);
    setStatusIsError(isErr);
    window.setTimeout(() => setStatusMessage(''), 3500);
  };

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await signInAdminWithGoogle();
    } catch (err) {
      const text = err instanceof Error ? err.message : String(err);
      setAuthError(
        text.includes('popup-closed-by-user')
          ? 'Google লগইন পপআপটি বন্ধ করা হয়েছে। আবার চেষ্টা করুন।'
          : 'Google লগইন সম্পন্ন করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await signOutAdmin();
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveChanges = async () => {
    setSaving(true);
    try {
      await onSaveContent(draft);
      notifyStatus('সব পরিবর্তন Firebase ক্লাউড ডাটাবেসে সেভ হয়েছে।');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.toLowerCase().includes('quota')) {
        notifyStatus(
          'দৈনিক ফ্রি কোটা পূর্ণ হয়েছে। আগামীকাল কোটা রিসেট হওয়ার পর আবার সেভ করতে পারবেন।',
          true,
        );
      } else {
        notifyStatus('ডাটাবেসে সেভ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।', true);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    setDraft(DEFAULT_SITE_CONTENT);
    setSaving(true);
    try {
      await onSaveContent(DEFAULT_SITE_CONTENT);
      notifyStatus('সব তথ্য পূর্বের ডিফল্ট অবস্থায় ফিরিয়ে ক্লাউডে সেভ করা হয়েছে।');
    } catch {
      notifyStatus('ডিফল্ট রিসেট সেভ করতে সমস্যা হয়েছে।', true);
    } finally {
      setSaving(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'alauddin-sir-course-data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notifyStatus('JSON ব্যাকআপ ফাইল ডাউনলোড করা হয়েছে।');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<SiteContent>;
        if (!parsed.courses || !parsed.schedules || !parsed.centerLocation) {
          notifyStatus('ফাইলটির ফরম্যাট সঠিক নয়।', true);
          return;
        }
        const merged: SiteContent = {
          noticeText: parsed.noticeText ?? draft.noticeText,
          courses: parsed.courses,
          schedules: parsed.schedules,
          testimonials: parsed.testimonials ?? draft.testimonials,
          faqs: parsed.faqs ?? draft.faqs,
          centerLocation: parsed.centerLocation,
        };
        setDraft(merged);
        setSaving(true);
        try {
          await onSaveContent(merged);
          notifyStatus('ব্যাকআপ ফাইল থেকে সব ডাটা ক্লাউডে ইমপোর্ট ও সেভ হয়েছে।');
        } finally {
          setSaving(false);
        }
      } catch {
        notifyStatus('JSON ফাইল পড়তে সমস্যা হয়েছে।', true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const inputClass =
    'w-full rounded-xl bg-white border border-black/20 px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black/55 dark:bg-white/[0.06] dark:border-white/20 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/55';
  const labelClass = 'block text-xs font-medium text-black/70 dark:text-white/70 mb-1.5';

  return (
    <div
      className="fixed inset-0 z-[160] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-black/15 bg-white text-black dark:border-white/15 dark:bg-[#0f1014] dark:text-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-black/10 dark:border-white/10">
          <div>
            <h3 id="admin-modal-title" className="text-lg sm:text-xl font-medium">
              অ্যাডমিন কন্টেন্ট প্যানেল
            </h3>
            <p className="text-xs text-black/60 dark:text-white/60">
              {user && isAdmin
                ? `লগইন: ${user.email} · লাইভ ক্লাউড সিঙ্ক চালু`
                : 'কোর্স ফি, আসন সংখ্যা, সময়সূচি, নোটিশ ও ঠিকানা লাইভ পরিবর্তন করুন'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {user && isAdmin && (
              <button
                type="button"
                onClick={handleSignOut}
                disabled={authLoading}
                className="inline-flex items-center gap-1.5 border border-black/15 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10 text-xs font-medium px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>লগ আউট</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="অ্যাডমিন প্যানেল বন্ধ করুন"
              className="w-10 h-10 rounded-full border border-black/15 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!authReady ? (
          <div className="p-10 text-center text-sm text-black/65 dark:text-white/65">
            অ্যাডমিন সেশন যাচাই করা হচ্ছে...
          </div>
        ) : !user ? (
          <div className="p-6 sm:p-10 max-w-md mx-auto w-full space-y-5">
            <div className="flex items-center gap-2.5 text-[#c85212] dark:text-[#e8702a]">
              <Lock className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm font-medium">Google অ্যাডমিন লগইন</span>
            </div>
            <p className="text-sm text-black/75 dark:text-white/75 leading-relaxed">
              কোর্স ফি, আসন সংখ্যা, সময়সূচি ও নোটিশ লাইভ পরিবর্তন করতে আপনার অনুমোদিত অ্যাডমিন Google অ্যাকাউন্ট দিয়ে সাইন-ইন করুন।
            </p>
            {authError && (
              <p className="text-xs text-[#c85212] dark:text-[#e8702a]" role="alert">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={authLoading}
              className="w-full bg-[#e8702a] hover:bg-[#d2611f] disabled:opacity-50 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              {authLoading ? 'লগইন হচ্ছে...' : 'Google দিয়ে লগইন করুন'}
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="p-6 sm:p-10 max-w-md mx-auto w-full space-y-5">
            <div className="flex items-center gap-2.5 text-[#c85212] dark:text-[#e8702a]">
              <Lock className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm font-medium">অনুমতি নেই</span>
            </div>
            <p className="text-sm text-black/75 dark:text-white/75 leading-relaxed">
              বর্তমানে আপনি <span className="font-medium text-black dark:text-white">{user.email}</span> দিয়ে সাইন-ইন আছেন, কিন্তু এই অ্যাকাউন্টটির অ্যাডমিন অনুমতি নেই। অনুগ্রহ করে অনুমোদিত অ্যাডমিন Google অ্যাকাউন্ট দিয়ে সাইন-ইন করুন।
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSignOut}
                disabled={authLoading}
                className="border border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                লগ আউট করুন
              </button>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                অন্য Google অ্যাকাউন্ট দিয়ে লগইন
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="px-6 py-3 border-b border-black/10 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto bg-neutral-50 dark:bg-white/[0.02]">
              {(
                [
                  ['general', 'নোটিশ ও ঠিকানা'],
                  ['courses', 'কোর্স ও ফি'],
                  ['schedules', 'সময়সূচি'],
                  ['testimonials', 'রিভিউ ও ফলাফল'],
                  ['faqs', 'প্রশ্নোত্তর (FAQ)'],
                  ['backup', 'ব্যাকআপ ও রিসেট'],
                ] as const
              ).map(([tabKey, tabLabel]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === tabKey
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'text-black/70 hover:text-black hover:bg-black/5 dark:text-white/70 dark:hover:text-white dark:hover:bg-white/10'
                  }`}
                >
                  {tabLabel}
                </button>
              ))}
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {activeTab === 'general' && (
                <div className="space-y-5">
                  <div>
                    <label htmlFor="notice-text" className={labelClass}>
                      কোর্স নোটিশ বার্তা
                    </label>
                    <input
                      id="notice-text"
                      type="text"
                      value={draft.noticeText}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, noticeText: e.target.value}))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="city-label" className={labelClass}>
                        শহর / শিরোনাম
                      </label>
                      <input
                        id="city-label"
                        type="text"
                        value={draft.centerLocation.cityLabel}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            centerLocation: {
                              ...prev.centerLocation,
                              cityLabel: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="visiting-hours" className={labelClass}>
                        অফিস / ভিজিটিং সময়
                      </label>
                      <input
                        id="visiting-hours"
                        type="text"
                        value={draft.centerLocation.visitingHours}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            centerLocation: {
                              ...prev.centerLocation,
                              visitingHours: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="area-detail" className={labelClass}>
                      সেন্টারের বিস্তারিত ঠিকানা
                    </label>
                    <input
                      id="area-detail"
                      type="text"
                      value={draft.centerLocation.areaDetail}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          centerLocation: {
                            ...prev.centerLocation,
                            areaDetail: e.target.value,
                          },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="landmark-note" className={labelClass}>
                      যাতায়াত ও ল্যান্ডমার্ক তথ্য
                    </label>
                    <input
                      id="landmark-note"
                      type="text"
                      value={draft.centerLocation.landmarkNote}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          centerLocation: {
                            ...prev.centerLocation,
                            landmarkNote: e.target.value,
                          },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="maps-url" className={labelClass}>
                      Google Maps লিংক
                    </label>
                    <input
                      id="maps-url"
                      type="url"
                      value={draft.centerLocation.googleMapsUrl}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          centerLocation: {
                            ...prev.centerLocation,
                            googleMapsUrl: e.target.value,
                          },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'courses' && (
                <div className="space-y-6">
                  {draft.courses.map((course, idx) => (
                    <div
                      key={course.id}
                      className="rounded-xl border border-black/15 dark:border-white/15 p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="text-base font-medium">
                          {course.index}. {course.title}
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className={labelClass}>কোর্স ফি</label>
                          <input
                            type="text"
                            value={course.fee}
                            onChange={(e) => {
                              const next = [...draft.courses];
                              next[idx] = {...next[idx], fee: e.target.value};
                              setDraft((prev) => ({...prev, courses: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>বাকি আসন</label>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={course.seatsLeft}
                            onChange={(e) => {
                              const next = [...draft.courses];
                              next[idx] = {
                                ...next[idx],
                                seatsLeft: Math.max(0, Number(e.target.value) || 0),
                              };
                              setDraft((prev) => ({...prev, courses: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>মোট আসন</label>
                          <input
                            type="number"
                            min={1}
                            max={100}
                            value={course.totalSeats}
                            onChange={(e) => {
                              const next = [...draft.courses];
                              next[idx] = {
                                ...next[idx],
                                totalSeats: Math.max(1, Number(e.target.value) || 1),
                              };
                              setDraft((prev) => ({...prev, courses: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>ব্যাচ শুরুর তারিখ</label>
                          <input
                            type="text"
                            value={course.startDate}
                            onChange={(e) => {
                              const next = [...draft.courses];
                              next[idx] = {...next[idx], startDate: e.target.value};
                              setDraft((prev) => ({...prev, courses: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'schedules' && (
                <div className="space-y-6">
                  {(['foundation', 'academic', 'ielts'] as ScheduleKey[]).map((key) => {
                    const item = draft.schedules[key];
                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-black/15 dark:border-white/15 p-5 space-y-4"
                      >
                        <h4 className="text-base font-medium">{item.label}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className={labelClass}>ক্লাসের দিন</label>
                            <input
                              type="text"
                              value={item.days}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  schedules: {
                                    ...prev.schedules,
                                    [key]: {...prev.schedules[key], days: e.target.value},
                                  },
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>ক্লাসের সময়</label>
                            <input
                              type="text"
                              value={item.timing}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  schedules: {
                                    ...prev.schedules,
                                    [key]: {...prev.schedules[key], timing: e.target.value},
                                  },
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>ক্লাসের ধরন</label>
                            <input
                              type="text"
                              value={item.mode}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  schedules: {
                                    ...prev.schedules,
                                    [key]: {...prev.schedules[key], mode: e.target.value},
                                  },
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>আসন সংখ্যা</label>
                            <input
                              type="text"
                              value={item.cohortCap}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  schedules: {
                                    ...prev.schedules,
                                    [key]: {
                                      ...prev.schedules[key],
                                      cohortCap: e.target.value,
                                    },
                                  },
                                }))
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'testimonials' && (
                <div className="space-y-5">
                  {draft.testimonials.map((t, idx) => (
                    <div
                      key={t.id}
                      className="rounded-xl border border-black/15 dark:border-white/15 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#c85212] dark:text-[#e8702a]">
                          শিক্ষার্থী #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              testimonials: prev.testimonials.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="রিভিউ মুছুন"
                          className="text-xs text-black/60 hover:text-red-600 dark:text-white/60 dark:hover:text-red-400 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>মুছুন</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelClass}>শিক্ষার্থীর নাম</label>
                          <input
                            type="text"
                            value={t.name}
                            onChange={(e) => {
                              const next = [...draft.testimonials];
                              next[idx] = {...next[idx], name: e.target.value};
                              setDraft((prev) => ({...prev, testimonials: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>শিক্ষাপ্রতিষ্ঠান / পরিচয়</label>
                          <input
                            type="text"
                            value={t.institution}
                            onChange={(e) => {
                              const next = [...draft.testimonials];
                              next[idx] = {...next[idx], institution: e.target.value};
                              setDraft((prev) => ({...prev, testimonials: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>সাফল্য / ফলাফল</label>
                          <input
                            type="text"
                            value={t.achievement}
                            onChange={(e) => {
                              const next = [...draft.testimonials];
                              next[idx] = {...next[idx], achievement: e.target.value};
                              setDraft((prev) => ({...prev, testimonials: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>কোর্সের নাম</label>
                          <input
                            type="text"
                            value={t.trackLabel}
                            onChange={(e) => {
                              const next = [...draft.testimonials];
                              next[idx] = {...next[idx], trackLabel: e.target.value};
                              setDraft((prev) => ({...prev, testimonials: next}));
                            }}
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>শিক্ষার্থীর মতামত</label>
                        <textarea
                          rows={2}
                          value={t.quote}
                          onChange={(e) => {
                            const next = [...draft.testimonials];
                            next[idx] = {...next[idx], quote: e.target.value};
                            setDraft((prev) => ({...prev, testimonials: next}));
                          }}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        testimonials: [
                          ...prev.testimonials,
                          {
                            id: `t-${Date.now()}`,
                            name: 'নতুন শিক্ষার্থী',
                            institution: 'কুমিল্লা, বাংলাদেশ',
                            trackLabel: 'Spoken English & Fluency',
                            trackCategory: 'spoken',
                            achievement: 'সফল ফলাফল',
                            quote: 'আলাউদ্দিন স্যারের কোর্সটি আমার ইংরেজি দক্ষতা অনেক বাড়িয়েছে।',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>নতুন রিভিউ যোগ করুন</span>
                  </button>
                </div>
              )}

              {activeTab === 'faqs' && (
                <div className="space-y-5">
                  {draft.faqs.map((faq, idx) => (
                    <div
                      key={faq.id}
                      className="rounded-xl border border-black/15 dark:border-white/15 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#c85212] dark:text-[#e8702a]">
                          প্রশ্ন #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              faqs: prev.faqs.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-xs text-black/60 hover:text-red-600 dark:text-white/60 dark:hover:text-red-400 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>মুছুন</span>
                        </button>
                      </div>
                      <div>
                        <label className={labelClass}>প্রশ্ন</label>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) => {
                            const next = [...draft.faqs];
                            next[idx] = {...next[idx], question: e.target.value};
                            setDraft((prev) => ({...prev, faqs: next}));
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>উত্তর</label>
                        <textarea
                          rows={2}
                          value={faq.answer}
                          onChange={(e) => {
                            const next = [...draft.faqs];
                            next[idx] = {...next[idx], answer: e.target.value};
                            setDraft((prev) => ({...prev, faqs: next}));
                          }}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        faqs: [
                          ...prev.faqs,
                          {
                            id: `f-${Date.now()}`,
                            question: 'নতুন প্রশ্ন লিখুন',
                            answer: 'এখানে বিস্তারিত উত্তর লিখুন।',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>নতুন প্রশ্ন যোগ করুন</span>
                  </button>
                </div>
              )}

              {activeTab === 'backup' && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-black/15 dark:border-white/15 p-5 space-y-4">
                    <h4 className="text-base font-medium">ক্লাউড সিঙ্ক, ব্যাকআপ ও ইমপোর্ট</h4>
                    <p className="text-xs sm:text-sm text-black/70 dark:text-white/70 leading-relaxed">
                      আপনি যেকোনো পরিবর্তন সেভ করলে তা সাথে সাথেই Firebase Firestore ক্লাউড ডাটাবেসে আপডেট হয় এবং সকল শিক্ষার্থীর ডিভাইসে লাইভ দেখা যায়। বাড়তি নিরাপত্তার জন্য এখান থেকে JSON ব্যাকআপ রাখতে বা রিসেট করতে পারেন।
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>JSON ব্যাকআপ ডাউনলোড</span>
                      </button>

                      <label className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer">
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        <span>JSON ইমপোর্ট করুন</span>
                        <input
                          type="file"
                          accept=".json,application/json"
                          onChange={handleImportJson}
                          className="sr-only"
                        />
                      </label>

                      <button
                        type="button"
                        onClick={handleResetDefaults}
                        disabled={saving}
                        className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/10 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>ডিফল্ট রিসেট</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 bg-neutral-50 dark:bg-white/[0.02]">
              <div
                className={`text-xs flex items-center gap-2 min-h-[20px] ${
                  statusIsError
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-[#c85212] dark:text-[#e8702a]'
                }`}
              >
                {statusMessage && (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  বন্ধ করুন
                </button>
                <button
                  type="button"
                  onClick={handleSaveChanges}
                  disabled={saving}
                  className="bg-[#e8702a] hover:bg-[#d2611f] disabled:opacity-50 text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  {saving ? 'সেভ হচ্ছে...' : 'পরিবর্তন সেভ করুন'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

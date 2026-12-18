import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {ThemeToggleSwitch} from './ThemeToggleSwitch';

export type PageId = 'home' | 'courses' | 'results' | 'quiz' | 'method' | 'contact';

interface PageHeaderProps {
  kicker: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  description: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackHome: () => void;
  children?: React.ReactNode;
}

export function PageHeader({
  kicker,
  titlePrefix,
  titleAccent,
  titleSuffix = '',
  description,
  isDark,
  onToggleTheme,
  onBackHome,
  children,
}: PageHeaderProps) {
  return (
    <header className="pt-28 sm:pt-32 pb-12 border-b border-black/10 dark:border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-black/65 hover:text-black dark:text-white/65 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>হোম</span>
            </button>
            <span className="text-black/25 dark:text-white/25" aria-hidden="true">
              /
            </span>
            <p className="text-sm text-[#c85212] dark:text-[#e8702a] font-medium tabular-nums">
              {kicker}
            </p>
          </div>
          <ThemeToggleSwitch isDark={isDark} onToggle={onToggleTheme} />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white max-w-2xl leading-tight">
            {titlePrefix}{' '}
            <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
              {titleAccent}
            </span>
            {titleSuffix ? ` ${titleSuffix}` : ''}
          </h1>
          <p className="text-sm sm:text-base text-black/70 dark:text-white/70 max-w-md leading-relaxed">
            {description}
          </p>
        </div>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}

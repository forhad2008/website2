import {LevelQuizSection} from '../components/LevelQuizSection';
import {PageHeader, type PageId} from '../components/PageHeader';

interface QuizPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onRecommendEnroll: (courseTitle: string) => void;
}

export function QuizPage({
  isDark,
  onToggleTheme,
  onNavigate,
  onRecommendEnroll,
}: QuizPageProps) {
  return (
    <main className="bg-white text-black dark:bg-[#0a0a0a] dark:text-white transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="03. ফ্রি লেভেল যাচাই কুইজ"
        titlePrefix="৫ মিনিটে যাচাই করুন আপনার"
        titleAccent="English"
        titleSuffix="লেভেল"
        description="ভর্তির আগে নিজের গ্রামার ও ব্যবহারিক ইংরেজির বর্তমান অবস্থান দেখে নিন। ১৫টি প্রশ্নের উত্তর ৫ মিনিটের মধ্যে জমা দিলে তাৎক্ষণিক ব্যাখ্যা ও কোর্স পরামর্শ পাবেন।"
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      />

      <div className="max-w-6xl mx-auto">
        <LevelQuizSection onRecommendEnroll={onRecommendEnroll} embedded />
      </div>
    </main>
  );
}

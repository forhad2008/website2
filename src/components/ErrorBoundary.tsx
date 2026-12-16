import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false, message: ''};
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'একটি অপ্রত্যাশিত সমস্যা হয়েছে।',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-black dark:bg-[#0a0a0a] dark:text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-black/15 dark:border-white/15 bg-neutral-50 dark:bg-white/[0.03] p-7 space-y-4">
            <p className="text-xs font-medium text-[#c85212] dark:text-[#e8702a]">
              সংযোগ বা ডাটাবেস ত্রুটি
            </p>
            <h1 className="text-xl font-medium">
              তথ্য লোড করতে সমস্যা হয়েছে
            </h1>
            <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              পুনরায় লোড করুন
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

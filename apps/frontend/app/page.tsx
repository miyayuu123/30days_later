'use client';

import { useState, useEffect } from 'react';
import { VideoCard } from '@/components/VideoCard';
import { RoutinePanel } from '@/components/RoutinePanel';
import { GooglePanel } from '@/components/GooglePanel';
import { Toast } from '@/components/Toast';
import { SplashScreen } from '@/components/SplashScreen';
import { OnboardingWizard } from '@/components/OnboardingWizard';
import { useFutureStore } from '@/lib/store';

export default function Home() {
  const { positiveVideo, negativeVideo, hasCompletedOnboarding, setOnboardingComplete, loadOnboardingState } = useFutureStore();
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Load onboarding state from localStorage on mount
  useEffect(() => {
    loadOnboardingState();
  }, [loadOnboardingState]);

  const handleSplashComplete = () => {
    setShowSplash(false);
    if (!hasCompletedOnboarding) {
      setShowOnboarding(true);
    }
  };

  const handleOnboardingComplete = () => {
    setOnboardingComplete();
    setShowOnboarding(false);
  };

  return (
    <>
      {/* Splash Screen */}
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Onboarding Wizard */}
      {showOnboarding && <OnboardingWizard onComplete={handleOnboardingComplete} />}

      {/* Main Dashboard */}
      <main className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        {/* Hero Section - 動画セクション */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 py-12">
        {/* ヘッダー */}
        <div className="max-w-7xl w-full mx-auto mb-12 text-center">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
            Sam's 30 Days Later
          </h1>
          <p className="text-gray-400 text-xl mb-2">
            Your daily choices shape both futures
          </p>
          <p className="text-gray-500 text-sm">
            Scroll down to manage your routines
          </p>
        </div>

        {/* 動画カード */}
        <div className="max-w-7xl w-full mx-auto grid md:grid-cols-2 gap-6">
          <VideoCard video={positiveVideo} />
          <VideoCard video={negativeVideo} />
        </div>

        {/* スクロールインジケーター */}
        <div className="mt-12 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-gray-500 text-sm">Scroll to continue</span>
          <svg
            className="w-6 h-6 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Dashboard Section */}
      <section className="min-h-screen px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-3">Your Dashboard</h2>
            <p className="text-gray-400 text-lg">
              Track your progress and stay connected
            </p>
          </div>

          {/* パネルセクション */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <RoutinePanel />
            <GooglePanel />
          </div>

          {/* フッター */}
          <div className="text-center mt-12">
            <p className="text-gray-600 text-sm">
              Phase 0: Visual Mock LIVE - All videos are local files
            </p>
          </div>
        </div>
      </section>

        {/* トースト通知 */}
        <Toast />
      </main>
    </>
  );
}

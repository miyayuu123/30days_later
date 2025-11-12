'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

interface OnboardingWizardProps {
  onComplete: () => void;
}

export function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  const [googleConnected, setGoogleConnected] = useState(false);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleGoogleConnect = () => {
    setGoogleConnected(true);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-md">
      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative bg-gray-900/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-2xl w-full mx-4 border border-gray-800 shadow-2xl"
      >
        {/* Step indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 w-12 rounded-full transition-all ${
                s <= step ? 'bg-orange-500' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Name */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center"
            >
              <h2 className="text-4xl font-bold text-white mb-4">Hi Sam, welcome back.</h2>
              <p className="text-gray-400 mb-8">
                Let's set up your 30-day future visualization
              </p>

              <div className="mb-8">
                <label className="block text-sm text-gray-500 mb-2 text-left">Your name</label>
                <input
                  type="text"
                  value="Sam Altman"
                  disabled
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white font-medium cursor-not-allowed opacity-75"
                />
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-orange-500/50"
              >
                Next
              </button>
            </motion.div>
          )}

          {/* Step 2: Google Connect */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center"
            >
              <h2 className="text-4xl font-bold text-white mb-4">Connect with Google</h2>
              <p className="text-gray-400 mb-8">
                Sync your calendar to personalize your future scenarios
              </p>

              {!googleConnected ? (
                <button
                  onClick={handleGoogleConnect}
                  className="w-full bg-white hover:bg-gray-100 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center gap-3 mb-6"
                >
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 via-red-500 to-yellow-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">G</span>
                  </div>
                  Connect with Google
                </button>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-green-500/20 border border-green-500/50 rounded-xl p-6 mb-6"
                >
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <svg
                      className="w-6 h-6 text-green-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-green-300 font-bold text-lg">Connected to Google Calendar</span>
                  </div>
                  <p className="text-green-400/70 text-sm">Linked to sam@openai.com</p>
                </motion.div>
              )}

              <button
                onClick={handleNext}
                disabled={!googleConnected}
                className={`w-full font-bold py-4 px-8 rounded-xl transition-all ${
                  googleConnected
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/50'
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
              >
                Next
              </button>
            </motion.div>
          )}

          {/* Step 3: Face Upload */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center"
            >
              <h2 className="text-4xl font-bold text-white mb-4">Upload the face we should project</h2>
              <p className="text-gray-400 mb-8">
                This helps Sora generate your personalized future videos
              </p>

              <div className="mb-8 bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-orange-500/50">
                    {/* Placeholder for Sam's image */}
                    <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-4xl font-bold">
                      SA
                    </div>
                  </div>
                  <p className="text-green-400 font-medium">Face detected: Sam Altman</p>
                  <p className="text-gray-500 text-sm">Quality: Excellent for video generation</p>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-orange-500/50"
              >
                Looks good → Enter my 30-day future
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

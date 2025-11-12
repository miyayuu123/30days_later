'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useFutureStore } from '@/lib/store';

export function Toast() {
  const { isRegenerating } = useFutureStore();

  return (
    <AnimatePresence>
      {isRegenerating && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-orange-500/50 border border-orange-400/50 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              {/* アニメーションアイコン */}
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-white/20 rounded-full"
                />
              </div>

              {/* メッセージ */}
              <div>
                <div className="font-bold text-lg">Recalculating future...</div>
                <div className="text-sm text-orange-100">Generating new videos</div>
              </div>

              {/* 光のエフェクト */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-full bg-gradient-to-b from-transparent via-white/30 to-transparent"
                    style={{
                      left: `${i * 25}%`,
                    }}
                    animate={{
                      x: ['0%', '400%'],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: 'linear',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useFutureStore } from '@/lib/store';

export function RoutinePanel() {
  const { routines, streak, improvementRate, toggleRoutine, submitRoutines, isRegenerating } =
    useFutureStore();

  const completedCount = routines.filter((r) => r.completed).length;
  const completionRate = Math.round((completedCount / routines.length) * 100);

  const handleSubmit = () => {
    if (completedCount === 0) return;
    submitRoutines();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-xl"
    >
      {/* ヘッダー */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Today's Routines</h2>
        <p className="text-sm text-gray-400">
          Complete to improve your future
        </p>
      </div>

      {/* 統計情報 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-xl p-4 border border-orange-500/30">
          <div className="text-orange-400 text-sm font-medium mb-1">Streak</div>
          <div className="text-3xl font-bold text-white">{streak} days</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-xl p-4 border border-blue-500/30">
          <div className="text-blue-400 text-sm font-medium mb-1">Improvement</div>
          <div className="text-3xl font-bold text-white">{improvementRate}%</div>
        </div>
      </div>

      {/* チェックリスト */}
      <div className="space-y-3 mb-6">
        {routines.map((routine, index) => (
          <motion.button
            key={routine.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            onClick={() => toggleRoutine(routine.id)}
            disabled={isRegenerating}
            className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
              routine.completed
                ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/10 border border-green-500/50'
                : 'bg-gray-800/50 border border-gray-700 hover:border-gray-600'
            } ${isRegenerating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {/* チェックボックス */}
            <div
              className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-all ${
                routine.completed
                  ? 'bg-green-500 border-green-500'
                  : 'border-gray-600'
              }`}
            >
              {routine.completed && (
                <motion.svg
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-4 h-4 text-white"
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
                </motion.svg>
              )}
            </div>

            {/* タイトル */}
            <span
              className={`flex-1 text-left font-medium ${
                routine.completed ? 'text-green-100 line-through' : 'text-gray-200'
              }`}
            >
              {routine.title}
            </span>
          </motion.button>
        ))}
      </div>

      {/* プログレスバー */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Completion Rate</span>
          <span>{completionRate}%</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-orange-500 to-orange-400"
          />
        </div>
      </div>

      {/* 送信ボタン */}
      <motion.button
        whileHover={{ scale: completedCount > 0 && !isRegenerating ? 1.02 : 1 }}
        whileTap={{ scale: completedCount > 0 && !isRegenerating ? 0.98 : 1 }}
        onClick={handleSubmit}
        disabled={completedCount === 0 || isRegenerating}
        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
          completedCount > 0 && !isRegenerating
            ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/50'
            : 'bg-gray-800 text-gray-500 cursor-not-allowed'
        }`}
      >
        {isRegenerating ? (
          <span className="flex items-center justify-center gap-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
            />
            Recalculating future...
          </span>
        ) : (
          'Submit Progress'
        )}
      </motion.button>
    </motion.div>
  );
}
